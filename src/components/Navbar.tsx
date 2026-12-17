import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { NAV_LINKS, STORE_URL } from '../data/brandData';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#E5DDD0]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Botanical Serif Wordmark */}
        <a
          href="#top"
          className="font-editorial text-2xl md:text-[27px] font-bold tracking-tight text-[#3A251B] hover:text-[#265C43] transition-colors whitespace-nowrap shrink-0"
        >
          Farm to Life
        </a>

        {/* Zone 2: 4 concise single-line text links */}
        <nav aria-label="주요 메뉴" className="hidden md:flex items-center gap-8 text-sm font-medium text-[#5D4D42]">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#265C43] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#265C43]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="hidden md:flex items-center shrink-0">
          <a
            href={STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-md bg-[#7D1E32] text-[#FAF7F2] hover:bg-[#265C43] transition-colors whitespace-nowrap shrink-0"
          >
            <span>스마트스토어</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? '메뉴 닫기' : '메뉴 열기'}
          aria-expanded={mobileOpen}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#3A251B] hover:text-[#265C43] transition-colors"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#FAF7F2] border-b border-[#E5DDD0] px-6 py-5">
          <nav aria-label="모바일 메뉴" className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-2.5 text-base font-medium text-[#3A251B] hover:text-[#265C43] border-b border-[#E5DDD0]/70"
              >
                {link.label}
              </a>
            ))}
            <a
              href={STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-3 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-md bg-[#7D1E32] text-[#FAF7F2] hover:bg-[#265C43] transition-colors"
            >
              <span>스마트스토어 구매하기</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
