export const BRAND_INFO = {
  name: 'My Closet Brazil',
  tagline: 'Moda Feminina de Alto Padrão',
  address: 'Rua Raimundo Santana, 416',
  phoneDisplay: '(87) 99675-9089',
  whatsappNumber: '5587996759089',
  hours: 'Segunda a Sexta, 9h às 19h · Sábado, 9h às 14h',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const HERO_IMAGE = '/src/assets/images/hero_boutique_campaign_1796652132739.jpg';

export type LookCategory =
  | 'Todas'
  | 'Vestido'
  | 'Blusas'
  | 'Calças'
  | 'Shorts'
  | 'Conjuntos'
  | 'Macaquinhos';

export interface LookItem {
  id: string;
  title: string;
  category: Exclude<LookCategory, 'Todas'>;
  fabric: string;
  sizes: string[];
  price: string;
  images: string[];
  alt: string;
  description: string;
}

export const LOOK_CATEGORIES: LookCategory[] = [
  'Todas',
  'Vestido',
  'Blusas',
  'Calças',
  'Shorts',
  'Conjuntos',
  'Macaquinhos',
];

export const LOOKBOOK_ITEMS: LookItem[] = [
  {
    id: 'vestido-midi-seda-rose',
    title: 'Vestido Midi Seda Rosé',
    category: 'Vestido',
    fabric: 'Cetim de Seda Pura',
    sizes: ['PP', 'P', 'M', 'G'],
    price: 'R$ 1.480,00',
    images: ['/src/assets/images/look_vestido_seda_blush_1796652133574.jpg'],
    alt: 'Modelo vestindo vestido midi fluido em seda rosé blush com decote drapeado',
    description:
      'Silhueta enviesada que acompanha o movimento natural do corpo, com decote drapeado sutil e mangas amplas com acabamento francês.',
  },
  {
    id: 'blusa-seda-transpassada',
    title: 'Blusa Seda Transpassada Rosé',
    category: 'Blusas',
    fabric: 'Seda Acetinada',
    sizes: ['PP', 'P', 'M', 'G', 'GG'],
    price: 'R$ 690,00',
    images: ['/src/assets/images/look_blusa_seda_blush_1796655592288.jpg'],
    alt: 'Modelo vestindo blusa transpassada em seda rosé com faixa na cintura e punhos estruturados',
    description:
      'Modelagem envelope com amarração ajustável na cintura e punhos abotoados. Versátil para composições executivas ou produções noturnas.',
  },
  {
    id: 'calca-pantalona-linho',
    title: 'Calça Pantalona Linho Rosé',
    category: 'Calças',
    fabric: 'Linho Misto Premium',
    sizes: ['PP', 'P', 'M', 'G', 'GG'],
    price: 'R$ 840,00',
    images: ['/src/assets/images/look_calca_alfaiataria_1796655591341.jpg'],
    alt: 'Modelo vestindo calça pantalona de cintura alta em linho rosé claro com pregas frontais',
    description:
      'Cintura alta com cós estruturado, cinto forrado do mesmo tecido e pregas frontais que alongam a silhueta com conforto térmico.',
  },
  {
    id: 'short-alfaiataria-linho',
    title: 'Short Alfaiataria Linho Off-White',
    category: 'Shorts',
    fabric: 'Linho Puro Europeu',
    sizes: ['PP', 'P', 'M', 'G'],
    price: 'R$ 560,00',
    images: ['/src/assets/images/look_shorts_alfaiataria_1796655592187.jpg'],
    alt: 'Modelo usando short de alfaiataria em linho off-white com pregas e blusa rosé',
    description:
      'Corte reto de alfaiataria com cintura marcada, bolsos faca laterais e forro leve que garante zero transparência.',
  },
  {
    id: 'alfaiataria-linho-branco',
    title: 'Conjunto Alfaiataria Linho Off-White',
    category: 'Conjuntos',
    fabric: 'Linho Puro Europeu',
    sizes: ['PP', 'P', 'M', 'G', 'GG'],
    price: 'R$ 1.290,00',
    images: ['/src/assets/images/look_alfaiataria_branca_1796652132707.jpg'],
    alt: 'Modelo vestindo blazer trespassado e calça pantalona em linho off-white da My Closet Brazil',
    description:
      'Blazer de corte duplo com ombreiras anatômicas e botões perolados, acompanhado de calça pantalona de cintura alta com forro em algodão acetinado.',
  },
  {
    id: 'macaquinho-alfaiataria-rose',
    title: 'Macaquinho Alfaiataria Rosé',
    category: 'Macaquinhos',
    fabric: 'Crepe de Alfaiataria',
    sizes: ['PP', 'P', 'M', 'G'],
    price: 'R$ 920,00',
    images: ['/src/assets/images/look_macaquinho_chique_1796655593740.jpg'],
    alt: 'Modelo vestindo macaquinho estruturado em alfaiataria rosé com lapela e faixa na cintura',
    description:
      'Peça única com gola blazer, bolsos utilitários discretos e faixa para acinturar. Combina praticidade e sofisticação em qualquer ocasião.',
  },
  {
    id: 'conjunto-tricot-plissado',
    title: 'Conjunto Tricot & Plissado Champagne',
    category: 'Conjuntos',
    fabric: 'Tricot Modal & Crepe',
    sizes: ['P', 'M', 'G', 'GG'],
    price: 'R$ 980,00',
    images: ['/src/assets/images/look_conjunto_resort_1796652132996.jpg'],
    alt: 'Modelo usando blusa canelada marfim e saia midi plissada champagne em ambiente minimalista',
    description:
      'Composição versátil para compromissos diurnos e viagens executivas. Blusa de tricot respirável combinada à saia midi de plissado permanente.',
  },
  {
    id: 'vestido-gala-ivory',
    title: 'Vestido Longo Cetim Ivory',
    category: 'Vestido',
    fabric: 'Zibeline de Seda',
    sizes: ['PP', 'P', 'M', 'G'],
    price: 'R$ 2.150,00',
    images: ['/src/assets/images/look_gala_noite_1796652133079.jpg'],
    alt: 'Modelo vestindo vestido longo estruturado em cetim ivory para eventos de gala',
    description:
      'Modelagem escultural com gola alta drapeada e cintura marcada por pregas assimétricas. Ideal para premiações, casamentos e recepções noturnas.',
  },
];

export interface InstitutionalPillar {
  number: string;
  title: string;
  description: string;
}

export const INSTITUTIONAL_PILLARS: InstitutionalPillar[] = [
  {
    number: '01.',
    title: 'Curadoria Autoral de Tecidos Nobres',
    description:
      'Selecionamos peças confeccionadas em seda pura, linho certificado e alfaiataria de alta gramatura, garantindo durabilidade e caimento impecável ao longo do dia.',
  },
  {
    number: '02.',
    title: 'Consultoria de Estilo Personalizada',
    description:
      'Nossa equipe avalia medidas, ocasião e paleta pessoal diretamente pelo WhatsApp ou em nossa boutique na Rua Raimundo Santana, 416, otimizando o seu tempo.',
  },
  {
    number: '03.',
    title: 'Ajustes de Atelier Próprio em até 48h',
    description:
      'Toda peça adquirida conta com conferência de modelagem e ajustes milimétricos de barra, cintura ou ombros realizados antes da retirada ou envio.',
  },
];

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  context: string;
  quote: string;
  outcome: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'helena-vasconcelos',
    name: 'Helena Vasconcelos',
    role: 'Diretora Jurídica · Vasconcelos & Associados',
    context: 'Cliente desde 2024',
    quote:
      'Precisava renovar meu guarda-roupa corporativo para uma agenda intensa de reuniões sem perder horas em provadores. Pelo WhatsApp, enviei minhas medidas e recebi uma seleção prévia impecável.',
    outcome: '3 conjuntos de alfaiataria ajustados e entregues no mesmo dia.',
  },
  {
    id: 'camila-albuquerque',
    name: 'Camila Albuquerque',
    role: 'Arquiteta Titular · Studio Albuquerque',
    context: 'Atendimento Presencial & Atelier',
    quote:
      'Tinha um casamento formal com menos de uma semana de antecedência e dificuldade para encontrar vestidos com acabamento discreto. Na My Closet Brazil, encontrei o modelo ideal na primeira visita.',
    outcome: 'Ajuste completo de barra e caimento finalizado em 48 horas.',
  },
  {
    id: 'beatriz-montenegro',
    name: 'Beatriz Montenegro',
    role: 'Médica Dermatologista · Clínica DermaCare',
    context: 'Consultoria Capsule Wardrobe',
    quote:
      'A paleta clara e os cortes atemporais da loja transformaram minha rotina na clínica. As peças combinam entre si com facilidade e mantêm a aparência estruturada do início ao fim do expediente.',
    outcome: 'Guarda-roupa cápsula com 6 peças versáteis de alto giro semanal.',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'whatsapp-compra',
    question: 'Como funciona o atendimento e a compra pelo WhatsApp?',
    answer:
      'Ao clicar em qualquer botão de WhatsApp do site, você é conectada diretamente a uma consultora da My Closet Brazil pelo número (87) 99675-9089. Enviamos fotos reais em detalhes, tabela de medidas da peça escolhida e finalizamos a reserva ou entrega com total praticidade.',
  },
  {
    id: 'endereco-horarios',
    question: 'Onde fica a loja física e qual o horário de funcionamento?',
    answer:
      'Nossa boutique está localizada na Rua Raimundo Santana, 416. Atendemos de segunda a sexta-feira, das 9h às 19h, e aos sábados, das 9h às 14h. Também oferecemos horários reservados mediante agendamento prévio pelo WhatsApp.',
  },
  {
    id: 'ajustes-atelier',
    question: 'A loja realiza ajustes de costura nas peças adquiridas?',
    answer:
      'Sim. Contamos com atelier parceiro dedicado para ajustes de barra, pences e ombros. Para compras presenciais na Rua Raimundo Santana, 416, o ajuste padrão é concluído em até 48 horas.',
  },
  {
    id: 'escolha-tamanho',
    question: 'Como garantir o tamanho correto ao comprar à distância?',
    answer:
      'Trabalhamos com grade do PP ao GG e conferimos cada peça com fita métrica antes do envio. Basta informar sua altura, numeração habitual ou medidas aproximadas no WhatsApp para indicarmos o caimento exato.',
  },
  {
    id: 'pagamento-envio',
    question: 'Quais são as formas de pagamento e entrega?',
    answer:
      'Aceitamos Pix, transferência e cartões de crédito com parcelamento sem juros. Para clientes da região, realizamos entrega expressa via portador no mesmo dia ou retirada na boutique; para todo o Brasil, enviamos via Sedex com seguro.',
  },
  {
    id: 'troca-devolucao',
    question: 'Qual é a política de troca da My Closet Brazil?',
    answer:
      'Peças sem uso, com etiqueta original fixada e sem ajustes personalizados podem ser trocadas em até 7 dias corridos após o recebimento, diretamente na loja física ou via logística reversa solicitada pelo WhatsApp.',
  },
];
