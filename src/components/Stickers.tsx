import React from 'react';

interface LogoProps {
  className?: string;
}

export const PublixLogoMark: React.FC<LogoProps> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Dark squircle base */}
    <rect x="2" y="2" width="36" height="36" rx="10.5" fill="#181818" />
    {/* Overlapping pastel circles */}
    <circle cx="21.5" cy="17.2" r="9.5" fill="#F5D76E" />
    <circle cx="28.6" cy="11.2" r="2.7" fill="#A7B77B" />
    <circle cx="25.6" cy="25" r="5.6" fill="#F2B8C6" />
    <circle cx="13.5" cy="26.5" r="4.5" fill="#9BCBF0" />
    {/* Bold white initial P */}
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12.8 11.8H20.4C23.9 11.8 26.2 14 26.2 17.5C26.2 21 23.9 23.2 20.4 23.2H16.8V29.5H12.8V11.8ZM16.8 15.1V19.9H19.9C21.3 19.9 22.2 19 22.2 17.5C22.2 16 21.3 15.1 19.9 15.1H16.8Z"
      fill="#FFFFFF"
    />
  </svg>
);

interface StickerProps {
  className?: string;
  color?: string;
}

export const StarSticker: React.FC<StickerProps> = ({
  className = 'w-12 h-12',
  color = '#F5D76E',
}) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* White die-cut sticker outline */}
    <path
      d="M32 4L38.4 21.8L57 23.2L42.8 35.1L47.4 53.5L32 43.3L16.6 53.5L21.2 35.1L7 23.2L25.6 21.8L32 4Z"
      fill="#FFFFFF"
      stroke="#FFFFFF"
      strokeWidth="6"
      strokeLinejoin="round"
    />
    <path
      d="M32 7.5L37.5 22.8L53.6 24L41.4 34.3L45.4 50.1L32 41.3L18.6 50.1L22.6 34.3L10.4 24L26.5 22.8L32 7.5Z"
      fill={color}
      stroke="#141414"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
  </svg>
);

export const SparkleSticker: React.FC<StickerProps> = ({
  className = 'w-10 h-10',
  color = '#F2B8C6',
}) => (
  <svg
    viewBox="0 0 56 56"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M28 5C29.5 18 38 26.5 51 28C38 29.5 29.5 38 28 51C26.5 38 18 29.5 5 28C18 26.5 26.5 18 28 5Z"
      fill="#FFFFFF"
      stroke="#FFFFFF"
      strokeWidth="6"
      strokeLinejoin="round"
    />
    <path
      d="M28 8C29.4 19.3 36.7 26.6 48 28C36.7 29.4 29.4 36.7 28 48C26.6 36.7 19.3 29.4 8 28C19.3 26.6 26.6 19.3 28 8Z"
      fill={color}
      stroke="#141414"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
  </svg>
);

export const MascotSticker: React.FC<{ className?: string }> = ({
  className = 'w-24 h-24',
}) => (
  <svg
    viewBox="0 0 112 112"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Die-cut sticker white border */}
    <rect
      x="14"
      y="24"
      width="84"
      height="72"
      rx="26"
      fill="#FFFFFF"
      stroke="#FFFFFF"
      strokeWidth="8"
    />
    <circle cx="56" cy="14" r="9" fill="#FFFFFF" />
    {/* Antenna */}
    <path d="M56 17V28" stroke="#141414" strokeWidth="3" strokeLinecap="round" />
    <circle cx="56" cy="14" r="6.5" fill="#F5D76E" stroke="#141414" strokeWidth="2.4" />

    {/* Mascot rounded planner card body */}
    <rect
      x="17"
      y="27"
      width="78"
      height="66"
      rx="23"
      fill="#9BCBF0"
      stroke="#141414"
      strokeWidth="2.6"
    />

    {/* Top paper tab */}
    <rect
      x="28"
      y="36"
      width="56"
      height="46"
      rx="15"
      fill="#FFFFFF"
      stroke="#141414"
      strokeWidth="2.2"
    />

    {/* Cute eyes */}
    <circle cx="44" cy="54" r="3.8" fill="#141414" />
    <circle cx="68" cy="54" r="3.8" fill="#141414" />
    <circle cx="42.8" cy="52.6" r="1.2" fill="#FFFFFF" />
    <circle cx="66.8" cy="52.6" r="1.2" fill="#FFFFFF" />

    {/* Rosy cheeks */}
    <ellipse cx="37" cy="61" rx="4.5" ry="2.6" fill="#F2B8C6" />
    <ellipse cx="75" cy="61" rx="4.5" ry="2.6" fill="#F2B8C6" />

    {/* Happy smile */}
    <path
      d="M49 62.5C51.2 66.2 60.8 66.2 63 62.5"
      stroke="#141414"
      strokeWidth="2.5"
      strokeLinecap="round"
    />

    {/* Mini star sticker badge on corner */}
    <path
      d="M84 68L86.4 73.2L92 74L87.8 77.8L88.8 83.4L84 80.7L79.2 83.4L80.2 77.8L76 74L81.6 73.2L84 68Z"
      fill="#F5D76E"
      stroke="#141414"
      strokeWidth="2"
      strokeLinejoin="round"
    />
  </svg>
);
