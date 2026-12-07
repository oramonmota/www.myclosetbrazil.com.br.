import { FormEvent, useState } from 'react';
import { Check, MessageCircle } from 'lucide-react';
import { BRAND_INFO, INSTITUTIONAL_PILLARS, buildWhatsAppUrl } from '../data/boutiqueData';

const OCCASIONS = [
  'Executivo & Corporativo',
  'Evento Social & Gala',
  'Casual Chic & Viagem',
  'Renovação de Guarda-Roupa',
];

const SIZES = ['PP', 'P', 'M', 'G', 'GG'];

export function InstitutionalSection() {
  const [name, setName] = useState('');
  const [occasion, setOccasion] = useState(OCCASIONS[0]);
  const [channel, setChannel] = useState<'Loja Física' | 'Online via WhatsApp'>('Online via WhatsApp');
  const [size, setSize] = useState('M');
  const [errorMessage, setErrorMessage] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    if (trimmedName.length < 2) {
      setErrorMessage('Por favor, informe seu nome para personalizar o atendimento.');
      return;
    }
    setErrorMessage('');

    const message = `Olá! Meu nome é ${trimmedName}. Gostaria de agendar uma consultoria (${channel}) para a ocasião "${occasion}", tamanho aproximado ${size}.`;
    const url = buildWhatsAppUrl(message);
    setSubmittedUrl(url);
  };

  return (
    <section id="institucional" className="border-b border-[#ecd3d5] bg-[#f9eff0] py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Corporate Brand Identity & 3 Numbered Pillars */}
          <div className="lg:col-span-7">
            <p className="text-xs font-medium text-[#6b4c4f]">
              Perfil Institucional · {BRAND_INFO.name}
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#361f21] sm:text-4xl [text-wrap:balance]">
              Moda feminina estruturada com precisão e atendimento consultivo.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#6b4c4f]">
              Reconhecida pela excelência no caimento e pela sofisticação discreta de suas coleções,
              a My Closet Brazil une a experiência acolhedora de uma boutique tradicional na{' '}
              <strong className="font-semibold text-[#361f21]">{BRAND_INFO.address}</strong> à
              agilidade do atendimento digital sob demanda.
            </p>

            <div className="mt-10 divide-y divide-[#e3b9bb] border-y border-[#e3b9bb]">
              {INSTITUTIONAL_PILLARS.map((pillar) => (
                <div key={pillar.number} className="py-6 first:pt-5 last:pb-5">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-5">
                    <span className="font-display text-xl font-semibold text-[#8c4c51] tabular-nums shrink-0">
                      {pillar.number}
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-[#361f21]">{pillar.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#6b4c4f]">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Interactive WhatsApp Concierge Booking Card */}
          <div className="rounded-xl border border-[#ecd3d5] bg-white p-6 sm:p-8 lg:col-span-5">
            <p className="text-xs font-medium text-[#6b4c4f]">Atendimento Express</p>
            <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#361f21]">
              Agende sua Consultoria
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#6b4c4f]">
              Informe o que você procura para iniciar uma conversa já direcionada com nossas
              especialistas no WhatsApp.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div>
                <label htmlFor="consult-name" className="block text-xs font-semibold text-[#361f21]">
                  Seu nome
                </label>
                <input
                  id="consult-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errorMessage) setErrorMessage('');
                  }}
                  placeholder="Ex.: Mariana Ferreira"
                  className="mt-1.5 w-full rounded-lg border border-[#ecd3d5] bg-[#f9eff0]/60 px-3.5 py-2.5 text-sm text-[#361f21] placeholder:text-[#6b4c4f]/60 focus:border-[#8c4c51] focus:bg-white focus:outline-none"
                />
                {errorMessage && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-[#9F1239]">
                    {errorMessage}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="consult-occasion"
                  className="block text-xs font-semibold text-[#361f21]"
                >
                  Ocasião ou estilo principal
                </label>
                <select
                  id="consult-occasion"
                  value={occasion}
                  onChange={(e) => setOccasion(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-[#ecd3d5] bg-[#f9eff0]/60 px-3.5 py-2.5 text-sm text-[#361f21] focus:border-[#8c4c51] focus:bg-white focus:outline-none"
                >
                  {OCCASIONS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <span className="block text-xs font-semibold text-[#361f21]">Formato</span>
                  <div className="mt-1.5 grid grid-cols-1 gap-1.5">
                    {(['Online via WhatsApp', 'Loja Física'] as const).map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setChannel(option)}
                        className={`min-h-[38px] rounded-lg border px-3 py-1.5 text-left text-xs font-medium transition-colors duration-150 ${
                          channel === option
                            ? 'border-[#8c4c51] bg-[#e3b9bb] text-[#361f21] font-semibold'
                            : 'border-[#ecd3d5] bg-[#f9eff0] text-[#6b4c4f] hover:text-[#361f21]'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-semibold text-[#361f21]">
                    Tamanho habitual
                  </span>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {SIZES.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setSize(item)}
                        className={`min-h-[38px] min-w-[38px] rounded-lg border px-2.5 text-xs font-semibold transition-colors duration-150 ${
                          size === item
                            ? 'border-[#8c4c51] bg-[#e3b9bb] text-[#361f21]'
                            : 'border-[#ecd3d5] bg-[#f9eff0] text-[#6b4c4f] hover:text-[#361f21]'
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="mt-2 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#8c4c51] px-5 py-3 text-sm font-semibold text-white hover:bg-[#763d42] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8c4c51] focus-visible:ring-offset-2"
              >
                <MessageCircle className="h-4 w-4 text-[#f9eff0]" aria-hidden="true" />
                <span>Preparar Atendimento no WhatsApp</span>
              </button>
            </form>

            {submittedUrl && (
              <div
                role="status"
                className="mt-4 rounded-lg border border-[#e3b9bb] bg-[#f9eff0] p-4"
              >
                <div className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#8c4c51]" aria-hidden="true" />
                  <div className="text-xs text-[#361f21]">
                    <p className="font-semibold">Resumo pronto para envio</p>
                    <p className="mt-1 text-[#6b4c4f]">
                      Clique abaixo para abrir a conversa com sua preferência ({occasion}, tam.{' '}
                      {size}).
                    </p>
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex min-h-[38px] items-center justify-center gap-2 rounded-lg bg-[#8c4c51] px-4 py-2 text-xs font-semibold text-white hover:bg-[#763d42]"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-[#f9eff0]" aria-hidden="true" />
                      <span>Abrir Conversa no WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
