import { ChangeEvent, useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  ImagePlus,
  MessageCircle,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import {
  LOOKBOOK_ITEMS,
  LOOK_CATEGORIES,
  LookCategory,
  LookItem,
  buildWhatsAppUrl,
} from '../data/boutiqueData';
import { BrandMark } from './BrandMark';
import { ResilientImage } from './ResilientImage';

const STORAGE_KEY = 'my_closet_brazil_gallery_v1';

type CustomGalleryMap = Record<string, string[]>;

function loadCustomGalleries(): CustomGalleryMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (parsed && typeof parsed === 'object') {
      return parsed as CustomGalleryMap;
    }
  } catch {
    // Ignore malformed local storage
  }
  return {};
}

async function compressImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Falha ao ler arquivo'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Formato de imagem inválido'));
      img.onload = () => {
        const maxDim = 1080;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          const ratio = Math.min(maxDim / width, maxDim / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.85));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function LookbookGallery() {
  const [activeCategory, setActiveCategory] = useState<LookCategory>('Todas');
  const [customGalleries, setCustomGalleries] = useState<CustomGalleryMap>(() =>
    loadCustomGalleries()
  );
  const [cardPhotoIndex, setCardPhotoIndex] = useState<Record<string, number>>({});
  const [selectedLookId, setSelectedLookId] = useState<string | null>(null);
  const [modalPhotoIndex, setModalPhotoIndex] = useState<number>(0);
  const [selectedSize, setSelectedSize] = useState<string>('M');

  const [isManagerOpen, setIsManagerOpen] = useState(false);
  const [managerProductId, setManagerProductId] = useState<string>(LOOKBOOK_ITEMS[0].id);
  const [uploadStatus, setUploadStatus] = useState<string>('');
  const modalFileInputRef = useRef<HTMLInputElement | null>(null);
  const managerFileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(customGalleries));
    } catch {
      setUploadStatus('Limite de armazenamento do navegador atingido para novas fotos.');
    }
  }, [customGalleries]);

  const getProductImages = (item: LookItem): string[] => {
    const custom = customGalleries[item.id];
    if (custom && custom.length > 0) {
      return custom;
    }
    return item.images;
  };

  const selectedLook = selectedLookId
    ? LOOKBOOK_ITEMS.find((item) => item.id === selectedLookId) ?? null
    : null;

  const managerProduct =
    LOOKBOOK_ITEMS.find((item) => item.id === managerProductId) ?? LOOKBOOK_ITEMS[0];

  const filteredItems =
    activeCategory === 'Todas'
      ? LOOKBOOK_ITEMS
      : LOOKBOOK_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (!selectedLook && !isManagerOpen) return;

    if (selectedLook) {
      setSelectedSize(selectedLook.sizes[0] ?? 'M');
      setModalPhotoIndex(0);
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedLookId(null);
        setIsManagerOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedLook, isManagerOpen]);

  const handleAddPhotosToProduct = async (
    productId: string,
    files: FileList | null
  ) => {
    if (!files || files.length === 0) return;
    setUploadStatus('Processando fotos...');

    const targetItem = LOOKBOOK_ITEMS.find((item) => item.id === productId);
    if (!targetItem) return;

    try {
      const encoded = await Promise.all(
        Array.from(files)
          .filter((file) => file.type.startsWith('image/'))
          .map((file) => compressImageFile(file))
      );

      if (encoded.length === 0) {
        setUploadStatus('Selecione arquivos de imagem válidos (JPG, PNG ou WebP).');
        return;
      }

      setCustomGalleries((prev) => {
        const current = prev[productId] && prev[productId].length > 0
          ? prev[productId]
          : targetItem.images;
        return {
          ...prev,
          [productId]: [...current, ...encoded],
        };
      });

      setUploadStatus(
        `${encoded.length} ${encoded.length === 1 ? 'foto adicionada' : 'fotos adicionadas'} com sucesso.`
      );
    } catch {
      setUploadStatus('Não foi possível processar uma das imagens selecionadas.');
    }
  };

  const handleSetCoverPhoto = (productId: string, photoIndex: number) => {
    const targetItem = LOOKBOOK_ITEMS.find((item) => item.id === productId);
    if (!targetItem) return;

    setCustomGalleries((prev) => {
      const current = [...(prev[productId] && prev[productId].length > 0 ? prev[productId] : targetItem.images)];
      if (photoIndex < 0 || photoIndex >= current.length) return prev;
      const [chosen] = current.splice(photoIndex, 1);
      return {
        ...prev,
        [productId]: [chosen, ...current],
      };
    });
    setCardPhotoIndex((prev) => ({ ...prev, [productId]: 0 }));
    setModalPhotoIndex(0);
  };

  const handleRemovePhoto = (productId: string, photoIndex: number) => {
    const targetItem = LOOKBOOK_ITEMS.find((item) => item.id === productId);
    if (!targetItem) return;

    setCustomGalleries((prev) => {
      const current = [...(prev[productId] && prev[productId].length > 0 ? prev[productId] : targetItem.images)];
      if (current.length <= 1) return prev;
      current.splice(photoIndex, 1);
      return {
        ...prev,
        [productId]: current,
      };
    });
    setModalPhotoIndex(0);
    setCardPhotoIndex((prev) => ({ ...prev, [productId]: 0 }));
  };

  const handleFileChange = (productId: string) => (event: ChangeEvent<HTMLInputElement>) => {
    void handleAddPhotosToProduct(productId, event.target.files);
    event.target.value = '';
  };

  const conciergeUrl = buildWhatsAppUrl(
    'Olá! Gostaria de receber uma curadoria personalizada de peças da My Closet Brazil.'
  );

  return (
    <section id="galeria" className="border-b border-[#ecd3d5] bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header & Interactive Filter Controls */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#ecd3d5] pb-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium text-[#6b4c4f]">
                Acervo Selecionado · Galeria de Fotos
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#361f21] sm:text-4xl [text-wrap:balance]">
                Curadoria da Temporada
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#6b4c4f]">
                Explore nossas peças por categoria. Clique em qualquer look para navegar pelas
                fotos da peça, adicionar novas fotos ou consultar tamanhos pelo WhatsApp.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setUploadStatus('');
                setIsManagerOpen(true);
              }}
              className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-[#e3b9bb] bg-[#f9eff0] px-4 py-2 text-xs font-semibold text-[#361f21] hover:bg-[#e3b9bb] transition-colors duration-150 whitespace-nowrap shrink-0 self-start sm:self-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8c4c51]"
            >
              <ImagePlus className="h-4 w-4 text-[#8c4c51]" aria-hidden="true" />
              <span>Adicionar Fotos às Peças</span>
            </button>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar galeria por categoria"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-[#ecd3d5] bg-[#f9eff0] p-1 self-start"
          >
            {LOOK_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8c4c51] ${
                    isActive
                      ? 'bg-[#e3b9bb] text-[#361f21] font-semibold'
                      : 'text-[#6b4c4f] hover:text-[#361f21]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Uniform Editorial Gallery Grid */}
        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => {
            const images = getProductImages(item);
            const currentIdx = Math.min(cardPhotoIndex[item.id] ?? 0, images.length - 1);
            const activeImage = images[currentIdx] ?? images[0];

            const itemWhatsAppUrl = buildWhatsAppUrl(
              `Olá! Tenho interesse na peça "${item.title}" (${item.price}) que vi na galeria da My Closet Brazil.`
            );

            return (
              <article
                key={item.id}
                className="group flex flex-col rounded-xl border border-[#ecd3d5] bg-white p-4 transition-transform duration-150 hover:-translate-y-0.5"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-[#f9eff0]">
                  <button
                    type="button"
                    onClick={() => setSelectedLookId(item.id)}
                    aria-label={`Ampliar galeria de fotos de ${item.title}`}
                    className="block h-full w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8c4c51]"
                  >
                    <ResilientImage
                      src={activeImage}
                      alt={item.alt}
                      fallbackTitle={item.title}
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </button>

                  {images.length > 1 && (
                    <>
                      <button
                        type="button"
                        aria-label={`Foto anterior de ${item.title}`}
                        onClick={() =>
                          setCardPhotoIndex((prev) => ({
                            ...prev,
                            [item.id]: (currentIdx - 1 + images.length) % images.length,
                          }))
                        }
                        className="absolute top-1/2 left-2.5 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#ecd3d5] bg-white/95 text-[#361f21] hover:bg-[#e3b9bb] transition-colors duration-150"
                      >
                        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        aria-label={`Próxima foto de ${item.title}`}
                        onClick={() =>
                          setCardPhotoIndex((prev) => ({
                            ...prev,
                            [item.id]: (currentIdx + 1) % images.length,
                          }))
                        }
                        className="absolute top-1/2 right-2.5 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#ecd3d5] bg-white/95 text-[#361f21] hover:bg-[#e3b9bb] transition-colors duration-150"
                      >
                        <ChevronRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </>
                  )}

                  <button
                    type="button"
                    onClick={() => setSelectedLookId(item.id)}
                    aria-label={`Ver galeria e detalhes de ${item.title}`}
                    className="absolute right-3 bottom-3 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#ecd3d5] bg-white/95 text-[#361f21] hover:bg-[#e3b9bb] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8c4c51]"
                  >
                    <Expand className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="mt-4 flex flex-1 flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#6b4c4f]">
                      <span>{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.fabric}</span>
                      {images.length > 1 && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{images.length} fotos</span>
                        </>
                      )}
                    </div>

                    <h3 className="mt-1.5 font-display text-xl font-semibold leading-snug text-[#361f21]">
                      {item.title}
                    </h3>
                  </div>

                  <div className="mt-4 border-t border-[#ecd3d5] pt-4">
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="text-sm font-semibold text-[#361f21] tabular-nums">
                        {item.price}
                      </span>
                      <span className="text-xs text-[#6b4c4f]">
                        Tam. {item.sizes.join(' · ')}
                      </span>
                    </div>

                    <div className="mt-3 flex items-center gap-2">
                      <a
                        href={itemWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#8c4c51] px-4 py-2 text-xs font-semibold text-white hover:bg-[#763d42] transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8c4c51]"
                      >
                        <MessageCircle className="h-3.5 w-3.5 text-[#f9eff0]" aria-hidden="true" />
                        <span>Consultar no WhatsApp</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => setSelectedLookId(item.id)}
                        className="inline-flex min-h-[42px] items-center justify-center rounded-lg border border-[#ecd3d5] bg-[#f9eff0] px-3.5 py-2 text-xs font-medium text-[#361f21] hover:bg-[#e3b9bb] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8c4c51]"
                      >
                        Galeria
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}

          {/* 9th Grid Card (Visible on "Todas"): Brand Pink Concierge Card featuring White-and-Pink Logo */}
          {activeCategory === 'Todas' && (
            <article className="flex flex-col justify-between rounded-xl border border-[#d9a7aa] bg-[#e3b9bb] p-6 sm:p-8">
              <div>
                <div className="mb-5 flex items-center justify-between gap-4">
                  <BrandMark className="h-16 w-16 rounded-xl border border-[#ecd3d5] p-1" />
                  <div className="text-right text-xs font-medium text-[#4b2d30]">
                    <p>Atendimento Exclusivo</p>
                    <p>Catálogo Completo</p>
                  </div>
                </div>

                <h3 className="font-display text-3xl font-semibold leading-tight text-[#361f21] [text-wrap:balance]">
                  Procura um modelo ou numeração específica?
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-[#4b2d30]">
                  Nosso acervo completo na loja física recebe reposições semanais em todas as
                  categorias. Envie sua preferência pelo WhatsApp para receber fotos e vídeos em
                  tempo real.
                </p>
              </div>

              <div className="mt-8 border-t border-[#cfa1a4] pt-6">
                <dl className="space-y-2 text-xs text-[#361f21]">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#4b2d30]">Consultoria</dt>
                    <dd className="font-semibold">Gratuita via WhatsApp</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#4b2d30]">Reserva</dt>
                    <dd className="font-semibold">Prova presencial ou envio</dd>
                  </div>
                </dl>

                <a
                  href={conciergeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-xs font-semibold text-[#361f21] hover:bg-[#f9eff0] transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#361f21]"
                >
                  <MessageCircle className="h-4 w-4 text-[#8c4c51]" aria-hidden="true" />
                  <span>Solicitar Catálogo Completo</span>
                </a>
              </div>
            </article>
          )}
        </div>
      </div>

      {/* Product Photo Gallery & Detail Lightbox Modal */}
      {selectedLook && (() => {
        const images = getProductImages(selectedLook);
        const safeIdx = Math.min(modalPhotoIndex, images.length - 1);
        const activePhoto = images[safeIdx] ?? images[0];

        return (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-look-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#361f21]/55 p-4 backdrop-blur-xs"
            onClick={() => setSelectedLookId(null)}
          >
            <div
              className="relative grid max-h-[92vh] w-full max-w-4xl grid-cols-1 overflow-y-auto rounded-xl border border-[#ecd3d5] bg-white md:grid-cols-12 md:overflow-hidden"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedLookId(null)}
                aria-label="Fechar janela de detalhes"
                className="absolute top-3 right-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#ecd3d5] bg-white/95 text-[#361f21] hover:bg-[#f9eff0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8c4c51]"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Left Side: Main Photo + Product Gallery Thumbnails */}
              <div className="flex flex-col bg-[#f9eff0] p-4 md:col-span-6">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-white">
                  <ResilientImage
                    src={activePhoto}
                    alt={selectedLook.alt}
                    fallbackTitle={selectedLook.title}
                    className="h-full w-full object-cover object-top"
                  />

                  {images.length > 1 && (
                    <>
                      <button
                        type="button"
                        aria-label="Foto anterior"
                        onClick={() =>
                          setModalPhotoIndex((safeIdx - 1 + images.length) % images.length)
                        }
                        className="absolute top-1/2 left-3 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#ecd3d5] bg-white/95 text-[#361f21] hover:bg-[#e3b9bb]"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        aria-label="Próxima foto"
                        onClick={() => setModalPhotoIndex((safeIdx + 1) % images.length)}
                        className="absolute top-1/2 right-3 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#ecd3d5] bg-white/95 text-[#361f21] hover:bg-[#e3b9bb]"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </>
                  )}
                </div>

                {/* Thumbnails Strip + Add Photo Action */}
                <div className="mt-3 flex items-center gap-2 overflow-x-auto pb-1">
                  {images.map((imgSrc, idx) => (
                    <button
                      key={`${selectedLook.id}-thumb-${idx}`}
                      type="button"
                      onClick={() => setModalPhotoIndex(idx)}
                      aria-label={`Visualizar foto ${idx + 1} de ${selectedLook.title}`}
                      className={`relative h-16 w-12 shrink-0 overflow-hidden rounded-md border-2 transition-colors ${
                        safeIdx === idx ? 'border-[#8c4c51]' : 'border-transparent opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={imgSrc}
                        alt=""
                        className="h-full w-full object-cover object-top"
                      />
                    </button>
                  ))}

                  <input
                    ref={modalFileInputRef}
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleFileChange(selectedLook.id)}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => modalFileInputRef.current?.click()}
                    className="inline-flex h-16 shrink-0 flex-col items-center justify-center gap-1 rounded-md border border-dashed border-[#8c4c51]/50 bg-white px-3 text-[11px] font-medium text-[#8c4c51] hover:bg-[#e3b9bb]/30"
                  >
                    <ImagePlus className="h-4 w-4" aria-hidden="true" />
                    <span>+ Foto</span>
                  </button>
                </div>
              </div>

              {/* Right Side: Details, Sizing & WhatsApp Conversion */}
              <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-6">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#6b4c4f]">
                    <span>{selectedLook.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedLook.fabric}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      Foto {safeIdx + 1} de {images.length}
                    </span>
                  </div>

                  <h3
                    id="modal-look-title"
                    className="mt-2 font-display text-2xl font-semibold text-[#361f21] sm:text-3xl"
                  >
                    {selectedLook.title}
                  </h3>

                  <p className="mt-3 text-lg font-semibold text-[#361f21] tabular-nums">
                    {selectedLook.price}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-[#6b4c4f]">
                    {selectedLook.description}
                  </p>

                  <div className="mt-6">
                    <p className="text-xs font-semibold text-[#361f21]">
                      Selecione o tamanho para consulta:
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {selectedLook.sizes.map((size) => {
                        const active = selectedSize === size;
                        return (
                          <button
                            key={size}
                            type="button"
                            onClick={() => setSelectedSize(size)}
                            className={`min-h-[40px] min-w-[44px] rounded-lg border px-3 text-xs font-semibold transition-colors duration-150 ${
                              active
                                ? 'border-[#8c4c51] bg-[#e3b9bb] text-[#361f21]'
                                : 'border-[#ecd3d5] bg-[#f9eff0] text-[#6b4c4f] hover:border-[#8c4c51]/40 hover:text-[#361f21]'
                            }`}
                          >
                            {size}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="mt-8 border-t border-[#ecd3d5] pt-5">
                  <a
                    href={buildWhatsAppUrl(
                      `Olá! Gostaria de reservar/consultar a peça "${selectedLook.title}" no tamanho ${selectedSize} (${selectedLook.price}).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#8c4c51] px-5 py-3 text-sm font-semibold text-white hover:bg-[#763d42] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8c4c51]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#f9eff0]" aria-hidden="true" />
                    <span>Reservar Tam. {selectedSize} no WhatsApp</span>
                  </a>
                  <p className="mt-2.5 text-center text-xs text-[#6b4c4f]">
                    Atendimento direto sem compromisso · Retirada ou envio
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Dedicated Existing Products Gallery Photo Manager Modal */}
      {isManagerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="manager-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#361f21]/55 p-4 backdrop-blur-xs"
          onClick={() => setIsManagerOpen(false)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-[#ecd3d5] bg-white p-6 sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsManagerOpen(false)}
              aria-label="Fechar gerenciador de fotos"
              className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#ecd3d5] bg-white text-[#361f21] hover:bg-[#f9eff0]"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="text-xs font-medium text-[#6b4c4f]">Acervo da Loja</p>
            <h3
              id="manager-modal-title"
              className="mt-1 font-display text-2xl font-semibold text-[#361f21]"
            >
              Adicionar Fotos às Galerias dos Produtos
            </h3>
            <p className="mt-2 text-sm text-[#6b4c4f]">
              Escolha uma peça existente abaixo e adicione novas fotos do seu dispositivo para
              exibir na galeria do produto.
            </p>

            <div className="mt-6 space-y-5">
              <div>
                <label
                  htmlFor="manager-product-select"
                  className="block text-xs font-semibold text-[#361f21]"
                >
                  Produto selecionado
                </label>
                <select
                  id="manager-product-select"
                  value={managerProduct.id}
                  onChange={(e) => {
                    setManagerProductId(e.target.value);
                    setUploadStatus('');
                  }}
                  className="mt-1.5 w-full rounded-lg border border-[#ecd3d5] bg-[#f9eff0]/60 px-3.5 py-2.5 text-sm text-[#361f21] focus:border-[#8c4c51] focus:bg-white focus:outline-none"
                >
                  {LOOKBOOK_ITEMS.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.category} — {item.title} ({getProductImages(item).length} fotos)
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <input
                  ref={managerFileInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleFileChange(managerProduct.id)}
                  className="hidden"
                />

                <button
                  type="button"
                  onClick={() => managerFileInputRef.current?.click()}
                  className="flex min-h-[104px] w-full flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-[#e3b9bb] bg-[#f9eff0]/60 p-5 text-center hover:bg-[#f9eff0] transition-colors"
                >
                  <ImagePlus className="h-6 w-6 text-[#8c4c51]" aria-hidden="true" />
                  <span className="text-sm font-semibold text-[#361f21]">
                    Clique para enviar fotos para “{managerProduct.title}”
                  </span>
                  <span className="text-xs text-[#6b4c4f]">
                    Selecione uma ou várias imagens (JPG, PNG, WebP)
                  </span>
                </button>

                {uploadStatus && (
                  <p role="status" className="mt-2 text-xs font-medium text-[#8c4c51]">
                    {uploadStatus}
                  </p>
                )}
              </div>

              <div>
                <p className="text-xs font-semibold text-[#361f21]">
                  Fotos atuais desta peça ({getProductImages(managerProduct).length})
                </p>

                <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {getProductImages(managerProduct).map((imgSrc, idx) => (
                    <div
                      key={`${managerProduct.id}-mgr-${idx}`}
                      className="flex flex-col overflow-hidden rounded-lg border border-[#ecd3d5] bg-[#f9eff0]"
                    >
                      <div className="aspect-[3/4] w-full overflow-hidden bg-white">
                        <img
                          src={imgSrc}
                          alt={`${managerProduct.title} foto ${idx + 1}`}
                          className="h-full w-full object-cover object-top"
                        />
                      </div>

                      <div className="flex items-center justify-between gap-1 p-2">
                        {idx === 0 ? (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#8c4c51]">
                            <Star className="h-3 w-3 fill-[#e3b9bb]" aria-hidden="true" />
                            <span>Capa</span>
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleSetCoverPhoto(managerProduct.id, idx)}
                            className="text-[11px] font-medium text-[#361f21] hover:text-[#8c4c51] underline"
                          >
                            Definir capa
                          </button>
                        )}

                        {getProductImages(managerProduct).length > 1 && (
                          <button
                            type="button"
                            aria-label={`Remover foto ${idx + 1}`}
                            onClick={() => handleRemovePhoto(managerProduct.id, idx)}
                            className="inline-flex h-7 w-7 items-center justify-center rounded text-[#6b4c4f] hover:bg-white hover:text-[#8c4c51]"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
