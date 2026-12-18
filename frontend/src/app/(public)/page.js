import { LandingClient } from '@/components/LandingClient';
import { getInitialBootstrapData } from '@/lib/serverBootstrap';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const bootstrap = await getInitialBootstrapData();
  return (
    <LandingClient
      initialConfig={bootstrap.webinarConfig}
      initialTrainers={bootstrap.trainers}
      initialBonuses={bootstrap.bonuses}
      initialServerTimeIso={bootstrap.serverTimeIso}
    />
  );
}
