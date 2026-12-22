import React from "react";

/**
 * Ticket/plaque framed horizontal wordmark inspired by classic heritage deli signage
 * (built originally for Jim's Delhi Club, Stobswell, Dundee).
 */
export function PlaqueWordmark({
  light = true,
  compact = false,
}: {
  light?: boolean;
  compact?: boolean;
}) {
  const stroke = light ? "#F6F1E7" : "#1B4332";
  const accent = "#E07A2F";
  return (
    <span className={`inline-flex items-center gap-2.5 ${compact ? "py-0.5" : "py-1"}`}>
      <svg
        width={compact ? 176 : 210}
        height={compact ? 38 : 44}
        viewBox="0 0 210 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Jim's Delhi Club emblem"
        className="block h-auto w-auto max-h-[38px] sm:max-h-[42px]"
      >
        {/* Outer notched plaque frame */}
        <path
          d="M8 2H202C205.314 2 208 4.686 208 8V36C208 39.314 205.314 42 202 42H8C4.686 42 2 39.314 2 36V8C2 4.686 4.686 2 8 2Z"
          stroke={stroke}
          strokeWidth="1.5"
        />
        <rect
          x="5.5"
          y="5.5"
          width="199"
          height="33"
          rx="3"
          stroke={stroke}
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        {/* Left & right diamond rivets */}
        <polygon points="15,22 18.5,18.5 22,22 18.5,25.5" fill={accent} />
        <polygon points="188,22 191.5,18.5 195,22 191.5,25.5" fill={accent} />
        {/* Wordmark text */}
        <text
          x="105"
          y="22.5"
          textAnchor="middle"
          fill={stroke}
          fontFamily="var(--font-serif), Georgia, serif"
          fontSize="14.5"
          fontWeight="700"
          letterSpacing="1.6"
        >
          JIM&apos;S DELHI
        </text>
        <text
          x="105"
          y="33.5"
          textAnchor="middle"
          fill={light ? "#E9C79B" : "#C85A17"}
          fontFamily="var(--font-sans), Arial, sans-serif"
          fontSize="7.4"
          fontWeight="700"
          letterSpacing="3.4"
        >
          CLUB · DUNDEE
        </text>
      </svg>
    </span>
  );
}

/**
 * Custom full-crest circular/arch badge for Hero, Walk-In Info sheet, and Footer.
 * Original heritage street-deli mark blending Delhi arch symmetry with Stobswell storefront green & orange.
 */
export function HeritageCrest({
  size = 112,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Jim's Delhi Club Est. 2021 Stobswell Dundee crest"
      className={className}
    >
      {/* Outer stamp ring */}
      <circle cx="60" cy="60" r="57" fill="#102A1F" stroke="#F6F1E7" strokeWidth="2" />
      <circle
        cx="60"
        cy="60"
        r="50"
        stroke="#E07A2F"
        strokeWidth="1.2"
        strokeDasharray="3 3"
      />
      {/* Subtle Mughal-inspired geometric arch frame */}
      <path
        d="M34 78V54C34 40 48 34 60 24C72 34 86 40 86 54V78"
        fill="#1B4332"
        stroke="#F6F1E7"
        strokeWidth="1.5"
      />
      {/* Top star diamond */}
      <polygon points="60,15 62.6,18 60,21 57.4,18" fill="#E07A2F" />
      {/* Monogram */}
      <text
        x="60"
        y="61"
        textAnchor="middle"
        fill="#F6F1E7"
        fontFamily="var(--font-serif), Georgia, serif"
        fontSize="27"
        fontWeight="700"
        letterSpacing="1"
      >
        JDC
      </text>
      {/* Bottom ribbon banner */}
      <rect x="16" y="71" width="88" height="20" rx="2" fill="#F6F1E7" stroke="#102A1F" strokeWidth="1" />
      <text
        x="60"
        y="84"
        textAnchor="middle"
        fill="#1B4332"
        fontFamily="var(--font-sans), Arial, sans-serif"
        fontSize="7.4"
        fontWeight="700"
        letterSpacing="1.8"
      >
        72 ALBERT ST
      </text>
      {/* Established line */}
      <text
        x="60"
        y="102"
        textAnchor="middle"
        fill="#E9C79B"
        fontFamily="var(--font-sans), Arial, sans-serif"
        fontSize="7.2"
        fontWeight="700"
        letterSpacing="2.2"
      >
        EST. 2021
      </text>
    </svg>
  );
}

/**
 * Full-width geometric Delhi-meets-Dundee patterned divider strip
 * (reinterpreting the iconic horizontal divider rhythm originally in Jim's green & orange palette).
 */
export function TileDivider({ variant = "green" }: { variant?: "green" | "cream" }) {
  const bg = variant === "green" ? "#1B4332" : "#ECE5D6";
  const tileStroke = variant === "green" ? "#F6F1E7" : "#1B4332";
  const dot = "#E07A2F";
  const tiles = Array.from({ length: 24 });
  return (
    <div
      aria-hidden="true"
      className="tile-divider"
      style={{ backgroundColor: bg }}
    >
      <div className="tile-divider-track">
        {tiles.map((_, idx) => (
          <span key={idx} className="tile-unit">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z"
                stroke={tileStroke}
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
              <circle cx="12" cy="12" r="2.2" fill={tileStroke} />
            </svg>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <circle cx="8" cy="8" r="6" fill={dot} />
              <circle cx="8" cy="8" r="2" fill={bg} />
            </svg>
          </span>
        ))}
      </div>
    </div>
  );
}
