interface LuminaireBlueprintSvgProps {
  variant?: 'cascade' | 'atrium';
  label: string;
}

export function LuminaireBlueprintSvg({ variant = 'cascade', label }: LuminaireBlueprintSvgProps) {
  return (
    <div className="relative w-full h-full bg-[#171714] flex flex-col items-center justify-center p-6 overflow-hidden select-none">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 35%, rgba(182, 141, 64, 0.35), transparent 65%)',
        }}
      />
      <svg
        viewBox="0 0 320 220"
        className="w-full max-w-[260px] h-auto relative z-10"
        role="img"
        aria-label={`Architectural elevation drawing of ${label}`}
      >
        <line x1="20" y1="20" x2="300" y2="20" stroke="#B68D40" strokeOpacity="0.45" strokeWidth="1" />
        <rect x="132" y="20" width="56" height="6" fill="none" stroke="#D4AF6A" strokeWidth="1.2" />

        {variant === 'cascade' ? (
          <>
            <line x1="80" y1="26" x2="80" y2="86" stroke="#D4AF6A" strokeOpacity="0.6" strokeWidth="1" />
            <line x1="240" y1="26" x2="240" y2="86" stroke="#D4AF6A" strokeOpacity="0.6" strokeWidth="1" />
            <line x1="160" y1="26" x2="160" y2="86" stroke="#D4AF6A" strokeOpacity="0.4" strokeDasharray="3 3" strokeWidth="1" />
            <rect x="44" y="86" width="232" height="14" rx="2" fill="none" stroke="#D4AF6A" strokeWidth="1.4" />
            <line x1="56" y1="100" x2="56" y2="122" stroke="#FAF8F5" strokeOpacity="0.55" strokeWidth="1" />
            <line x1="82" y1="100" x2="82" y2="128" stroke="#FAF8F5" strokeOpacity="0.55" strokeWidth="1" />
            <line x1="108" y1="100" x2="108" y2="132" stroke="#FAF8F5" strokeOpacity="0.55" strokeWidth="1" />
            <line x1="134" y1="100" x2="134" y2="136" stroke="#FAF8F5" strokeOpacity="0.55" strokeWidth="1" />
            <line x1="160" y1="100" x2="160" y2="140" stroke="#D4AF6A" strokeOpacity="0.85" strokeWidth="1.2" />
            <line x1="186" y1="100" x2="186" y2="136" stroke="#FAF8F5" strokeOpacity="0.55" strokeWidth="1" />
            <line x1="212" y1="100" x2="212" y2="132" stroke="#FAF8F5" strokeOpacity="0.55" strokeWidth="1" />
            <line x1="238" y1="100" x2="238" y2="128" stroke="#FAF8F5" strokeOpacity="0.55" strokeWidth="1" />
            <line x1="264" y1="100" x2="264" y2="122" stroke="#FAF8F5" strokeOpacity="0.55" strokeWidth="1" />
            <line x1="36" y1="164" x2="284" y2="164" stroke="#FAF8F5" strokeOpacity="0.2" strokeDasharray="2 4" strokeWidth="1" />
            <text x="160" y="184" textAnchor="middle" fill="#D4AF6A" fontSize="9" letterSpacing="2">
              2100 MM LINEAR ELEVATION
            </text>
          </>
        ) : (
          <>
            <line x1="110" y1="26" x2="110" y2="62" stroke="#D4AF6A" strokeWidth="1" />
            <line x1="210" y1="26" x2="210" y2="62" stroke="#D4AF6A" strokeWidth="1" />
            <ellipse cx="160" cy="64" rx="78" ry="12" fill="none" stroke="#D4AF6A" strokeWidth="1.2" />
            <ellipse cx="160" cy="100" rx="58" ry="10" fill="none" stroke="#D4AF6A" strokeWidth="1.2" />
            <ellipse cx="160" cy="134" rx="38" ry="8" fill="none" stroke="#D4AF6A" strokeWidth="1.2" />
            <line x1="102" y1="64" x2="102" y2="100" stroke="#FAF8F5" strokeOpacity="0.4" strokeWidth="1" />
            <line x1="218" y1="64" x2="218" y2="100" stroke="#FAF8F5" strokeOpacity="0.4" strokeWidth="1" />
            <text x="160" y="184" textAnchor="middle" fill="#D4AF6A" fontSize="9" letterSpacing="2">
              ARCHITECTURAL HELIX SPEC
            </text>
          </>
        )}
      </svg>
    </div>
  );
}
