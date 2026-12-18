export function isCollegeAffiliation(affiliation) {
  const rel = affiliation.relationship.toLowerCase();
  const name = affiliation.name.toLowerCase();
  return (
    rel === 'alumnus' ||
    rel === 'student' ||
    name.includes('iit') ||
    name.includes('iiit') ||
    name.includes('vit') ||
    name.includes('imi') ||
    name.includes('kiit') ||
    name.includes('wbut')
  );
}

export function CollegeCrestSvg({ name, className = 'h-7 w-7 shrink-0' }) {
  const lower = name.toLowerCase();

  if (lower.includes('kharagpur') || (lower.includes('iit') && !lower.includes('iiit') && !lower.includes('kiit'))) {
    return (
      <svg className={className} viewBox="0 0 44 44" aria-hidden="true">
        <path
          d="M22 3L38 8.5V22.5C38 32 31 38.2 22 41C13 38.2 6 32 6 22.5V8.5L22 3Z"
          fill="#7F1D1D"
          stroke="#D97706"
          strokeWidth="2.4"
        />
        <circle cx="22" cy="13" r="3.4" fill="#FBBF24" />
        <line x1="12" y1="19.5" x2="32" y2="19.5" stroke="#FBBF24" strokeWidth="1.6" />
        <text x="22" y="27.5" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="900" fontFamily="Outfit, system-ui, sans-serif" letterSpacing="0.5">
          IIT
        </text>
        <text x="22" y="35.2" textAnchor="middle" fill="#FDE68A" fontSize="6.8" fontWeight="900" fontFamily="Outfit, system-ui, sans-serif" letterSpacing="0.6">
          KGP
        </text>
      </svg>
    );
  }

  if (lower.includes('iiit') || lower.includes('bangalore')) {
    return (
      <svg className={className} viewBox="0 0 44 44" aria-hidden="true">
        <rect x="3" y="3" width="38" height="38" rx="10" fill="#0B3D91" stroke="#38BDF8" strokeWidth="2.2" />
        <polygon points="22,7 34,17 22,27 10,17" fill="#38BDF8" fillOpacity="0.22" stroke="#38BDF8" strokeWidth="1.7" />
        <polygon points="22,11.5 28.5,17 22,22.5 15.5,17" fill="#38BDF8" />
        <text x="22" y="36" textAnchor="middle" fill="#FFFFFF" fontSize="7.8" fontWeight="900" fontFamily="Outfit, system-ui, sans-serif" letterSpacing="0.6">
          IIITB
        </text>
      </svg>
    );
  }

  if (lower.includes('vit') || lower.includes('vellore')) {
    return (
      <svg className={className} viewBox="0 0 44 44" aria-hidden="true">
        <path
          d="M22 3L37.5 8.5V22C37.5 31.5 30.5 37.8 22 40.5C13.5 37.8 6.5 31.5 6.5 22V8.5L22 3Z"
          fill="#162A63"
          stroke="#E11D48"
          strokeWidth="2.4"
        />
        <path d="M9 16H35V26.5H9Z" fill="#E11D48" />
        <polygon points="22,7.5 24.8,13 19.2,13" fill="#FBBF24" />
        <text x="22" y="24.2" textAnchor="middle" fill="#FFFFFF" fontSize="10.2" fontWeight="900" fontFamily="Outfit, system-ui, sans-serif" letterSpacing="0.9">
          VIT
        </text>
        <circle cx="22" cy="33" r="2.4" fill="#FBBF24" />
      </svg>
    );
  }

  if (lower.includes('imi')) {
    return (
      <svg className={className} viewBox="0 0 44 44" aria-hidden="true">
        <rect x="3" y="3" width="38" height="38" rx="9" fill="#6B1024" stroke="#F59E0B" strokeWidth="2.2" />
        <path d="M22 8C24.8 11.2 24.8 14.5 22 16.8C19.2 14.5 19.2 11.2 22 8Z" fill="#FBBF24" />
        <line x1="12" y1="20" x2="32" y2="20" stroke="#FBBF24" strokeWidth="1.6" />
        <text x="22" y="33.5" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="900" fontFamily="Georgia, serif" letterSpacing="1.2">
          IMI
        </text>
      </svg>
    );
  }

  if (lower.includes('kiit')) {
    return (
      <svg className={className} viewBox="0 0 44 44" aria-hidden="true">
        <rect x="3" y="3" width="38" height="38" rx="10" fill="#0D0E12" stroke="#F59E0B" strokeWidth="2.3" />
        <circle cx="22" cy="14" r="4.4" fill="#F59E0B" fillOpacity="0.22" stroke="#FBBF24" strokeWidth="1.7" />
        <circle cx="22" cy="14" r="2" fill="#FDE68A" />
        <text x="22" y="33.5" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="900" fontFamily="Outfit, system-ui, sans-serif" letterSpacing="0.9">
          KIIT
        </text>
      </svg>
    );
  }

  return (
    <svg className={className} viewBox="0 0 44 44" aria-hidden="true">
      <path
        d="M22 3L38 12.2V31.8L22 41L6 31.8V12.2L22 3Z"
        fill="#312E81"
        stroke="#F59E0B"
        strokeWidth="2.3"
      />
      <path d="M14 16.5L22 12L30 16.5" fill="none" stroke="#FBBF24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <text x="22" y="28.2" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="900" fontFamily="Outfit, system-ui, sans-serif" letterSpacing="0.5">
        WBUT
      </text>
    </svg>
  );
}

