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

    case 'powerpoint':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect width="32" height="32" rx="8" fill="#C43E1C" />
          <circle cx="18.5" cy="16" r="8" fill="#F97316" />
          <path d="M18.5 8A8 8 0 0 1 26.5 16H18.5V8Z" fill="#FED7AA" />
          <rect x="5.5" y="9" width="13.5" height="14" rx="2.5" fill="#B73518" stroke="#FFFFFF" strokeWidth="1.2" />
          <path
            d="M9.5 19.4V12.6H12.7C14.1 12.6 15 13.4 15 14.7C15 16 14.1 16.8 12.7 16.8H11.2V19.4H9.5Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'vscode':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect width="32" height="32" rx="8" fill="#007ACC" />
          <path
            d="M21.8 6.5L13.1 14.6L8.4 11L6.6 12.2L10.7 16L6.6 19.8L8.4 21L13.1 17.4L21.8 25.5L25.4 23.7V8.3L21.8 6.5ZM21.8 19.8L16.2 16L21.8 12.2V19.8Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'linkedin':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect width="32" height="32" rx="8" fill="#0A66C2" />
          <circle cx="10.2" cy="10.2" r="1.9" fill="#FFFFFF" />
          <rect x="8.5" y="13.6" width="3.4" height="10.2" rx="0.8" fill="#FFFFFF" />
          <path
            d="M14.3 13.6H17.5V15C18.2 14 19.5 13.3 21.1 13.3C23.6 13.3 24.8 14.9 24.8 17.8V23.8H21.4V18.4C21.4 16.9 20.8 16.1 19.6 16.1C18.4 16.1 17.7 17 17.7 18.4V23.8H14.3V13.6Z"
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
          <rect width="32" height="32" rx="8" fill="#EA4B71" />
          <path d="M9 16H14.5L17.5 11.5H23M14.5 16L17.5 20.5H23" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="8" cy="16" r="2.5" fill="#FFFFFF" />
          <circle cx="23.5" cy="11.5" r="2.5" fill="#FFFFFF" />
          <circle cx="23.5" cy="20.5" r="2.5" fill="#FFFFFF" />
        </svg>
      );

    case 'make':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="make-grad" x1="2" y1="2" x2="30" y2="30" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#9333EA" />
              <stop offset="100%" stopColor="#EC4899" />
            </linearGradient>
          </defs>
          <rect width="32" height="32" rx="8" fill="url(#make-grad)" />
          <rect x="7" y="13" width="3.8" height="10" rx="1.2" transform="rotate(-18 7 13)" fill="#FFFFFF" />
          <rect x="13.8" y="9.5" width="3.8" height="13.5" rx="1.2" transform="rotate(-8 13.8 9.5)" fill="#FDE68A" />
          <rect x="20.8" y="8" width="4" height="16" rx="1.2" fill="#FFFFFF" />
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
          <rect width="32" height="32" rx="8" fill="url(#lov-grad)" />
          <path
            d="M16 23.2C16 23.2 8.2 18.2 8.2 12.8C8.2 10.4 10 8.6 12.3 8.6C13.9 8.6 15.2 9.5 16 10.7C16.8 9.5 18.1 8.6 19.7 8.6C22 8.6 23.8 10.4 23.8 12.8C23.8 18.2 16 23.2 16 23.2Z"
            fill="#FFFFFF"
          />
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
      className={`inline-flex items-center gap-2.5 rounded-xl border px-3 py-2 shadow-[0_6px_16px_-10px_rgba(11,17,32,0.22)] hover:-translate-y-0.5 transition-all ${accentClass}`}
    >
      <CourseToolGlyph tool={tool} className="h-6 w-6 shrink-0" />
      <span className="font-display text-xs sm:text-sm font-extrabold text-[#0B1120] whitespace-nowrap">
        {label}
      </span>
    </div>
  );
}

export function HighlightedToolTile({ tool, name, role, ringClass = 'border-[#CBD5E1] bg-white', badgeTextClass = 'text-[#2563EB]' }) {
  return (
    <div
      className={`group flex items-center gap-3.5 rounded-2xl border p-3.5 sm:p-4 shadow-[0_12px_28px_-18px_rgba(11,17,32,0.25)] hover:-translate-y-0.5 transition-all ${ringClass}`}
    >
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm ring-1 ring-black/8 group-hover:scale-105 transition-transform">
        <CourseToolGlyph tool={tool} className="h-8 w-8" />
      </div>
      <div className="min-w-0">
        <div className={`text-[10px] font-extrabold uppercase tracking-wider ${badgeTextClass}`}>
          {role}
        </div>
        <div className="font-display text-sm sm:text-base font-extrabold text-[#0B1120] truncate">
          {name}
        </div>
      </div>
    </div>
  );
}
