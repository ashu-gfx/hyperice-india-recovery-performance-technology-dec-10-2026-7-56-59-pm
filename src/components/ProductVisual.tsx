import React, { useState } from 'react';
import { ASSETS } from '../data/catalog';
import { Product } from '../types/store';

interface ProductVisualProps {
  visualType: Product['visualType'];
  alt: string;
  className?: string;
  variantIndex?: number;
}

export const HypericeMark: React.FC<{ className?: string }> = ({ className = 'w-7 h-5' }) => (
  <svg viewBox="0 0 42 26" fill="currentColor" className={className} aria-hidden="true">
    <path d="M9.8 2L3.2 24h5.6l3.2-10.8h10.2L19 24h5.6L31.2 2h-5.6l-2.3 7.6H13.1L15.4 2H9.8z" />
    <path d="M33.4 2L29.6 14.4h4.8L38.2 2h-4.8z" opacity="0.88" />
  </svg>
);

export const ProductVisual: React.FC<ProductVisualProps> = ({
  visualType,
  alt,
  className = '',
  variantIndex = 0,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  // Studio photos for core hardware families
  const photoMap: Partial<Record<Product['visualType'], { src: string; filter?: string; scale?: string }>> = {
    'hypervolt-pro': { src: ASSETS.hypervoltPro },
    'hypervolt-3-pro': { src: ASSETS.hypervoltPro, filter: 'contrast(1.08) brightness(0.95)', scale: 'scale-105' },
    'hypervolt-black': { src: ASSETS.hypervoltPro, filter: 'saturate(0.85) contrast(1.05)', scale: 'scale-95' },
    'hypervolt-grey': { src: ASSETS.hypervoltPro, filter: 'grayscale(0.65) brightness(1.08)', scale: 'scale-95' },
    'hypervolt-go': { src: ASSETS.hypervoltPro, filter: 'contrast(1.04)', scale: 'scale-90' },
    'normatec-boots': { src: ASSETS.normatecBoots },
    'normatec-premier': { src: ASSETS.normatecBoots, filter: 'contrast(1.08) brightness(0.94)', scale: 'scale-105' },
    'venom-back': { src: ASSETS.venomWrap },
    'vyper-2': { src: ASSETS.vyperSphere, scale: 'scale-105' },
    'vyper-3': { src: ASSETS.vyperSphere, filter: 'contrast(1.06)', scale: 'scale-100' },
    'hypersphere-go': { src: ASSETS.vyperSphere, scale: 'scale-110 object-[82%_62%]' },
  };

  const photo = photoMap[visualType];

  if (photo && !imgFailed) {
    const angleAdjust =
      variantIndex === 1
        ? '-scale-x-100'
        : variantIndex === 2
        ? 'scale-110'
        : variantIndex === 3
        ? 'brightness-95 contrast-105'
        : '';

    return (
      <div className={`relative w-full h-full flex items-center justify-center bg-[#f4f4f4] overflow-hidden ${className}`}>
        <img
          src={photo.src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={`w-full h-full object-contain transition-transform duration-300 ${photo.scale ?? ''} ${angleAdjust}`}
          style={photo.filter ? { filter: photo.filter } : undefined}
        />
      </div>
    );
  }

  // Precision studio SVG hardware renders for attachments, wraps & accessories
  return (
    <div className={`relative w-full h-full flex items-center justify-center bg-[#f4f4f4] p-5 overflow-hidden ${className}`}>
      <StudioVectorHardware visualType={visualType} alt={alt} />
    </div>
  );
};

const StudioVectorHardware: React.FC<{ visualType: Product['visualType']; alt: string }> = ({
  visualType,
  alt,
}) => {
  switch (visualType) {
    case 'venom-leg':
      return (
        <svg viewBox="0 0 240 240" className="w-4/5 h-4/5 drop-shadow-md" role="img" aria-label={alt}>
          <defs>
            <linearGradient id="neoprene" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2c2d30" />
              <stop offset="55%" stopColor="#17181a" />
              <stop offset="100%" stopColor="#0f0f10" />
            </linearGradient>
          </defs>
          <path d="M84 32c24-6 48-6 72 0l10 172c-28 8-64 8-92 0L84 32z" fill="url(#neoprene)" />
          <path d="M76 58c30-8 60-8 88 0v22c-28-6-58-6-88 0V58z" fill="#1e1f22" stroke="#34363a" strokeWidth="1.5" />
          <path d="M74 114c32-8 62-8 92 0v22c-30-6-60-6-92 0v-22z" fill="#1e1f22" stroke="#34363a" strokeWidth="1.5" />
          <path d="M73 166c32-8 62-8 94 0v22c-32-6-62-6-94 0v-22z" fill="#1e1f22" stroke="#34363a" strokeWidth="1.5" />
          <rect x="108" y="86" width="24" height="22" rx="4" fill="#111" stroke="#3a3c40" />
          <path d="M115 95l3-4 2 4 3-4-2 8h-5z" fill="#e11d48" />
          <rect x="148" y="42" width="16" height="32" rx="3" fill="#0d0d0e" stroke="#444" />
          <circle cx="156" cy="54" r="3" fill="#ef4444" />
        </svg>
      );

    case 'venom-shoulder':
    case 'venom-shoulder-left': {
      const flip = visualType === 'venom-shoulder-left' ? 'scale(-1,1) translate(-240,0)' : '';
      return (
        <svg viewBox="0 0 240 240" className="w-4/5 h-4/5 drop-shadow-md" role="img" aria-label={alt}>
          <g transform={flip}>
            <path
              d="M42 136c16-36 52-62 94-66 28-3 56 12 68 38l-28 24c-12-10-30-14-48-8-22 8-42 26-54 44l-32-32z"
              fill="#191a1c"
              stroke="#2e3034"
              strokeWidth="2"
            />
            <path d="M62 152c36 10 88 8 128-6l8 18c-44 16-98 18-142 4l6-16z" fill="#121315" />
            <rect x="146" y="92" width="28" height="38" rx="5" fill="#0d0e10" stroke="#3b3d42" />
            <circle cx="160" cy="111" r="6" fill="#e11d48" opacity="0.85" />
            <path d="M72 110l6-7 2 5 5-6-3 12-10-4z" fill="#ef4444" />
          </g>
        </svg>
      );
    }

    case 'venom-go':
      return (
        <svg viewBox="0 0 240 240" className="w-4/5 h-4/5 drop-shadow-md" role="img" aria-label={alt}>
          <rect x="52" y="68" width="136" height="104" rx="22" fill="#1b1c1f" stroke="#2f3136" strokeWidth="2" />
          <rect x="64" y="80" width="112" height="80" rx="16" fill="#232529" />
          <rect x="92" y="92" width="56" height="56" rx="12" fill="#111214" stroke="#3c3f45" strokeWidth="1.5" />
          <circle cx="120" cy="120" r="14" fill="#191a1d" stroke="#ef4444" strokeWidth="2" />
          <circle cx="120" cy="120" r="4" fill="#ef4444" />
        </svg>
      );

    case 'normatec-arm':
      return (
        <svg viewBox="0 0 240 240" className="w-4/5 h-4/5 drop-shadow-md" role="img" aria-label={alt}>
          <path d="M38 148L142 54c14-12 36-6 46 8l14 22c6 12-2 26-14 34L86 186c-18 10-42 2-48-16v-22z" fill="#18191c" stroke="#2d2f34" strokeWidth="2" />
          <path d="M68 120l38 42M94 96l38 42M120 72l38 42M146 54l32 34" stroke="#2f3238" strokeWidth="2" />
          <text x="108" y="132" transform="rotate(-40 108 132)" fill="#71717a" fontSize="11" fontWeight="700" letterSpacing="2">
            NORMATEC
          </text>
          <path d="M52 174c-10 14-6 28 8 34" stroke="#111" strokeWidth="6" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'normatec-hip':
      return (
        <svg viewBox="0 0 240 240" className="w-4/5 h-4/5 drop-shadow-md" role="img" aria-label={alt}>
          <path d="M60 44h120l14 144h-54l-20-54-20 54H46L60 44z" fill="#18191c" stroke="#2d2f34" strokeWidth="2" />
          <rect x="64" y="56" width="112" height="20" rx="3" fill="#23252a" />
          <rect x="108" y="54" width="24" height="24" rx="3" fill="#0f1012" stroke="#444" />
          <path d="M58 104h124M54 142h48M138 142h48" stroke="#2c2e33" strokeWidth="2" />
          <text x="148" y="128" fill="#71717a" fontSize="8" fontWeight="700" letterSpacing="1">
            NORMATEC
          </text>
        </svg>
      );

    case 'normatec-go':
      return (
        <svg viewBox="0 0 240 240" className="w-4/5 h-4/5 drop-shadow-md" role="img" aria-label={alt}>
          <g transform="translate(-26,0) rotate(-6 120 120)">
            <rect x="76" y="42" width="66" height="156" rx="12" fill="#18191c" stroke="#2f3237" strokeWidth="2" />
            <rect x="86" y="88" width="46" height="36" rx="6" fill="#0e0f11" stroke="#3f434a" />
            <circle cx="109" cy="106" r="5" fill="#38bdf8" />
          </g>
          <g transform="translate(30,6) rotate(5 120 120)">
            <rect x="96" y="42" width="66" height="156" rx="12" fill="#1c1d21" stroke="#2f3237" strokeWidth="2" />
            <rect x="106" y="88" width="46" height="36" rx="6" fill="#0e0f11" stroke="#3f434a" />
            <circle cx="129" cy="106" r="5" fill="#38bdf8" />
          </g>
        </svg>
      );

    case 'battery':
      return (
        <svg viewBox="0 0 240 240" className="w-3/4 h-3/4 drop-shadow-md" role="img" aria-label={alt}>
          <rect x="92" y="34" width="56" height="170" rx="10" fill="#1b1c1f" stroke="#2f3136" strokeWidth="2" />
          <rect x="98" y="30" width="44" height="16" rx="3" fill="#2c2e33" />
          <rect x="92" y="182" width="56" height="6" fill="#22c55e" />
          <rect x="100" y="72" width="40" height="86" rx="6" fill="#141518" />
        </svg>
      );

    case 'backpack':
      return (
        <svg viewBox="0 0 240 240" className="w-4/5 h-4/5 drop-shadow-md" role="img" aria-label={alt}>
          <path d="M96 36c0-10 48-10 48 0" stroke="#1f2024" strokeWidth="8" fill="none" strokeLinecap="round" />
          <rect x="64" y="44" width="112" height="158" rx="26" fill="#1a1b1f" stroke="#2f3137" strokeWidth="2" />
          <rect x="78" y="78" width="84" height="104" rx="14" fill="#23252a" stroke="#34373e" />
          <path d="M108 118l7-14h8l-7 14h-8zm12 0l7-14h8l-7 14h-8z" fill="#e5e7eb" />
          <path d="M64 114h112" stroke="#111214" strokeWidth="3" />
        </svg>
      );

    case 'charger':
      return (
        <svg viewBox="0 0 240 240" className="w-4/5 h-4/5 drop-shadow-md" role="img" aria-label={alt}>
          <rect x="54" y="64" width="74" height="48" rx="8" fill="#191a1d" stroke="#34363c" strokeWidth="2" />
          <path d="M128 88c32 0 42 28 16 44-24 14-14 44 26 44" stroke="#1c1d20" strokeWidth="5" fill="none" strokeLinecap="round" />
          <rect x="150" y="64" width="38" height="36" rx="5" fill="#232529" />
          <circle cx="164" cy="82" r="3" fill="#d4d4d8" />
          <circle cx="176" cy="82" r="3" fill="#d4d4d8" />
          <rect x="150" y="114" width="38" height="36" rx="5" fill="#232529" />
          <rect x="163" y="126" width="12" height="12" rx="2" fill="#d4d4d8" />
        </svg>
      );

    case 'heads':
      return (
        <svg viewBox="0 0 240 240" className="w-4/5 h-4/5 drop-shadow-md" role="img" aria-label={alt}>
          {/* Fork */}
          <path d="M52 54v28h12V64h14v18h12V54H52zm12 28h14v24H64V82z" fill="#1b1c1f" />
          {/* Ball */}
          <circle cx="132" cy="74" r="24" fill="#1e2024" />
          <rect x="125" y="94" width="14" height="16" rx="3" fill="#141518" />
          {/* Cushion */}
          <ellipse cx="186" cy="70" rx="22" ry="14" fill="#25272b" />
          <rect x="179" y="82" width="14" height="20" rx="3" fill="#141518" />
          {/* Flat */}
          <rect x="66" y="138" width="44" height="14" rx="4" fill="#1c1d21" />
          <rect x="81" y="152" width="14" height="26" rx="3" fill="#141518" />
          {/* Bullet */}
          <path d="M150 132c0-10 20-10 20 0v46h-20v-46z" fill="#1c1d21" />
        </svg>
      );

    case 'refill-pack':
      return (
        <svg viewBox="0 0 240 240" className="w-4/5 h-4/5 drop-shadow-md" role="img" aria-label={alt}>
          <rect x="44" y="66" width="152" height="108" rx="14" fill="#1e2024" stroke="#383a40" strokeWidth="2" />
          <rect x="56" y="78" width="128" height="84" rx="10" fill="#292b30" />
          <circle cx="104" cy="120" r="6" fill="#d4d4d8" />
          <circle cx="120" cy="120" r="6" fill="#d4d4d8" />
          <circle cx="136" cy="120" r="6" fill="#d4d4d8" />
        </svg>
      );

    case 'case':
    default:
      return (
        <svg viewBox="0 0 240 240" className="w-4/5 h-4/5 drop-shadow-md" role="img" aria-label={alt}>
          <rect x="42" y="62" width="156" height="116" rx="20" fill="#1a1b1f" stroke="#2f3137" strokeWidth="2" />
          <rect x="54" y="74" width="132" height="92" rx="14" fill="#23252a" />
          <path d="M104 62v-8c0-6 32-6 32 0v8" stroke="#111214" strokeWidth="6" fill="none" />
          <path d="M110 128l6-14h7l-6 14h-7zm11 0l6-14h7l-6 14h-7z" fill="#e5e7eb" />
        </svg>
      );
  }
};
