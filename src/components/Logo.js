import React from 'react';

export default function Logo({ size = 32, showText = true }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, userSelect: 'none' }}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ flexShrink: 0 }}
      >
        {/* Padlock body */}
        <rect x="10" y="22" width="28" height="20" rx="4" fill="var(--ink)" />
        {/* Shackle */}
        <path
          d="M16 22v-6a8 8 0 0 1 16 0v6"
          stroke="var(--ink)"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />
        {/* Keyhole circle */}
        <circle cx="24" cy="31" r="3" fill="var(--orange)" />
        {/* Keyhole stem */}
        <rect x="22.5" y="31" width="3" height="5" rx="1" fill="var(--orange)" />
        {/* Scan line — the unique detail */}
        <line
          x1="6" y1="17" x2="42" y2="17"
          stroke="var(--orange)"
          strokeWidth="1.5"
          strokeDasharray="3 2"
          strokeLinecap="round"
        />
      </svg>

      {showText && (
        <div style={{ lineHeight: 1 }}>
          <div style={{
            fontFamily: 'var(--font-serif)',
            fontSize: size * 0.62,
            color: 'var(--ink)',
            letterSpacing: '-0.01em',
          }}>
            Vault<span style={{ color: 'var(--orange)' }}>Scan</span>
          </div>
          {size >= 28 && (
            <div style={{
              fontFamily: 'var(--font-mono)',
              fontSize: size * 0.22,
              color: 'var(--ink-faint)',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              marginTop: 2,
            }}>
              Vendor Risk Intelligence
            </div>
          )}
        </div>
      )}
    </div>
  );
}
