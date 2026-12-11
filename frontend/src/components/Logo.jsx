import React from 'react';

export default function Logo({ size = 'default', showTagline = true, className = '' }) {
  const isLarge = size === 'large';
  const isSmall = size === 'small';

  const iconDim = isLarge ? 38 : isSmall ? 26 : 32;

  return (
    <div className={`logo-brand-container ${className}`}>
      {/* Brand Icon Mark inside bright sunny yellow rounded badge matching reference */}
      <div 
        className="logo-icon-wrap"
        style={{
          width: `${iconDim}px`,
          height: `${iconDim}px`,
          backgroundColor: '#ffe14d',
          borderRadius: '10px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 12px rgba(0,0,0,0.12)',
          flexShrink: 0
        }}
      >
        {/* Playful geometric monogram or upward arrow mark */}
        <svg width={iconDim * 0.65} height={iconDim * 0.65} viewBox="0 0 24 24" fill="none">
          <path 
            d="M5 19L19 5M19 5H9M19 5V15" 
            stroke="#121217" 
            strokeWidth="3.2" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
          />
        </svg>
      </div>

      {/* Brand Typography */}
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span 
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 900,
              fontStyle: 'italic',
              fontSize: isLarge ? '26px' : isSmall ? '17px' : '21px',
              letterSpacing: '-0.04em',
              color: '#ffffff',
              lineHeight: 1.1,
              textTransform: 'uppercase'
            }}
          >
            Soft<span style={{ color: '#ffe14d' }}>-</span>Growth
          </span>

          <span 
            style={{
              fontSize: '10px',
              fontWeight: 800,
              color: '#121217',
              backgroundColor: '#ffe14d',
              padding: '2px 7px',
              borderRadius: '20px',
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              lineHeight: 1.2
            }}
          >
            STUDIO
          </span>
        </div>

        {showTagline && (
          <span 
            style={{
              fontSize: isSmall ? '9px' : '10px',
              color: 'rgba(255, 255, 255, 0.85)',
              fontWeight: 600,
              letterSpacing: '0.04em',
              marginTop: '1px'
            }}
          >
            Modern Websites & Web Studio
          </span>
        )}
      </div>
    </div>
  );
}