export function OriginalBrandLogo({ name, dark = false, size = 'md' }) {
  const lower = name.toLowerCase();
  const textColor = dark ? '#FFFFFF' : '#0D0E12';
  const mutedText = dark ? '#CBD5E1' : '#373C4B';

  const scaleClass = {
    xs: 'h-5',
    sm: 'h-6',
    md: 'h-8',
    lg: 'h-10 sm:h-11',
  }[size] || 'h-8';

  if (lower.includes('microsoft')) {
    return (
      <svg className={`${scaleClass} w-auto shrink-0`} viewBox="0 0 180 38" fill="none" aria-label="Microsoft">
        <rect x="2" y="4" width="13.5" height="13.5" fill="#F25022" />
        <rect x="17.5" y="4" width="13.5" height="13.5" fill="#7FBA00" />
        <rect x="2" y="19.5" width="13.5" height="13.5" fill="#00A4EF" />
        <rect x="17.5" y="19.5" width="13.5" height="13.5" fill="#FFB900" />
        <text
          x="40"
          y="26.5"
          fill={dark ? '#FFFFFF' : '#5E5E5E'}
          fontSize="23"
          fontWeight="700"
          fontFamily="'Plus Jakarta Sans', 'Segoe UI', system-ui, sans-serif"
          letterSpacing="-0.5"
        >
          Microsoft
        </text>
      </svg>
    );
  }

  if (lower.includes('mckinsey')) {
    return (
      <svg className={`${scaleClass} w-auto shrink-0`} viewBox="0 0 164 42" fill="none" aria-label="McKinsey & Company">
        <text
          x="2"
          y="19"
          fill={dark ? '#FFFFFF' : '#051C2C'}
          fontSize="20"
          fontWeight="700"
          fontFamily="Georgia, 'Times New Roman', serif"
          letterSpacing="-0.3"
        >
          McKinsey
        </text>
        <text
          x="32"
          y="36"
          fill={dark ? '#93C5FD' : '#051C2C'}
          fontSize="15.5"
          fontWeight="600"
          fontFamily="Georgia, 'Times New Roman', serif"
        >
          &amp; Company
        </text>
      </svg>
    );
  }

  if (lower.includes('jio')) {
    return (
      <svg className={`${scaleClass} w-auto shrink-0`} viewBox="0 0 132 38" fill="none" aria-label="Jio">
        <circle cx="19" cy="19" r="17" fill="#0F3CC9" />
        <text
          x="19"
          y="24.5"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="15"
          fontWeight="900"
          fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
          letterSpacing="-0.4"
        >
          Jio
        </text>
        <text
          x="44"
          y="25"
          fill={textColor}
          fontSize="18"
          fontWeight="800"
          fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
          letterSpacing="-0.4"
        >
          JioMart
        </text>
      </svg>
    );
  }

  if (lower.includes('deloitte')) {
    return (
      <svg className={`${scaleClass} w-auto shrink-0`} viewBox="0 0 152 38" fill="none" aria-label="Deloitte">
        <text
          x="2"
          y="27"
          fill={textColor}
          fontSize="26"
          fontWeight="900"
          fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
          letterSpacing="-0.8"
        >
          Deloitte
        </text>
        <circle cx="114" cy="23.5" r="4.2" fill="#86BC25" />
        {lower.includes('usi') && (
          <text
            x="123"
            y="26.5"
            fill={mutedText}
            fontSize="14"
            fontWeight="800"
            fontFamily="Outfit, system-ui, sans-serif"
          >
            USI
          </text>
        )}
      </svg>
    );
  }

  if (lower.includes('accenture')) {
    return (
      <svg className={`${scaleClass} w-auto shrink-0`} viewBox="0 0 162 40" fill="none" aria-label="Accenture">
        <path d="M88 3L103 8.8L88 14.5V10.8L97.5 8.8L88 6.7V3Z" fill="#A100FF" />
        <text
          x="2"
          y="31"
          fill={textColor}
          fontSize="26"
          fontWeight="800"
          fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
          letterSpacing="-0.8"
        >
          accenture
        </text>
      </svg>
    );
  }

  if (lower.includes('tcs') || lower.includes('tata')) {
    return (
      <svg className={`${scaleClass} w-auto shrink-0`} viewBox="0 0 168 38" fill="none" aria-label="Tata Consultancy Services">
        <defs>
          <linearGradient id={`tcs-grad-${dark ? 'd' : 'l'}`} x1="0" y1="0" x2="64" y2="32" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#EC4899" />
            <stop offset="50%" stopColor="#6D28D9" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </linearGradient>
        </defs>
        <text
          x="2"
          y="28"
          fill={`url(#tcs-grad-${dark ? 'd' : 'l'})`}
          fontSize="28"
          fontWeight="900"
          fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
          letterSpacing="-1.2"
        >
          tcs
        </text>
        <line x1="56" y1="7" x2="56" y2="31" stroke={dark ? '#475569' : '#CBD5E1'} strokeWidth="1.6" />
        <text
          x="64"
          y="16.5"
          fill={textColor}
          fontSize="10.5"
          fontWeight="800"
          fontFamily="Outfit, system-ui, sans-serif"
          letterSpacing="0.8"
        >
          TATA
        </text>
        <text
          x="64"
          y="29"
          fill={mutedText}
          fontSize="9.2"
          fontWeight="700"
          fontFamily="Outfit, system-ui, sans-serif"
          letterSpacing="0.3"
        >
          CONSULTANCY
        </text>
      </svg>
    );
  }

  if (lower.includes('fynd')) {
    return (
      <svg className={`${scaleClass} w-auto shrink-0`} viewBox="0 0 116 38" fill="none" aria-label="FYND">
        <defs>
          <linearGradient id="fynd-grad" x1="0" y1="0" x2="34" y2="34" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1D4ED8" />
            <stop offset="55%" stopColor="#7C3AED" />
            <stop offset="100%" stopColor="#E11D48" />
          </linearGradient>
        </defs>
        <rect x="2" y="5" width="28" height="28" rx="8" fill="url(#fynd-grad)" />
        <path d="M11 26V13.5C11 11.8 12.4 10.5 14.2 10.5H22V14H15.5V17.5H21V21H15.5V26H11Z" fill="#FFFFFF" />
        <text
          x="38"
          y="27"
          fill={textColor}
          fontSize="24"
          fontWeight="900"
          fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
          letterSpacing="-0.6"
        >
          fynd
        </text>
      </svg>
    );
  }

  if (lower.includes('ratl')) {
    return (
      <svg className={`${scaleClass} w-auto shrink-0`} viewBox="0 0 128 38" fill="none" aria-label="Ratl.ai">
        <rect x="2" y="5" width="28" height="28" rx="8" fill="#4F46E5" />
        <circle cx="11" cy="14" r="3" fill="#FFFFFF" />
        <circle cx="21" cy="14" r="3" fill="#FBBF24" />
        <circle cx="16" cy="24" r="3" fill="#FFFFFF" />
        <path d="M11 14L21 14L16 24Z" stroke="#FFFFFF" strokeWidth="1.6" strokeOpacity="0.7" />
        <text
          x="38"
          y="26.5"
          fill={textColor}
          fontSize="22"
          fontWeight="900"
          fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
          letterSpacing="-0.5"
        >
          Ratl<tspan fill="#4F46E5">.ai</tspan>
        </text>
      </svg>
    );
  }

  if (lower === 'sas' || lower.includes('sas')) {
    return (
      <svg className={`${scaleClass} w-auto shrink-0`} viewBox="0 0 108 38" fill="none" aria-label="SAS">
        <rect x="2" y="5" width="28" height="28" rx="7" fill="#00529B" />
        <circle cx="13" cy="15" r="5" stroke="#FFFFFF" strokeWidth="2.4" />
        <circle cx="19" cy="23" r="5" stroke="#7CC4FF" strokeWidth="2.4" />
        <text
          x="38"
          y="27"
          fill={dark ? '#FFFFFF' : '#00529B'}
          fontSize="25"
          fontWeight="900"
          fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
          letterSpacing="-0.4"
        >
          sas
        </text>
      </svg>
    );
  }

  if (lower.includes('infosys')) {
    return (
      <svg className={`${scaleClass} w-auto shrink-0`} viewBox="0 0 132 38" fill="none" aria-label="Infosys">
        <text
          x="2"
          y="27.5"
          fill={dark ? '#38BDF8' : '#007CC3'}
          fontSize="27"
          fontWeight="800"
          fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
          letterSpacing="-0.8"
        >
          Infosys
        </text>
      </svg>
    );
  }

  if (lower.includes('cnh')) {
    return (
      <svg className={`${scaleClass} w-auto shrink-0`} viewBox="0 0 124 38" fill="none" aria-label="CNH">
        <rect x="2" y="4" width="74" height="30" rx="5" fill="#C8102E" />
        <text
          x="39"
          y="26.5"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="21"
          fontWeight="900"
          fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
          letterSpacing="2.2"
        >
          CNH
        </text>
        <text
          x="83"
          y="24"
          fill={mutedText}
          fontSize="11"
          fontWeight="800"
          fontFamily="Outfit, system-ui, sans-serif"
          letterSpacing="0.6"
        >
          AI
        </text>
      </svg>
    );
  }

  if (lower.includes('solytics')) {
    return (
      <svg className={`${scaleClass} w-auto shrink-0`} viewBox="0 0 176 38" fill="none" aria-label="Solytics Partners">
        <polygon points="16,4 30,12 30,26 16,34 2,26 2,12" fill="#1E293B" stroke="#1D4ED8" strokeWidth="2" />
        <path d="M11 22.5C11 24 12.8 25 16 25C19.2 25 21 23.6 21 21.6C21 19.6 19 18.8 15.8 18.2C12.8 17.6 11.2 16.8 11.2 15C11.2 13.2 13 12 16 12C18.8 12 20.5 13 20.6 14.4" stroke="#FBBF24" strokeWidth="2.4" strokeLinecap="round" />
        <text
          x="38"
          y="18.5"
          fill={textColor}
          fontSize="14.5"
          fontWeight="900"
          fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
          letterSpacing="-0.2"
        >
          SOLYTICS
        </text>
        <text
          x="38"
          y="31"
          fill={mutedText}
          fontSize="10.5"
          fontWeight="700"
          fontFamily="Outfit, system-ui, sans-serif"
          letterSpacing="1.8"
        >
          PARTNERS
        </text>
      </svg>
    );
  }

  if (
    lower.includes('iit') ||
    lower.includes('iiit') ||
    lower.includes('vit') ||
    lower.includes('imi') ||
    lower.includes('kiit') ||
    lower.includes('wbut')
  ) {
    return (
      <span className="inline-flex items-center gap-2 shrink-0">
        <CollegeCrestSvg
          name={name}
          className={size === 'lg' ? 'h-10 w-10 shrink-0' : size === 'md' ? 'h-8 w-8 shrink-0' : 'h-6 w-6 shrink-0'}
        />
        <span
          className={`font-display font-extrabold tracking-tight leading-tight ${
            size === 'lg' ? 'text-base sm:text-lg' : size === 'md' ? 'text-sm' : 'text-xs'
          } ${dark ? 'text-white' : 'text-[#0D0E12]'}`}
        >
          {name}
        </span>
      </span>
    );
  }

  return (
    <span className={`font-display font-extrabold tracking-tight text-sm ${dark ? 'text-white' : 'text-[#0D0E12]'}`}>
      {name}
    </span>
  );
}

