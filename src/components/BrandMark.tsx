interface BrandMarkProps {
  className?: string;
  decorative?: boolean;
}

export function BrandMark({ className = 'h-10 w-10', decorative = true }: BrandMarkProps) {
  return (
    <div
      className={`overflow-hidden bg-white ${className}`}
      aria-hidden={decorative ? true : undefined}
    >
      <img
        src="/assets/logo_branca_rosa.png"
        alt={decorative ? '' : 'Logomarca My Closet Brazil'}
        className="h-full w-full object-contain"
      />
    </div>
  );
}
