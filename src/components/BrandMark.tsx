interface BrandMarkProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'dark' | 'light';
}

export function BrandMark({ size = 'md', variant = 'dark' }: BrandMarkProps) {
  const dimensions =
    size === 'sm'
      ? 'w-11 h-11 rounded-lg'
      : size === 'lg'
        ? 'w-16 h-16 rounded-xl'
        : 'w-12 h-12 sm:w-14 sm:h-14 rounded-xl';

  const bg =
    variant === 'light'
      ? 'bg-white border-[#D65808] text-[#141518]'
      : 'bg-[#141518] border-[#F47920]/80 text-white';

  return (
    <span
      className={`inline-flex flex-col items-center justify-center ${dimensions} ${bg} border-2 shadow-sm shrink-0 select-none relative overflow-hidden`}
      aria-hidden="true"
    >
      <span className="w-6 h-1 rounded-full bg-[#F47920] mb-0.5" />
      <span
        className={`font-display font-black leading-none tracking-tight text-[#F47920] ${
          size === 'sm' ? 'text-[9px]' : size === 'lg' ? 'text-sm' : 'text-[10px] sm:text-[11px]'
        }`}
      >
        VLM
      </span>
    </span>
  );
}
