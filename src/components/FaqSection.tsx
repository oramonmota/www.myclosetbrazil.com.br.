import { useState } from 'react';
import { MapPin, MessageCircle, Minus, Phone, Plus } from 'lucide-react';
import { BRAND_INFO, FAQ_ITEMS, buildWhatsAppUrl } from '../data/boutiqueData';
import { BrandMark } from './BrandMark';

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  const faqWhatsAppUrl = buildWhatsAppUrl(
    'Olá! Tenho uma dúvida sobre peças, medidas ou entrega da My Closet Brazil.'
  );

  return (
    <section id="faq" className="border-b border-[#ecd3d5] bg-[#f9eff0] py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Column: FAQ Intro & Physical Boutique Location Card */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#6b4c4f]">Dúvidas Frequentes · FAQ</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#361f21] sm:text-4xl [text-wrap:balance]">
              Informações essenciais antes da sua visita ou pedido
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#6b4c4f]">
              Esclarecemos os principais pontos sobre consultoria de numeração, ajustes de atelier,
              envio e atendimento presencial.
            </p>

            <div className="mt-8 rounded-xl border border-[#e3b9bb] bg-white p-6">
              <div className="flex items-center gap-3.5">
                <BrandMark className="h-14 w-14 rounded-xl border border-[#ecd3d5] shrink-0" />
                <div>
                  <p className="font-display text-xl font-semibold text-[#361f21]">
                    {BRAND_INFO.name}
                  </p>
                  <p className="text-xs text-[#6b4c4f]">{BRAND_INFO.tagline}</p>
                </div>
              </div>

              <div className="mt-5 space-y-3 text-sm text-[#6b4c4f]">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8c4c51]" aria-hidden="true" />
                  <span>{BRAND_INFO.address}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#8c4c51]" aria-hidden="true" />
                  <span className="tabular-nums">{BRAND_INFO.phoneDisplay}</span>
                </div>
                <p className="text-xs text-[#6b4c4f]">{BRAND_INFO.hours}</p>
              </div>

              <a
                href={faqWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#e3b9bb] px-4 py-2.5 text-xs font-semibold text-[#361f21] hover:bg-[#d9a7aa] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8c4c51]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Tirar Dúvida pelo WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Column: Accessible Accordion */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-[#ecd3d5] rounded-xl border border-[#ecd3d5] bg-white">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div key={item.id} className="px-6 py-5">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      onClick={() => toggleItem(item.id)}
                      className="flex min-h-[40px] w-full items-center justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8c4c51] rounded-md"
                    >
                      <span className="text-sm font-semibold text-[#361f21] sm:text-base">
                        {item.question}
                      </span>
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#ecd3d5] bg-[#f9eff0] text-[#8c4c51]">
                        {isOpen ? (
                          <Minus className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Plus className="h-4 w-4" aria-hidden="true" />
                        )}
                      </span>
                    </button>

                    {isOpen && (
                      <div
                        id={`faq-panel-${item.id}`}
                        className="mt-3 pr-10 text-sm leading-relaxed text-[#6b4c4f]"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
