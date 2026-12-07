import { useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { BRAND_INFO, buildWhatsAppUrl } from '../data/boutiqueData';
import { BrandMark } from './BrandMark';

const NAV_LINKS = [
  { label: 'Galeria', href: '#galeria' },
  { label: 'Institucional', href: '#institucional' },
  { label: 'Depoimentos', href: '#depoimentos' },
  { label: 'FAQ', href: '#faq' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const whatsappHref = buildWhatsAppUrl(
    'Olá! Gostaria de falar com uma consultora da My Closet Brazil.'
  );

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-[#ecd3d5] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Lockup */}
        <a
          href="#inicio"
          className="inline-flex items-center gap-3 font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#361f21] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8c4c51] focus-visible:ring-offset-2"
        >
          <BrandMark className="h-10 w-10 rounded-lg border border-[#ecd3d5] shrink-0" />
          <span>{BRAND_INFO.name}</span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="Navegação principal" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#6b4c4f] hover:text-[#361f21] underline-offset-4 hover:underline transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8c4c51] focus-visible:ring-offset-2"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-[#e3b9bb] px-4 py-2 text-xs font-semibold text-[#361f21] hover:bg-[#d9a7aa] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8c4c51] focus-visible:ring-offset-2"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Falar no WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#ecd3d5] text-[#361f21] hover:bg-[#f9eff0] md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8c4c51]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {mobileOpen && (
        <div className="border-b border-[#ecd3d5] bg-white px-4 pb-6 pt-3 md:hidden">
          <nav aria-label="Navegação mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-[#361f21] hover:bg-[#f9eff0]"
              >
                {item.label}
              </a>
            ))}
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#8c4c51] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#763d42]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Atendimento via WhatsApp</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
