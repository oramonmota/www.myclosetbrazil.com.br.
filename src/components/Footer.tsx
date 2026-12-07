import { MessageCircle } from 'lucide-react';
import { BRAND_INFO, buildWhatsAppUrl } from '../data/boutiqueData';
import { BrandMark } from './BrandMark';

export function Footer() {
  const whatsappUrl = buildWhatsAppUrl(
    'Olá! Estou no site da My Closet Brazil e gostaria de iniciar um atendimento.'
  );

  return (
    <footer className="bg-white py-12 lg:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Final Conversion Banner in Exact Logo Pink & Crisp White */}
        <div className="flex flex-col items-start justify-between gap-6 rounded-xl border border-[#d9a7aa] bg-[#e3b9bb] p-6 sm:p-10 lg:flex-row lg:items-center">
          <div>
            <p className="text-xs font-medium text-[#4b2d30]">Consultoria Direta</p>
            <h2 className="mt-1.5 font-display text-2xl font-semibold text-[#361f21] sm:text-3xl [text-wrap:balance]">
              Pronta para encontrar sua próxima produção?
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#4b2d30]">
              Converse agora com nossa equipe pelo WhatsApp {BRAND_INFO.phoneDisplay} ou visite nossa
              boutique na {BRAND_INFO.address}.
            </p>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-[#361f21] hover:bg-[#f9eff0] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#361f21] focus-visible:ring-offset-2"
          >
            <MessageCircle className="h-4 w-4 text-[#8c4c51]" aria-hidden="true" />
            <span>Iniciar Atendimento no WhatsApp</span>
          </a>
        </div>

        {/* Quiet Institutional Footer */}
        <div className="mt-12 grid grid-cols-1 gap-8 border-t border-[#ecd3d5] pt-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <a
              href="#inicio"
              className="inline-flex items-center gap-3.5 font-display text-2xl font-semibold tracking-tight text-[#361f21]"
            >
              <BrandMark className="h-14 w-14 rounded-xl border border-[#ecd3d5] shrink-0" />
              <span>{BRAND_INFO.name}</span>
            </a>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#6b4c4f]">
              {BRAND_INFO.tagline}. Curadoria de alfaiataria, vestidos e atendimento consultivo
              presencial e digital.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold text-[#361f21]">Navegação</p>
            <ul className="mt-3 space-y-2 text-xs text-[#6b4c4f]">
              <li>
                <a href="#galeria" className="hover:text-[#8c4c51] transition-colors">
                  Galeria de Fotos
                </a>
              </li>
              <li>
                <a href="#institucional" className="hover:text-[#8c4c51] transition-colors">
                  Perfil Institucional
                </a>
              </li>
              <li>
                <a href="#depoimentos" className="hover:text-[#8c4c51] transition-colors">
                  Depoimentos de Clientes
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#8c4c51] transition-colors">
                  Perguntas Frequentes
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold text-[#361f21]">Boutique & Contato</p>
            <ul className="mt-3 space-y-2 text-xs text-[#6b4c4f]">
              <li>{BRAND_INFO.address}</li>
              <li className="tabular-nums">WhatsApp: {BRAND_INFO.phoneDisplay}</li>
              <li>{BRAND_INFO.hours}</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-[#ecd3d5] pt-6 text-xs text-[#6b4c4f]">
          <p>© {new Date().getFullYear()} My Closet Brazil. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
