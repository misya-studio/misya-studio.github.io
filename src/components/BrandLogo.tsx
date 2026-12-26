interface BrandLogoProps {
  /** Compact inline layout for headers/sidebars, or stacked emblem for login/splash screens. */
  variant?: 'inline' | 'stacked';
  /** Controls icon & text sizing. */
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
  className?: string;
}

export function BrandLogo({
  variant = 'inline',
  size = 'md',
  showTagline = false,
  className = '',
}: BrandLogoProps) {
  if (variant === 'stacked') {
    const imgSize =
      size === 'lg' ? 'w-20 h-20' : size === 'sm' ? 'w-12 h-12' : 'w-16 h-16';
    const textSize =
      size === 'lg' ? 'text-3xl' : size === 'sm' ? 'text-xl' : 'text-2xl';
    return (
      <div className={`flex flex-col items-center text-center gap-2 ${className}`}>
        <img
          src="/rintik-logo-mark.png"
          alt="Logo Rintik Lab"
          className={`${imgSize} object-contain select-none`}
        />
        <div className="leading-tight">
          <div className={`font-display font-bold tracking-tight text-[#0B2B4C] ${textSize}`}>
            Rintik Lab
          </div>
          {showTagline && (
            <div className="text-xs font-semibold text-slate-500 mt-0.5">
              Teman Belajar Anak
            </div>
          )}
        </div>
      </div>
    );
  }

  const imgSize =
    size === 'lg' ? 'w-10 h-10' : size === 'sm' ? 'w-7 h-7' : 'w-8 h-8';
  const textSize =
    size === 'lg' ? 'text-2xl' : size === 'sm' ? 'text-lg' : 'text-xl';

  return (
    <span className={`inline-flex items-center gap-2 whitespace-nowrap shrink-0 ${className}`}>
      <img
        src="/rintik-logo-mark.png"
        alt=""
        aria-hidden="true"
        className={`${imgSize} object-contain shrink-0 select-none`}
      />
      <span className={`font-display font-bold tracking-tight text-[#0B2B4C] ${textSize}`}>
        Rintik Lab
      </span>
    </span>
  );
}
