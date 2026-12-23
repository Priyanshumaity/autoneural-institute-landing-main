import random
import time
from django.db import OperationalError, close_old_connections, connection
from django.db.backends.signals import connection_created
from django.dispatch import receiver

_SQLITE_PRAGMAS = (
    'PRAGMA journal_mode=WAL;',
    'PRAGMA synchronous=NORMAL;',
    'PRAGMA busy_timeout=30000;',
    'PRAGMA foreign_keys=ON;',
    'PRAGMA temp_store=MEMORY;',
    'PRAGMA cache_size=-16000;',  # ~16MB page cache
)

_configured = False


def apply_sqlite_pragmas(conn) -> None:
    if conn.vendor != 'sqlite':
        return
    with conn.cursor() as cursor:
        for pragma in _SQLITE_PRAGMAS:
            try:
                cursor.execute(pragma)
            except Exception:
                # Ignore transient lock during pragma setup; timeout pragma handles wait
                pass


@receiver(connection_created)
def _on_connection_created(sender, connection, **kwargs):
    apply_sqlite_pragmas(connection)


def ensure_db_configured() -> None:
    global _configured
    if _configured:
        return
    _configured = True
    try:
        if connection.vendor == 'sqlite':
            apply_sqlite_pragmas(connection)
    except Exception:
        pass


def run_with_db_retry(fn, *, max_attempts: int = 4, base_delay: float = 0.08):
    """
    Retries transient SQLite lock / busy OperationalErrors with short jittered backoff
    so concurrent payment requests succeed instead of failing under burst traffic.
    """
    last_err = None
    for attempt in range(max_attempts):
        try:
            return fn()
        except OperationalError as exc:
            msg = str(exc).lower()
            if 'locked' not in msg and 'busy' not in msg:
                raise
            last_err = exc
            if attempt == max_attempts - 1:
                raise
            time.sleep(base_delay * (2 ** attempt) + random.uniform(0.01, 0.06))
        finally:
            if last_err is not None and attempt < max_attempts - 1:
                # Keep connection healthy across retries
                close_old_connections()
    raise last_err


def check_database_health(*, include_tables: bool = False) -> dict:
    """
    Runs a live database probe: latency check, journal mode, quick integrity check,
    foreign key consistency check, and critical application table verification.
    """
    started = time.perf_counter()
    engine = connection.vendor
    journal_mode = None
    integrity = 'unknown'
    fk_issues = 0
    table_counts = {}
    required_tables = [
        'ait_users',
        'ait_admin_control',
        'ait_audit_logs',
        'ait_webinar_config',
        'ait_courses',
        'ait_faculty',
        'ait_registrations',
        'ait_payment_transactions',
        'ait_webhook_events',
        'ait_lms_enrollments',
        'ait_certificates',
        'ait_email_logs',
        'ait_support_tickets',
    ]
    missing_tables = []

    with connection.cursor() as cursor:
        cursor.execute('SELECT 1')
        probe = cursor.fetchone()
        if not probe or probe[0] != 1:
            raise RuntimeError('Database probe query returned unexpected result.')

        if engine == 'sqlite':
            cursor.execute('PRAGMA journal_mode')
            row = cursor.fetchone()
            journal_mode = row[0] if row else 'unknown'

            cursor.execute('PRAGMA quick_check(1)')
            row = cursor.fetchone()
            integrity = row[0] if row else 'unknown'

            cursor.execute('PRAGMA foreign_key_check')
            fk_issues = len(cursor.fetchall())

            cursor.execute(
                "SELECT name FROM sqlite_master WHERE type='table' AND name LIKE 'ait_%' ORDER BY name"
            )
            existing_tables = [r[0] for r in cursor.fetchall()]
            missing_tables = [t for t in required_tables if t not in existing_tables]

            if include_tables:
                for tbl in existing_tables:
                    # Table names come strictly from sqlite_master filtered to ait_*
                    safe_tbl = ''.join(ch for ch in tbl if ch.isalnum() or ch == '_')
                    cursor.execute(f'SELECT COUNT(*) FROM "{safe_tbl}"')
                    table_counts[safe_tbl] = int(cursor.fetchone()[0])
            else:
                tables_checked = len(existing_tables)
        else:
            existing_tables = [t for t in connection.introspection.table_names() if t.startswith('ait_')]
            missing_tables = [t for t in required_tables if t not in existing_tables]
            integrity = 'ok'
            journal_mode = engine
            tables_checked = len(existing_tables)
            if include_tables:
                for tbl in existing_tables:
                    safe_tbl = ''.join(ch for ch in tbl if ch.isalnum() or ch == '_')
                    cursor.execute(f'SELECT COUNT(*) FROM "{safe_tbl}"')
                    table_counts[safe_tbl] = int(cursor.fetchone()[0])

    latency_ms = round((time.perf_counter() - started) * 1000, 2)
    is_healthy = (
        integrity == 'ok'
        and fk_issues == 0
        and len(missing_tables) == 0
    )

    result = {
        'status': 'healthy' if is_healthy else 'degraded',
        'engine': engine,
        'journalMode': journal_mode,
        'integrity': integrity,
        'fkIssues': fk_issues,
        'missingTables': missing_tables,
        'tablesChecked': len(table_counts) if include_tables else tables_checked,
        'latencyMs': latency_ms,
    }
    if include_tables:
        result['tableCounts'] = table_counts
    return result
