import React from 'react';

export function PairadoxWordmark({ className = 'h-8 w-auto' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 232 48"
      className={className}
      role="img"
      aria-label="PAIRADOX"
      fill="none"
    >
      {/* Offset neo-brutalist ink drop */}
      <text
        x="118"
        y="36"
        textAnchor="middle"
        fontFamily="'Bagel Fat One', sans-serif"
        fontSize="34"
        letterSpacing="1.2"
        fill="#1D1A2B"
      >
        PAIRADOX
      </text>
      {/* Cream/pink/teal sticker letters with bold ink stroke */}
      <text
        x="115"
        y="33"
        textAnchor="middle"
        fontFamily="'Bagel Fat One', sans-serif"
        fontSize="34"
        letterSpacing="1.2"
        fill="#F47CAB"
        stroke="#1D1A2B"
        strokeWidth="3.2"
        paintOrder="stroke fill"
      >
        PAIRADOX
      </text>
      {/* Tiny sparkle accent above the I/R */}
      <path
        d="M214 8l2 4.5 4.5 2-4.5 2-2 4.5-2-4.5-4.5-2 4.5-2z"
        fill="#FCCB63"
        stroke="#1D1A2B"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PairadoxSwirlSvg({
  className = 'w-16 h-16',
  variant = 'doxy',
}: {
  className?: string;
  variant?: 'doxy' | 'p-ink';
}) {
  if (variant === 'p-ink') {
    return (
      <svg viewBox="0 0 120 120" className={className} aria-hidden="true" fill="none">
        {/* Soft sticker backdrop */}
        <circle cx="60" cy="60" r="52" fill="#FFFAF0" stroke="#1D1A2B" strokeWidth="4" />
        {/* Infinity ribbon behind P */}
        <path
          d="M24 68c0-11 9-18 18-18 12 0 18 14 36 14 9 0 16-6 16-14s-7-14-16-14c-13 0-20 9-26 16"
          stroke="#FCCB63"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <path
          d="M24 68c0-11 9-18 18-18 12 0 18 14 36 14 9 0 16-6 16-14s-7-14-16-14c-13 0-20 9-26 16"
          stroke="#1D1A2B"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        {/* Bold Pink P∞? lockup */}
        <text
          x="60"
          y="74"
          textAnchor="middle"
          fontFamily="'Bagel Fat One', sans-serif"
          fontSize="42"
          fill="#F47CAB"
          stroke="#1D1A2B"
          strokeWidth="3.5"
          paintOrder="stroke fill"
        >
          P∞?
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 80 80" className={className} aria-hidden="true" fill="none">
      {/* Continuous P-infinity-question swirl */}
      <path
        d="M18 54V26c0-9 7-15 16-15 8 0 14 5 14 13 0 9-8 14-16 14h-6c10 0 18 14 27 14 7 0 12-5 12-11s-5-11-11-11c-5 0-8 3-9 6"
        stroke="#1D1A2B"
        strokeWidth="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18 54V26c0-9 7-15 16-15 8 0 14 5 14 13 0 9-8 14-16 14h-6c10 0 18 14 27 14 7 0 12-5 12-11s-5-11-11-11c-5 0-8 3-9 6"
        stroke="#FCCB63"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Question dot */}
      <circle cx="53" cy="64" r="5" fill="#7FB3AE" stroke="#1D1A2B" strokeWidth="2.8" />
    </svg>
  );
}

export function CustomArtIllustration({
  artKey,
  alt,
  className = '',
}: {
  artKey: string;
  alt: string;
  className?: string;
}) {
  switch (artKey) {
    case 'art:wordmark':
      return <PairadoxWordmark className={className} />;
    case 'art:doxy-swirl':
      return <PairadoxSwirlSvg variant="doxy" className={className} />;
    case 'art:p-ink':
      return <PairadoxSwirlSvg variant="p-ink" className={className} />;

    /* MITHAI SHOE #3: Pista Glass-Block Slide */
    case 'art:pista-glass-block-slide':
      return (
        <svg viewBox="0 0 400 400" className={className} role="img" aria-label={alt}>
          <rect width="400" height="400" fill="#F47CAB" />
          <circle cx="80" cy="84" r="46" fill="#FCCB63" opacity="0.35" />
          <circle cx="330" cy="96" r="28" fill="#7FB3AE" opacity="0.45" />
          <ellipse cx="200" cy="336" rx="135" ry="18" fill="#1D1A2B" opacity="0.18" />
          {/* Sculpted Acrylic Glass Block Heel */}
          <path
            d="M254 242h52l-6 78h-44z"
            fill="#AEE4FA"
            stroke="#1D1A2B"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <path d="M268 250l-4 62M284 250l-2 62" stroke="#FFFAF0" strokeWidth="4" strokeLinecap="round" opacity="0.85" />
          {/* Sole & Footbed */}
          <path
            d="M72 288c42 8 92 2 130-16l106-34c10-3 18 4 16 14l-6 14-120 34c-44 12-94 16-126 6-10-3-12-20 0-18z"
            fill="#FCCB63"
            stroke="#1D1A2B"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          {/* Pistachio embroidered broad strap */}
          <path
            d="M114 278c8-56 54-92 104-86 24 3 38 22 40 52-44 16-94 34-144 34z"
            fill="#7FB3AE"
            stroke="#1D1A2B"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          {/* Hand-embroidered flowers + mirror work on strap */}
          <circle cx="164" cy="242" r="11" fill="#FFFAF0" stroke="#1D1A2B" strokeWidth="3" />
          <circle cx="164" cy="242" r="5" fill="#FCCB63" />
          <circle cx="204" cy="232" r="9" fill="#F47CAB" stroke="#1D1A2B" strokeWidth="3" />
          <circle cx="228" cy="244" r="7" fill="#AEE4FA" stroke="#1D1A2B" strokeWidth="3" />
          <path d="M138 256l12-16M184 226l8 16M216 218l10 12" stroke="#FCCB63" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );

    /* MITHAI SHOE #4: Kaju Katli Pointed Mule */
    case 'art:kaju-katli-pointed-mule':
      return (
        <svg viewBox="0 0 400 400" className={className} role="img" aria-label={alt}>
          <rect width="400" height="400" fill="#A9A6EA" />
          <path d="M58 92l26-26 26 26-26 26z" fill="#FFFAF0" opacity="0.35" />
          <path d="M310 68l20-20 20 20-20 20z" fill="#FCCB63" opacity="0.45" />
          <ellipse cx="200" cy="328" rx="145" ry="18" fill="#1D1A2B" opacity="0.18" />
          {/* Kitten Heel */}
          <path d="M286 270h26l-4 44h-22z" fill="#1D1A2B" />
          {/* Footbed + Sole */}
          <path
            d="M54 274c48 18 118 22 256-4l12 16c-128 28-218 24-272-2z"
            fill="#FFFAF0"
            stroke="#1D1A2B"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          {/* Crisp Pointed Upper */}
          <path
            d="M54 274c36-38 118-88 214-82-12 36-38 74-96 86-48 10-92 6-118-4z"
            fill="#F7F0DC"
            stroke="#1D1A2B"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          {/* Silver-leaf diamond trellis */}
          <path
            d="M112 246l24-22 24 22-24 22zm48-12l24-22 24 22-24 22zm46-12l22-20 22 20-22 20z"
            fill="#E2E8F0"
            stroke="#7FB3AE"
            strokeWidth="3"
          />
          <circle cx="136" cy="246" r="4" fill="#F47CAB" />
          <circle cx="184" cy="234" r="4" fill="#FCCB63" />
          <circle cx="228" cy="222" r="4" fill="#7FB3AE" />
        </svg>
      );

    /* MITHAI SHOE #8: Jalebi Loafer */
    case 'art:jalebi-loafer':
      return (
        <svg viewBox="0 0 400 400" className={className} role="img" aria-label={alt}>
          <rect width="400" height="400" fill="#F4F27A" />
          <circle cx="96" cy="100" r="36" fill="#FBB99A" opacity="0.5" />
          <circle cx="316" cy="106" r="26" fill="#7FB3AE" opacity="0.4" />
          <ellipse cx="204" cy="326" rx="146" ry="18" fill="#1D1A2B" opacity="0.18" />
          {/* Lug sole */}
          <path
            d="M66 286h268v24c0 6-6 10-12 10H82c-10 0-16-6-16-14z"
            fill="#1D1A2B"
          />
          {/* Midsole */}
          <rect x="66" y="272" width="268" height="16" rx="6" fill="#FFFAF0" stroke="#1D1A2B" strokeWidth="4.5" />
          {/* Cream Leather Loafer Body */}
          <path
            d="M68 272c4-56 44-86 112-90l22-34c26 4 64 12 96 42 20 20 34 46 36 82z"
            fill="#FBB99A"
            stroke="#1D1A2B"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          {/* Penny Saddle Strap */}
          <path
            d="M168 186c22-4 54 4 74 26l-18 32c-22-14-48-18-72-12z"
            fill="#7FB3AE"
            stroke="#1D1A2B"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          {/* Marigold Jalebi Swirl Embroidery */}
          <path
            d="M112 246c0-14 14-22 26-14 10 7 6 20-4 22-8 2-14-4-12-10M250 242c0-14 14-22 26-14 10 7 6 20-4 22-8 2-14-4-12-10"
            fill="none"
            stroke="#F59E0B"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <circle cx="196" cy="212" r="8" fill="#FCCB63" stroke="#1D1A2B" strokeWidth="3" />
        </svg>
      );

    /* CLASSIC FLORALS #1..6 */
    case 'art:floral-garden-sneaker':
      return <FloralShoeSvg bg="#FCCB63" type="sneaker" petal="#F47CAB" accent="#7CC6F2" alt={alt} className={className} />;
    case 'art:floral-daisy-slide':
      return <FloralShoeSvg bg="#7FB3AE" type="slide" petal="#FFFAF0" accent="#FCCB63" alt={alt} className={className} />;
    case 'art:floral-petal-mule':
      return <FloralShoeSvg bg="#A9A6EA" type="mule" petal="#FCCB63" accent="#F47CAB" alt={alt} className={className} />;
    case 'art:floral-paisley-flat':
      return <FloralShoeSvg bg="#F47CAB" type="flat" petal="#A9A6EA" accent="#FCCB63" alt={alt} className={className} />;
    case 'art:floral-bloom-loafer':
      return <FloralShoeSvg bg="#7CC6F2" type="loafer" petal="#F47CAB" accent="#FCCB63" alt={alt} className={className} />;
    case 'art:floral-marigold-slingback':
      return <FloralShoeSvg bg="#FBB99A" type="slingback" petal="#F59E0B" accent="#7FB3AE" alt={alt} className={className} />;

    /* JOURNAL COVERS */
    case 'art:journal-craft':
      return (
        <svg viewBox="0 0 600 360" className={className} role="img" aria-label={alt} preserveAspectRatio="xMidYMid slice">
          <rect width="600" height="360" fill="#F47CAB" />
          <circle cx="110" cy="80" r="65" fill="#FCCB63" opacity="0.45" />
          <circle cx="510" cy="290" r="75" fill="#7FB3AE" opacity="0.55" />
          {/* Wooden Embroidery Hoop */}
          <circle cx="300" cy="180" r="128" fill="#FCCB63" stroke="#1D1A2B" strokeWidth="6" />
          <circle cx="300" cy="180" r="110" fill="#FFFAF0" stroke="#1D1A2B" strokeWidth="5" />
          {/* Screw clasp */}
          <rect x="288" y="36" width="24" height="18" rx="4" fill="#7FB3AE" stroke="#1D1A2B" strokeWidth="4" />
          {/* Stitched Sneaker motif inside hoop */}
          <path
            d="M214 218c10-40 44-68 90-64 36 4 62 32 76 64z"
            fill="#7FB3AE"
            stroke="#1D1A2B"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <rect x="210" y="214" width="174" height="22" rx="10" fill="#FCCB63" stroke="#1D1A2B" strokeWidth="5" />
          {/* Mirror dots & flower stitches */}
          <circle cx="268" cy="188" r="10" fill="#F47CAB" stroke="#1D1A2B" strokeWidth="3.5" />
          <circle cx="308" cy="192" r="8" fill="#7CC6F2" stroke="#1D1A2B" strokeWidth="3.5" />
          <circle cx="338" cy="198" r="7" fill="#FFFAF0" stroke="#1D1A2B" strokeWidth="3" />
          {/* Golden Needle & Thread */}
          <path d="M358 106l56-34" stroke="#1D1A2B" strokeWidth="5" strokeLinecap="round" />
          <path d="M412 74c34 40-18 96 42 134" fill="none" stroke="#FCCB63" strokeWidth="4.5" strokeDasharray="8 6" strokeLinecap="round" />
        </svg>
      );

    case 'art:journal-pair':
      return (
        <svg viewBox="0 0 600 360" className={className} role="img" aria-label={alt} preserveAspectRatio="xMidYMid slice">
          <rect width="300" height="360" fill="#7FB3AE" />
          <rect x="300" width="300" height="360" fill="#7CC6F2" />
          <line x1="300" y1="0" x2="300" y2="360" stroke="#1D1A2B" strokeWidth="5" />
          {/* Left mini sneaker */}
          <g transform="translate(55, 110)">
            <path d="M22 108c10-48 48-76 98-70l48 34c18 14 22 36 22 36z" fill="#FBB99A" stroke="#1D1A2B" strokeWidth="5" strokeLinejoin="round" />
            <rect x="18" y="108" width="176" height="22" rx="10" fill="#FFFAF0" stroke="#1D1A2B" strokeWidth="5" />
            <circle cx="78" cy="82" r="9" fill="#FCCB63" stroke="#1D1A2B" strokeWidth="3" />
            <circle cx="112" cy="86" r="8" fill="#F47CAB" stroke="#1D1A2B" strokeWidth="3" />
          </g>
          {/* Right mini Mary Jane */}
          <g transform="translate(350, 118)">
            <path d="M22 96c22-24 58-24 94-12 28 8 60-6 66 12v22H22z" fill="#FCCB63" stroke="#1D1A2B" strokeWidth="5" strokeLinejoin="round" />
            <path d="M84 54l16 34" stroke="#1D1A2B" strokeWidth="9" strokeLinecap="round" />
            <rect x="18" y="114" width="170" height="16" rx="8" fill="#FFFAF0" stroke="#1D1A2B" strokeWidth="5" />
            <circle cx="136" cy="96" r="9" fill="#F47CAB" stroke="#1D1A2B" strokeWidth="3" />
          </g>
          {/* Center Sparkle Flower × */}
          <g transform="translate(300, 180)">
            <circle cx="0" cy="-24" r="14" fill="#F47CAB" stroke="#1D1A2B" strokeWidth="4" />
            <circle cx="22" cy="-8" r="14" fill="#F47CAB" stroke="#1D1A2B" strokeWidth="4" />
            <circle cx="14" cy="20" r="14" fill="#F47CAB" stroke="#1D1A2B" strokeWidth="4" />
            <circle cx="-14" cy="20" r="14" fill="#F47CAB" stroke="#1D1A2B" strokeWidth="4" />
            <circle cx="-22" cy="-8" r="14" fill="#F47CAB" stroke="#1D1A2B" strokeWidth="4" />
            <circle cx="0" cy="0" r="18" fill="#FCCB63" stroke="#1D1A2B" strokeWidth="4" />
            <text x="0" y="7" textAnchor="middle" fontFamily="'Bagel Fat One', sans-serif" fontSize="22" fill="#1D1A2B">×</text>
          </g>
        </svg>
      );

    default:
      return null;
  }
}

function FloralShoeSvg({
  bg,
  type,
  petal,
  accent,
  alt,
  className,
}: {
  bg: string;
  type: 'sneaker' | 'slide' | 'mule' | 'flat' | 'loafer' | 'slingback';
  petal: string;
  accent: string;
  alt: string;
  className: string;
}) {
  return (
    <svg viewBox="0 0 400 400" className={className} role="img" aria-label={alt}>
      <rect width="400" height="400" fill={bg} />
      {/* Background daisy dots */}
      <circle cx="72" cy="78" r="18" fill="#FFFAF0" opacity="0.45" />
      <circle cx="332" cy="88" r="22" fill="#FFFAF0" opacity="0.45" />
      <ellipse cx="200" cy="322" rx="140" ry="16" fill="#1D1A2B" opacity="0.18" />

      {type === 'sneaker' && (
        <>
          <path d="M72 268c8-64 46-102 98-104l48 34c38 10 92 22 104 70z" fill="#FFFAF0" stroke="#1D1A2B" strokeWidth="5" strokeLinejoin="round" />
          <rect x="66" y="268" width="264" height="28" rx="12" fill="#F7F0DC" stroke="#1D1A2B" strokeWidth="5" />
          <path d="M180 182l18 14M196 196l18 12" stroke="#1D1A2B" strokeWidth="5" strokeLinecap="round" />
        </>
      )}

      {type === 'slide' && (
        <>
          <path d="M68 274c52 8 158 10 264-4l8 22c-98 18-210 18-276 2z" fill="#F7F0DC" stroke="#1D1A2B" strokeWidth="5" strokeLinejoin="round" />
          <path d="M126 270c12-58 58-82 106-74 28 6 42 30 40 72z" fill="#FFFAF0" stroke="#1D1A2B" strokeWidth="5" strokeLinejoin="round" />
        </>
      )}

      {type === 'mule' && (
        <>
          <path d="M262 246h48l-8 66h-40z" fill="#FCCB63" stroke="#1D1A2B" strokeWidth="5" strokeLinejoin="round" />
          <path d="M64 268c44 14 140 8 248-24l8 16c-96 34-202 38-262 20z" fill="#F7F0DC" stroke="#1D1A2B" strokeWidth="5" strokeLinejoin="round" />
          <path d="M68 266c36-46 106-78 176-66-10 38-42 66-102 72z" fill="#FFFAF0" stroke="#1D1A2B" strokeWidth="5" strokeLinejoin="round" />
        </>
      )}

      {type === 'flat' && (
        <>
          <path d="M60 264c42 18 194 22 274-4l4 18c-82 26-234 24-282 0z" fill="#F7F0DC" stroke="#1D1A2B" strokeWidth="5" strokeLinejoin="round" />
          <path d="M62 262c22-36 74-42 122-26 42 14 96-14 134-40 16 24 20 48 16 68-86 24-208 24-272-2z" fill="#FFFAF0" stroke="#1D1A2B" strokeWidth="5" strokeLinejoin="round" />
        </>
      )}

      {type === 'loafer' && (
        <>
          <path d="M68 272h264v22c0 8-6 12-14 12H82c-8 0-14-6-14-14z" fill="#1D1A2B" />
          <path d="M70 272c8-56 54-84 114-86l24-32c38 4 74 22 104 54 14 16 20 38 20 64z" fill="#FFFAF0" stroke="#1D1A2B" strokeWidth="5" strokeLinejoin="round" />
          <path d="M168 188h62l-14 30h-44z" fill={accent} stroke="#1D1A2B" strokeWidth="4" strokeLinejoin="round" />
        </>
      )}

      {type === 'slingback' && (
        <>
          <path d="M286 254h26l-4 54h-22z" fill="#1D1A2B" />
          <path d="M56 268c54 14 144 10 256-18l6 16c-96 28-206 32-266 14z" fill="#F7F0DC" stroke="#1D1A2B" strokeWidth="5" strokeLinejoin="round" />
          <path d="M58 266c38-46 102-72 154-56-8 34-40 58-92 64z" fill="#FFFAF0" stroke="#1D1A2B" strokeWidth="5" strokeLinejoin="round" />
          <path d="M198 206c38-34 94-30 118 8 10 16 4 30-10 38" fill="none" stroke="#1D1A2B" strokeWidth="8" strokeLinecap="round" />
        </>
      )}

      {/* Embroidered Daisy Flowers on Cream Base */}
      <g transform="translate(154, 232)">
        <circle cx="0" cy="-14" r="9" fill={petal} stroke="#1D1A2B" strokeWidth="2.8" />
        <circle cx="13" cy="-4" r="9" fill={petal} stroke="#1D1A2B" strokeWidth="2.8" />
        <circle cx="8" cy="11" r="9" fill={petal} stroke="#1D1A2B" strokeWidth="2.8" />
        <circle cx="-8" cy="11" r="9" fill={petal} stroke="#1D1A2B" strokeWidth="2.8" />
        <circle cx="-13" cy="-4" r="9" fill={petal} stroke="#1D1A2B" strokeWidth="2.8" />
        <circle cx="0" cy="0" r="8" fill={accent} stroke="#1D1A2B" strokeWidth="2.8" />
      </g>
      <g transform="translate(216, 224) scale(0.8)">
        <circle cx="0" cy="-14" r="9" fill={accent} stroke="#1D1A2B" strokeWidth="2.8" />
        <circle cx="13" cy="-4" r="9" fill={accent} stroke="#1D1A2B" strokeWidth="2.8" />
        <circle cx="8" cy="11" r="9" fill={accent} stroke="#1D1A2B" strokeWidth="2.8" />
        <circle cx="-8" cy="11" r="9" fill={accent} stroke="#1D1A2B" strokeWidth="2.8" />
        <circle cx="-13" cy="-4" r="9" fill={accent} stroke="#1D1A2B" strokeWidth="2.8" />
        <circle cx="0" cy="0" r="8" fill={petal} stroke="#1D1A2B" strokeWidth="2.8" />
      </g>
    </svg>
  );
}
