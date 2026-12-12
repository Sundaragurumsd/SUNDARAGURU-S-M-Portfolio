import { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { RESUME_DATA } from '../data/resumeData';

const NAV_LINKS = [
  { href: '#summary', label: 'Summary' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#credentials', label: 'Certifications' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact Me' },
] as const;

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="no-print sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:gap-6 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-display text-sm font-bold tracking-wide text-[#0B1F3A] whitespace-nowrap shrink-0 sm:text-base focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-700"
        >
          {RESUME_DATA.fullName.toUpperCase()}
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Resume sections" className="hidden lg:flex items-center gap-5">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-600 transition-colors duration-150 hover:text-[#0B1F3A] hover:underline hover:decoration-cyan-600 hover:underline-offset-8 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-700"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary action & mobile drawer toggle */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <a
            href={RESUME_DATA.contact.resumePdfUrl}
            download={RESUME_DATA.contact.resumeDownloadFilename}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#0B1F3A] px-3 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#13325C] whitespace-nowrap shrink-0 sm:gap-2 sm:px-4 sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-600"
          >
            <Download className="h-4 w-4 text-cyan-300" aria-hidden="true" />
            <span className="sm:hidden">Resume</span>
            <span className="hidden sm:inline">Download Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors duration-150 hover:bg-slate-50 lg:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile resume sections"
          className="border-t border-slate-200 bg-white px-4 py-3 lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={handleLinkClick}
                  className="flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium text-slate-700 transition-colors duration-150 hover:bg-slate-50 hover:text-[#0B1F3A]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