export function BrandGlyph({ name, dark, size = 'sm' }) {
  const lower = name.toLowerCase();
  const box = size === 'md' ? 'h-7 w-7' : 'h-5 w-5';

  if (lower.includes('microsoft')) {
    return (
      <svg className={`${box} shrink-0`} viewBox="0 0 24 24" aria-hidden="true">
        <rect x="2" y="2" width="9.2" height="9.2" rx="1" fill="#F25022" />
        <rect x="12.8" y="2" width="9.2" height="9.2" rx="1" fill="#7FBA00" />
        <rect x="2" y="12.8" width="9.2" height="9.2" rx="1" fill="#00A4EF" />
        <rect x="12.8" y="12.8" width="9.2" height="9.2" rx="1" fill="#FFB900" />
      </svg>
    );
  }

  if (
    lower.includes('iit') ||
    lower.includes('iiit') ||
    lower.includes('vit') ||
    lower.includes('imi') ||
    lower.includes('kiit') ||
    lower.includes('wbut')
  ) {
    return <CollegeCrestSvg name={name} className={size === 'md' ? 'h-8 w-8 shrink-0' : 'h-6 w-6 shrink-0'} />;
  }

  return <OriginalBrandLogo name={name} dark={dark} size={size === 'md' ? 'sm' : 'xs'} />;
}

