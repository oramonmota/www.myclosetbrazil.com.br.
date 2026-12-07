import { ArrowUpRight, MapPin, MessageCircle } from 'lucide-react';
import { BRAND_INFO, HERO_IMAGE, buildWhatsAppUrl } from '../data/boutiqueData';
import { ResilientImage } from './ResilientImage';

const HERO_METRICS = [
  {
    value: '48h',
    label: 'Ajustes de atelier próprio',
  },
  {
    value: 'PP ao GG',
    label: 'Curadoria com grade completa',
  },
  {
    value: '15 min',
    label: 'Atendimento médio no WhatsApp',
  },
  {
    value: BRAND_INFO.address,
    label: 'Boutique física & retirada',
  },
];

export function Hero() {
  const whatsappHref = buildWhatsAppUrl(
    'Olá! Gostaria de agendar uma consultoria ou conhecer as peças disponíveis da My Closet Brazil.'
  );

  return (
    <section
      id="inicio"
      className="border-b border-[#ecd3d5] bg-gradient-to-b from-white via-white to-[#f9eff0]"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
        {/* 2-Column Balanced Split Hero */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#6b4c4f]">
                <span>Boutique Feminina</span>
                <span aria-hidden="true">·</span>
                <span>{BRAND_INFO.address}</span>
              </div>

              <h1
                className="mt-4 font-display font-semibold tracking-tight text-[#361f21] [text-wrap:balance]"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.75rem)', lineHeight: 1.06 }}
              >
                Elegância atemporal em cada corte, curada para você.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#6b4c4f]">
                A <strong className="font-semibold text-[#361f21]">My Closet Brazil</strong> reúne
                alfaiataria estruturada, seda pura e peças exclusivas com atendimento consultivo
                direto pelo WhatsApp e prova reservada em nossa loja física.
              </p>
            </div>

            <div className="mt-8 pt-2">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#8c4c51] px-6 py-3 text-sm font-semibold text-white hover:bg-[#763d42] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8c4c51] focus-visible:ring-offset-2"
                >
                  <MessageCircle className="h-4 w-4 text-[#f9eff0]" aria-hidden="true" />
                  <span>Atendimento via WhatsApp</span>
                </a>

                <a
                  href="#galeria"
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-[#e3b9bb] bg-white px-5 py-3 text-sm font-semibold text-[#361f21] hover:bg-[#f9eff0] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8c4c51] focus-visible:ring-offset-2"
                >
                  <span>Explorar Galeria</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-6 flex items-center gap-2 text-xs text-[#6b4c4f]">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#8c4c51]" aria-hidden="true" />
                <span>
                  {BRAND_INFO.address} · Atendimento presencial e online ({BRAND_INFO.phoneDisplay})
                </span>
              </div>
            </div>
          </div>

          {/* Dominant 16:9 Architectural Boutique Visual */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[300px] overflow-hidden rounded-xl border border-[#ecd3d5] bg-[#f9eff0] lg:min-h-[440px]">
              <ResilientImage
                src={HERO_IMAGE}
                alt="Interior arquitetônico da boutique My Closet Brazil com araras de linho off-white, vestidos em seda blush e iluminação natural"
                className="h-full w-full object-cover object-left"
                fallbackTitle={BRAND_INFO.name}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#361f21]/20 via-transparent to-transparent"
              />
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Institutional Strip in Logo Pink */}
        <div className="mt-12 grid grid-cols-1 divide-y divide-[#cfa1a4] rounded-xl border border-[#d9a7aa] bg-[#e3b9bb] sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4">
          {HERO_METRICS.map((metric) => (
            <div key={metric.label} className="px-6 py-5">
              <p className="text-lg font-semibold tracking-tight text-[#361f21] tabular-nums">
                {metric.value}
              </p>
              <p className="mt-1 text-xs font-medium leading-snug text-[#4b2d30]">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
