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
          <rect width="32" height="32" rx="8" fill="#FDF3EE" stroke="#E9D5CA" />
          <g stroke="#D97757" strokeWidth="2.3" strokeLinecap="round">
            <line x1="16" y1="6" x2="16" y2="26" />
            <line x1="6" y1="16" x2="26" y2="16" />
            <line x1="8.9" y1="8.9" x2="23.1" y2="23.1" />
            <line x1="23.1" y1="8.9" x2="8.9" y2="23.1" />
          </g>
          <circle cx="16" cy="16" r="2.5" fill="#D97757" />
        </svg>
      );

    case 'gemini':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="gemini-spark" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1D4ED8" />
              <stop offset="50%" stopColor="#4F46E5" />
              <stop offset="100%" stopColor="#38BDF8" />
            </linearGradient>
          </defs>
          <rect width="32" height="32" rx="8" fill="#EFF6FF" stroke="#DBEAFE" />
          <path
            d="M16 5C16.7 11.4 20.6 15.3 27 16C20.6 16.7 16.7 20.6 16 27C15.3 20.6 11.4 16.7 5 16C11.4 15.3 15.3 11.4 16 5Z"
            fill="url(#gemini-spark)"
          />
        </svg>
      );

    case 'perplexity':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect width="32" height="32" rx="8" fill="#111827" />
          <path
            d="M16 6V26M9 9.5L16 14.5L23 9.5M9 9.5V20L16 24.5L23 20V9.5M9 14.5H23"
            stroke="#38BDF8"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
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
          <circle cx="16" cy="16" r="14.5" fill="url(#canva-bg)" />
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
          <rect width="32" height="32" rx="8" fill="#0B1120" />
          <path
            d="M9 23V9H17.5C20.2 9 22 10.7 22 13.1C22 15.3 20.5 16.8 18.2 17.1L22.5 23H18.4L14.5 17.3H12.5V23H9ZM12.5 14.5H17C18.2 14.5 18.8 13.9 18.8 13C18.8 12.1 18.2 11.6 17 11.6H12.5V14.5Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'elevenlabs':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect width="32" height="32" rx="8" fill="#111318" />
          <rect x="11.5" y="8" width="3.2" height="16" rx="1" fill="#FFFFFF" />
          <rect x="17.3" y="8" width="3.2" height="16" rx="1" fill="#FFFFFF" />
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

    case 'n8n':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect width="32" height="32" rx="8" fill="#FFF1F4" stroke="#FBCFE8" />
          <path d="M9 16H14.5L17.5 11.5H23M14.5 16L17.5 20.5H23" stroke="#EA4B71" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="8" cy="16" r="2.6" fill="#EA4B71" />
          <circle cx="23.5" cy="11.5" r="2.6" fill="#EA4B71" />
          <circle cx="23.5" cy="20.5" r="2.6" fill="#EA4B71" />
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
          <circle cx="16" cy="16" r="2" fill="#93C5FD" />
        </svg>
      );

    case 'hubspot':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect width="32" height="32" rx="8" fill="#FFF4F0" stroke="#FED7AA" />
          <circle cx="17" cy="16" r="4.2" stroke="#FF7A59" strokeWidth="2.3" />
          <path d="M17 11.5V7.8M20.2 19L23.2 21.5M13.5 18.2L9.5 20.5" stroke="#FF7A59" strokeWidth="2.1" strokeLinecap="round" />
          <circle cx="17" cy="7.5" r="2" fill="#FF7A59" />
          <circle cx="23.5" cy="21.8" r="2" fill="#FF7A59" />
          <circle cx="9" cy="20.8" r="2" fill="#FF7A59" />
        </svg>
      );

    case 'figma':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect width="32" height="32" rx="8" fill="#1E1E24" />
          <path d="M12.5 6.5H16V12.5H12.5C10.8 12.5 9.5 11.2 9.5 9.5C9.5 7.8 10.8 6.5 12.5 6.5Z" fill="#F24E1E" />
          <path d="M16 6.5H19.5C21.2 6.5 22.5 7.8 22.5 9.5C22.5 11.2 21.2 12.5 19.5 12.5H16V6.5Z" fill="#FF7262" />
          <path d="M12.5 12.5H16V18.5H12.5C10.8 18.5 9.5 17.2 9.5 15.5C9.5 13.8 10.8 12.5 12.5 12.5Z" fill="#A259FF" />
          <circle cx="19.5" cy="15.5" r="3" fill="#1ABCFE" />
          <path d="M12.5 18.5H16V21.5C16 23.2 14.7 24.5 13 24.5C11.3 24.5 10 23.2 10 21.5C10 19.8 11.1 18.5 12.5 18.5Z" fill="#0ACF83" />
        </svg>
      );

    case 'lovable':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="lov-grad" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#EC4899" />
              <stop offset="50%" stopColor="#F97316" />
              <stop offset="100%" stopColor="#2563EB" />
            </linearGradient>
          </defs>
          <rect width="32" height="32" rx="8" fill="#FFF7ED" stroke="#FED7AA" />
          <path
            d="M16 23.5C16 23.5 8 18.4 8 12.8C8 10.3 9.9 8.5 12.3 8.5C13.9 8.5 15.2 9.4 16 10.6C16.8 9.4 18.1 8.5 19.7 8.5C22.1 8.5 24 10.3 24 12.8C24 18.4 16 23.5 16 23.5Z"
            fill="url(#lov-grad)"
          />
        </svg>
      );

    case 'supabase':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect width="32" height="32" rx="8" fill="#0F172A" />
          <path
            d="M17.3 24.5C16.8 25.1 15.8 24.8 15.8 24V17.2H9.8C8.9 17.2 8.4 16.2 9 15.5L15.7 7.5C16.2 6.9 17.2 7.2 17.2 8V14.8H22.2C23.1 14.8 23.6 15.8 23 16.5L17.3 24.5Z"
            fill="#3ECF8E"
          />
        </svg>
      );

    case 'vercel':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect width="32" height="32" rx="8" fill="#0B1120" />
          <polygon points="16,7.5 25,23.5 7,23.5" fill="#FFFFFF" />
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

export function CourseToolBadge({ tool, label }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 shadow-[0_3px_10px_-6px_rgba(11,17,32,0.18)] hover:border-[#2563EB]/50 transition-colors">
      <CourseToolGlyph tool={tool} className="h-6 w-6 shrink-0" />
      <span className="font-display text-xs sm:text-sm font-extrabold text-[#0B1120] whitespace-nowrap">
        {label}
      </span>
    </div>
  );
}
