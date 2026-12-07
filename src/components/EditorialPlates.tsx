import { useState } from 'react';
import { Package } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function ResilientImage({ src, alt, className = '' }: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-primary-container text-primary p-6 text-center ${className}`}
      >
        <Package className="w-8 h-8 text-secondary mb-2" aria-hidden="true" />
        <span className="font-headline text-body-sm text-primary max-w-[18ch]">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

interface EditorialPlateProps {
  variant: 'processed' | 'truffle' | 'bulk' | 'quality';
  className?: string;
}

export function EditorialPlate({ variant, className = 'w-full h-full' }: EditorialPlateProps) {
  if (variant === 'processed') {
    return (
      <div
        className={`relative overflow-hidden bg-[#153D32] flex items-center justify-center p-6 ${className}`}
        role="img"
        aria-label="Preserved Mediterranean olives, botanical jars, and antipasti illustration"
      >
        <svg viewBox="0 0 400 300" className="w-full h-full" fill="none" aria-hidden="true">
          <rect width="400" height="300" fill="#153D32" />
          <rect x="16" y="16" width="368" height="268" stroke="#C6A66B" strokeOpacity="0.35" strokeWidth="1" />
          <circle cx="200" cy="150" r="96" fill="#1B4B3E" stroke="#C6A66B" strokeOpacity="0.4" strokeWidth="1" />
          {/* Artisan preserve jar silhouette */}
          <rect x="148" y="88" width="104" height="132" rx="10" fill="#EDF2ED" stroke="#C6A66B" strokeWidth="1.75" />
          <rect x="158" y="72" width="84" height="16" rx="3" fill="#C6A66B" />
          <rect x="164" y="114" width="72" height="58" rx="2" fill="#FFFFFF" stroke="#153D32" strokeOpacity="0.2" strokeWidth="1" />
          <path d="M178 143C188 130 212 130 222 143" stroke="#153D32" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="188" cy="154" r="5" fill="#153D32" />
          <circle cx="202" cy="150" r="6" fill="#C6A66B" />
          <circle cx="214" cy="156" r="4.5" fill="#153D32" />
          {/* Olive sprig accents */}
          <path d="M84 210C106 184 128 164 148 158" stroke="#C6A66B" strokeWidth="1.5" strokeLinecap="round" />
          <ellipse cx="106" cy="176" rx="10" ry="5" transform="rotate(-32 106 176)" fill="#C6A66B" fillOpacity="0.85" />
          <ellipse cx="128" cy="160" rx="9" ry="4.5" transform="rotate(-18 128 160)" fill="#EDF2ED" fillOpacity="0.85" />
          <path d="M316 105C296 125 276 142 252 152" stroke="#C6A66B" strokeWidth="1.5" strokeLinecap="round" />
          <ellipse cx="294" cy="134" rx="10" ry="5" transform="rotate(28 294 134)" fill="#C6A66B" fillOpacity="0.85" />
          <ellipse cx="274" cy="148" rx="9" ry="4.5" transform="rotate(14 274 148)" fill="#EDF2ED" fillOpacity="0.85" />
          <line x1="80" y1="220" x2="320" y2="220" stroke="#C6A66B" strokeOpacity="0.5" strokeWidth="1" />
        </svg>
      </div>
    );
  }

  if (variant === 'truffle') {
    return (
      <div
        className={`relative overflow-hidden bg-[#252A27] flex items-center justify-center p-6 ${className}`}
        role="img"
        aria-label="Black truffle condiments and gourmet preserve illustration"
      >
        <svg viewBox="0 0 400 300" className="w-full h-full" fill="none" aria-hidden="true">
          <rect width="400" height="300" fill="#252A27" />
          <rect x="16" y="16" width="368" height="268" stroke="#C6A66B" strokeOpacity="0.4" strokeWidth="1" />
          <circle cx="200" cy="150" r="90" stroke="#C6A66B" strokeOpacity="0.25" strokeDasharray="4 4" strokeWidth="1.25" />
          {/* Gourmet apothecary vessel */}
          <path d="M162 112C162 102 170 96 180 96H220C230 96 238 102 238 112V206C238 214 231 220 223 220H177C169 220 162 214 162 206V112Z" fill="#153D32" stroke="#C6A66B" strokeWidth="1.75" />
          <rect x="174" y="76" width="52" height="20" rx="2" fill="#C6A66B" />
          <rect x="174" y="128" width="52" height="58" fill="#F8F6EF" />
          <circle cx="200" cy="157" r="14" fill="#252A27" stroke="#C6A66B" strokeWidth="1.25" />
          <path d="M192 157C195 151 205 151 208 157C205 163 195 163 192 157Z" stroke="#C6A66B" strokeWidth="1.25" />
          {/* Botanical culinary accents */}
          <circle cx="118" cy="196" r="18" fill="#153D32" stroke="#C6A66B" strokeWidth="1.25" />
          <circle cx="118" cy="196" r="8" stroke="#C6A66B" strokeOpacity="0.6" strokeWidth="1" />
          <circle cx="282" cy="196" r="14" fill="#153D32" stroke="#C6A66B" strokeWidth="1.25" />
          <line x1="76" y1="220" x2="324" y2="220" stroke="#C6A66B" strokeOpacity="0.5" strokeWidth="1" />
        </svg>
      </div>
    );
  }

  if (variant === 'bulk') {
    return (
      <div
        className={`relative overflow-hidden bg-[#EDF2ED] flex items-center justify-center p-6 ${className}`}
        role="img"
        aria-label="Commercial bulk grains, raw cacao, and tree nuts illustration"
      >
        <svg viewBox="0 0 400 300" className="w-full h-full" fill="none" aria-hidden="true">
          <rect width="400" height="300" fill="#EDF2ED" />
          <rect x="16" y="16" width="368" height="268" stroke="#153D32" strokeOpacity="0.2" strokeWidth="1" />
          <circle cx="200" cy="150" r="94" fill="#FFFFFF" stroke="#DFE4DF" strokeWidth="1" />
          {/* Commercial sack & grain stalks */}
          <path d="M138 118C138 104 156 96 200 96C244 96 262 104 262 118L272 210C272 218 264 224 254 224H146C136 224 128 218 128 210L138 118Z" fill="#F8F6EF" stroke="#153D32" strokeWidth="1.75" />
          <path d="M150 96C166 106 234 106 250 96" stroke="#C6A66B" strokeWidth="2" />
          <path d="M200 124V196" stroke="#153D32" strokeOpacity="0.55" strokeWidth="1.5" strokeLinecap="round" />
          <ellipse cx="188" cy="142" rx="9" ry="5" transform="rotate(-30 188 142)" fill="#C6A66B" />
          <ellipse cx="212" cy="142" rx="9" ry="5" transform="rotate(30 212 142)" fill="#C6A66B" />
          <ellipse cx="186" cy="162" rx="9" ry="5" transform="rotate(-30 186 162)" fill="#153D32" />
          <ellipse cx="214" cy="162" rx="9" ry="5" transform="rotate(30 214 162)" fill="#153D32" />
          <ellipse cx="188" cy="182" rx="9" ry="5" transform="rotate(-30 188 182)" fill="#C6A66B" />
          <ellipse cx="212" cy="182" rx="9" ry="5" transform="rotate(30 212 182)" fill="#C6A66B" />
          {/* Cacao pod & nuts */}
          <ellipse cx="102" cy="196" rx="20" ry="12" transform="rotate(-20 102 196)" fill="#153D32" stroke="#C6A66B" strokeWidth="1.25" />
          <circle cx="300" cy="198" r="14" fill="#C6A66B" fillOpacity="0.35" stroke="#153D32" strokeWidth="1.25" />
          <line x1="72" y1="224" x2="328" y2="224" stroke="#153D32" strokeOpacity="0.3" strokeWidth="1" />
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-[#153D32] flex items-center justify-center p-6 ${className}`}
      role="img"
      aria-label="Product quality assurance, batch sampling, and traceability studio"
    >
      <svg viewBox="0 0 480 360" className="w-full h-full" fill="none" aria-hidden="true">
        <rect width="480" height="360" fill="#153D32" />
        <rect x="20" y="20" width="440" height="320" stroke="#C6A66B" strokeOpacity="0.35" strokeWidth="1" />
        {/* Grid lines */}
        <line x1="20" y1="180" x2="460" y2="180" stroke="#FFFFFF" strokeOpacity="0.08" strokeWidth="1" />
        <line x1="240" y1="20" x2="240" y2="340" stroke="#FFFFFF" strokeOpacity="0.08" strokeWidth="1" />
        {/* Concentric calibration rings */}
        <circle cx="240" cy="180" r="112" stroke="#C6A66B" strokeOpacity="0.3" strokeDasharray="6 4" strokeWidth="1.25" />
        <circle cx="240" cy="180" r="76" fill="#1B4B3E" stroke="#C6A66B" strokeWidth="1.5" />
        {/* Specimen vessels & sampling trays */}
        <rect x="112" y="132" width="56" height="96" rx="4" fill="#F8F6EF" stroke="#C6A66B" strokeWidth="1.5" />
        <rect x="122" y="118" width="36" height="14" rx="2" fill="#C6A66B" />
        <circle cx="140" cy="180" r="14" fill="#153D32" />
        <path d="M214 180L232 198L268 158" stroke="#C6A66B" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="312" y="132" width="56" height="96" rx="4" fill="#F8F6EF" stroke="#C6A66B" strokeWidth="1.5" />
        <rect x="322" y="118" width="36" height="14" rx="2" fill="#C6A66B" />
        <line x1="326" y1="164" x2="354" y2="164" stroke="#153D32" strokeWidth="2" />
        <line x1="326" y1="180" x2="354" y2="180" stroke="#153D32" strokeOpacity="0.6" strokeWidth="2" />
        <line x1="326" y1="196" x2="346" y2="196" stroke="#153D32" strokeOpacity="0.6" strokeWidth="2" />
        {/* Traceability arc */}
        <path d="M140 118C140 76 340 76 340 118" stroke="#C6A66B" strokeOpacity="0.65" strokeWidth="1.5" strokeDasharray="4 4" />
      </svg>
    </div>
  );
}
