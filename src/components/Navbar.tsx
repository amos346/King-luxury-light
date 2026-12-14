interface NavbarProps {
  onNavigate: (sectionId: string) => void;
}

const NAV_LINKS = [
  { id: 'collections', label: 'Collections' },
  { id: 'engineering', label: 'Engineering' },
  { id: 'craft', label: 'Craft' },
  { id: 'projects', label: 'Projects' },
  { id: 'process', label: 'Process' },
];

export function Navbar({ onNavigate }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F5]/92 backdrop-blur-md border-b border-[#141412]/10">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('hero');
          }}
          className="font-serif text-xl sm:text-2xl font-medium tracking-tight text-[#141412] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B68D40]"
        >
          King Luxury Light
        </a>

        {/* Zone 2: 5 clean single-line text links */}
        <nav
          aria-label="Primary sections"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4A4843]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(link.id);
              }}
              className="py-1 border-b border-transparent hover:border-[#B68D40] hover:text-[#141412] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B68D40]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action button (stationary on click) */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('consultation')}
            className="btn-stationary px-5 py-2.5 text-xs font-medium tracking-wide bg-[#141412] text-[#FAF8F5] hover:bg-[#2A2925] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B68D40]"
          >
            Book Consultation
          </button>
        </div>
      </div>
    </header>
  );
}
