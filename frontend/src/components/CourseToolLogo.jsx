'use client';

export function CourseToolGlyph({ tool, className = 'h-6 w-6 shrink-0' }) {
  switch (tool) {
    case 'chatgpt':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect width="32" height="32" rx="8" fill="#10A37F" />
          <path
            d="M23.5 14.2a4.6 4.6 0 0 0-.4-3.8 4.65 4.65 0 0 0-5-2.2 4.6 4.6 0 0 0-3.5-1.5 4.65 4.65 0 0 0-4.4 3.2 4.6 4.6 0 0 0-3.1 2.2 4.65 4.65 0 0 0 .6 5.4 4.6 4.6 0 0 0 .4 3.8 4.65 4.65 0 0 0 5 2.2 4.6 4.6 0 0 0 3.5 1.5 4.65 4.65 0 0 0 4.4-3.2 4.6 4.6 0 0 0 3.1-2.2 4.65 4.65 0 0 0-.6-5.4Z"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="16" cy="16" r="2.7" stroke="#FFFFFF" strokeWidth="1.6" />
        </svg>
      );

    case 'claude':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect width="32" height="32" rx="8" fill="#D97757" />
          <g stroke="#FFFFFF" strokeWidth="2.3" strokeLinecap="round">
            <line x1="16" y1="6.5" x2="16" y2="25.5" />
            <line x1="6.5" y1="16" x2="25.5" y2="16" />
            <line x1="9.3" y1="9.3" x2="22.7" y2="22.7" />
            <line x1="22.7" y1="9.3" x2="9.3" y2="22.7" />
          </g>
          <circle cx="16" cy="16" r="2.6" fill="#FFFFFF" />
        </svg>
      );

    case 'gemini':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="gemini-spark-bg" x1="2" y1="2" x2="30" y2="30" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1D4ED8" />
              <stop offset="55%" stopColor="#4F46E5" />
              <stop offset="100%" stopColor="#06B6D4" />
            </linearGradient>
          </defs>
          <rect width="32" height="32" rx="8" fill="url(#gemini-spark-bg)" />
          <path
            d="M16 5.5C16.7 11.5 20.5 15.3 26.5 16C20.5 16.7 16.7 20.5 16 26.5C15.3 20.5 11.5 16.7 5.5 16C11.5 15.3 15.3 11.5 16 5.5Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'perplexity':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect width="32" height="32" rx="8" fill="#0F172A" />
          <path
            d="M16 6V26M9 9.5L16 14.5L23 9.5M9 9.5V20L16 24.5L23 20V9.5M9 14.5H23"
            stroke="#22D3EE"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'notebooklm':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="nlm-grad" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#6366F1" />
              <stop offset="100%" stopColor="#10B981" />
            </linearGradient>
          </defs>
          <rect width="32" height="32" rx="8" fill="url(#nlm-grad)" />
          <path
            d="M8.5 21C8.5 16.6 12 13 16.5 13C21 13 24.5 16.6 24.5 21M11.5 21C11.5 18.2 13.7 16 16.5 16C19.3 16 21.5 18.2 21.5 21M14.5 21C14.5 19.9 15.4 19 16.5 19C17.6 19 18.5 19.9 18.5 21"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'canva':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="canva-bg" x1="2" y1="2" x2="30" y2="30" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#00C4CC" />
              <stop offset="55%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#7D2AE8" />
            </linearGradient>
          </defs>
          <rect width="32" height="32" rx="8" fill="url(#canva-bg)" />
          <path
            d="M20.4 12.2C19.3 11 17.8 10.6 16.2 10.9C13.2 11.5 11.3 14.4 11.7 17.4C12 19.8 14 21.3 16.4 21.1C18.3 21 19.7 19.9 20.6 18.5"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'runway':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect width="32" height="32" rx="8" fill="#18181B" />
          <path
            d="M9 23V9H17.5C20.2 9 22 10.7 22 13.1C22 15.3 20.5 16.8 18.2 17.1L22.5 23H18.4L14.5 17.3H12.5V23H9ZM12.5 14.5H17C18.2 14.5 18.8 13.9 18.8 13C18.8 12.1 18.2 11.6 17 11.6H12.5V14.5Z"
            fill="#FACC15"
          />
        </svg>
      );

    case 'elevenlabs':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect width="32" height="32" rx="8" fill="#111827" />
          <rect x="11.2" y="7.5" width="3.5" height="17" rx="1.2" fill="#38BDF8" />
          <rect x="17.3" y="7.5" width="3.5" height="17" rx="1.2" fill="#FFFFFF" />
        </svg>
      );

    case 'capcut':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect width="32" height="32" rx="8" fill="#0B1120" />
          <path
            d="M7 11L25 21M7 21L25 11"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <rect x="19" y="8" width="5" height="3.2" rx="1" fill="#22D3EE" />
          <rect x="19" y="20.8" width="5" height="3.2" rx="1" fill="#FBBF24" />
        </svg>
      );

    case 'n8n':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect width="32" height="32" rx="8" fill="#EA4B71" />
          <path d="M9 16H14.5L17.5 11.5H23M14.5 16L17.5 20.5H23" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="8" cy="16" r="2.5" fill="#FFFFFF" />
          <circle cx="23.5" cy="11.5" r="2.5" fill="#FFFFFF" />
          <circle cx="23.5" cy="20.5" r="2.5" fill="#FFFFFF" />
        </svg>
      );

    case 'sheets':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect width="32" height="32" rx="8" fill="#0F9D58" />
          <rect x="8" y="8" width="16" height="16" rx="2" stroke="#FFFFFF" strokeWidth="1.8" />
          <line x1="8" y1="13.5" x2="24" y2="13.5" stroke="#FFFFFF" strokeWidth="1.6" />
          <line x1="8" y1="18.8" x2="24" y2="18.8" stroke="#FFFFFF" strokeWidth="1.6" />
          <line x1="14.5" y1="8" x2="14.5" y2="24" stroke="#FFFFFF" strokeWidth="1.6" />
        </svg>
      );

    case 'excel':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect width="32" height="32" rx="8" fill="#107C41" />
          <rect x="13" y="7" width="12.5" height="18" rx="2" fill="#21A366" />
          <rect x="15" y="10" width="8.5" height="2.4" rx="0.8" fill="#A7F3D0" opacity="0.9" />
          <rect x="15" y="14.6" width="8.5" height="2.4" rx="0.8" fill="#A7F3D0" opacity="0.7" />
          <rect x="15" y="19.2" width="8.5" height="2.4" rx="0.8" fill="#A7F3D0" opacity="0.7" />
          <rect x="5.5" y="9" width="13.5" height="14" rx="2.5" fill="#185C37" stroke="#FFFFFF" strokeWidth="1.2" />
          <path d="M9.6 12.6L14.8 19.4M14.8 12.6L9.6 19.4" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" />
        </svg>
      );

    case 'postman':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect width="32" height="32" rx="8" fill="#FF6C37" />
          <circle cx="16" cy="16" r="8.2" fill="#FFFFFF" />
          <path d="M12.2 19.5L19.6 12.1M19.6 12.1L15.2 12.2M19.6 12.1L19.5 16.5" stroke="#FF6C37" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="11.8" cy="19.9" r="1.8" fill="#FF6C37" />
        </svg>
      );

    case 'api':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect width="32" height="32" rx="8" fill="#1D4ED8" />
          <path
            d="M11.5 10.5C9.8 10.5 9.5 11.5 9.5 12.8V14.3C9.5 15.3 8.8 15.8 8 16C8.8 16.2 9.5 16.7 9.5 17.7V19.2C9.5 20.5 9.8 21.5 11.5 21.5M20.5 10.5C22.2 10.5 22.5 11.5 22.5 12.8V14.3C22.5 15.3 23.2 15.8 24 16C23.2 16.2 22.5 16.7 22.5 17.7V19.2C22.5 20.5 22.2 21.5 20.5 21.5"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="16" cy="16" r="2.2" fill="#FACC15" />
        </svg>
      );

    case 'github':
    default:
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect width="32" height="32" rx="8" fill="#111827" />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M16 7C11 7 7 11 7 16C7 20 9.6 23.4 13.2 24.6C13.6 24.7 13.8 24.4 13.8 24.2V22.5C11.3 23 10.8 21.4 10.8 21.4C10.4 20.4 9.8 20.1 9.8 20.1C9 19.6 9.9 19.6 9.9 19.6C10.8 19.7 11.3 20.5 11.3 20.5C12.1 21.9 13.4 21.5 13.9 21.3C14 20.7 14.2 20.3 14.5 20.1C12.5 19.9 10.4 19.1 10.4 15.6C10.4 14.6 10.8 13.8 11.3 13.1C11.2 12.9 10.9 12 11.4 10.8C11.4 10.8 12.2 10.5 13.9 11.7C14.6 11.5 15.3 11.4 16 11.4C16.7 11.4 17.4 11.5 18.1 11.7C19.8 10.5 20.6 10.8 20.6 10.8C21.1 12 20.8 12.9 20.7 13.1C21.2 13.8 21.6 14.6 21.6 15.6C21.6 19.1 19.5 19.9 17.5 20.1C17.8 20.4 18.1 20.9 18.1 21.8V24.2C18.1 24.4 18.3 24.7 18.7 24.6C22.4 23.4 25 20 25 16C25 11 21 7 16 7Z"
            fill="#FFFFFF"
          />
        </svg>
      );
  }
}

export function CourseToolBadge({ tool, label, accentClass = 'border-[#E2E8F0] bg-white' }) {
  return (
    <div
      className={`inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 shadow-[0_6px_14px_-10px_rgba(11,17,32,0.22)] hover:-translate-y-0.5 transition-all ${accentClass}`}
    >
      <CourseToolGlyph tool={tool} className="h-5 w-5 shrink-0" />
      <span className="font-display text-xs font-extrabold text-[#0B1120] whitespace-nowrap">
        {label}
      </span>
    </div>
  );
}