export function CompanyLogoMark({ affiliation, dark = false, highlightCollege = false }) {
  const isCollege = isCollegeAffiliation(affiliation);

  return (
    <div
      className={`flex items-center justify-between gap-2.5 rounded-xl border px-3 py-2.5 ${
        dark
          ? isCollege && highlightCollege
            ? 'border-[#FBBF24]/50 bg-[#FBBF24]/10 text-white'
            : 'border-white/15 bg-white/[0.06] text-white'
          : isCollege && highlightCollege
            ? 'border-[#1D4ED8]/30 bg-[#EFF6FF] text-[#0D0E12]'
            : 'border-[#E4DFD5] bg-white text-[#0D0E12]'
      }`}
    >
      <div className="flex items-center min-w-0 overflow-hidden">
        <OriginalBrandLogo name={affiliation.name} dark={dark} size="xs" />
      </div>
      <span
        className={`text-xs font-extrabold whitespace-nowrap shrink-0 ${
          dark
            ? isCollege && highlightCollege
              ? 'text-[#FBBF24]'
              : 'text-slate-300'
            : isCollege && highlightCollege
              ? 'text-[#1D4ED8]'
              : 'text-[#373C4B]'
        }`}
      >
        {affiliation.relationship}
      </span>
    </div>
  );
}
