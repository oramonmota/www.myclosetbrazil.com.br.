import { Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/boutiqueData';

export function TestimonialsSection() {
  return (
    <section id="depoimentos" className="border-b border-[#ecd3d5] bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#ecd3d5] pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium text-[#6b4c4f]">
              Prova Social · Depoimentos de Clientes
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#361f21] sm:text-4xl [text-wrap:balance]">
              Experiências reais em loja e via WhatsApp
            </h2>
          </div>

          <div className="flex items-center gap-3 text-xs text-[#6b4c4f]">
            <div className="flex items-center gap-0.5 text-[#8c4c51]" aria-label="Avaliação 5 de 5">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star
                  key={index}
                  className="h-3.5 w-3.5 fill-[#e3b9bb] text-[#8c4c51]"
                  aria-hidden="true"
                />
              ))}
            </div>
            <span className="font-semibold text-[#361f21] tabular-nums">5,0 / 5,0</span>
            <span aria-hidden="true">·</span>
            <span>Atendimento consultivo avaliado</span>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {TESTIMONIALS.map((testimonial) => (
            <article
              key={testimonial.id}
              className="flex flex-col justify-between rounded-xl border border-[#ecd3d5] bg-[#f9eff0] p-6 sm:p-8"
            >
              <div>
                <p className="text-xs font-medium text-[#6b4c4f]">{testimonial.context}</p>
                <blockquote className="mt-4 text-sm leading-relaxed text-[#361f21]">
                  “{testimonial.quote}”
                </blockquote>
              </div>

              <div className="mt-6 border-t border-[#e3b9bb] pt-5">
                <p className="text-xs font-medium text-[#6b4c4f]">
                  Resultado: <span className="text-[#361f21]">{testimonial.outcome}</span>
                </p>

                <div className="mt-4">
                  <p className="font-display text-xl font-semibold text-[#361f21]">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-[#6b4c4f]">{testimonial.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
