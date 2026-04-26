import { motion } from 'framer-motion';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function Hero() {
  return (
    <section
      id="pocetna"
      style={{
        minHeight: '100vh',
        background: '#0D0D0D',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Diagonal background halves */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        {/* Red diagonal */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '55%',
            height: '100%',
            background: 'linear-gradient(135deg, rgba(204,0,0,0.18) 0%, rgba(204,0,0,0.04) 100%)',
            clipPath: 'polygon(0 0, 100% 0, 70% 100%, 0 100%)',
          }}
        />
        {/* Blue diagonal */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            width: '55%',
            height: '100%',
            background: 'linear-gradient(225deg, rgba(0,61,165,0.2) 0%, rgba(0,61,165,0.04) 100%)',
            clipPath: 'polygon(30% 0, 100% 0, 100% 100%, 0 100%)',
          }}
        />

        {/* Corner accent top-left */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: 0,
            height: 0,
            borderStyle: 'solid',
            borderWidth: '120px 120px 0 0',
            borderColor: 'rgba(204,0,0,0.25) transparent transparent transparent',
          }}
        />

        {/* Corner accent bottom-right */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            right: 0,
            width: 0,
            height: 0,
            borderStyle: 'solid',
            borderWidth: '0 0 120px 120px',
            borderColor: 'transparent transparent rgba(0,61,165,0.25) transparent',
          }}
        />

        {/* Vertical divider line */}
        <div
          style={{
            position: 'absolute',
            top: '10%',
            bottom: '10%',
            left: '50%',
            width: '1px',
            background: 'linear-gradient(180deg, transparent, rgba(255,215,0,0.15), rgba(255,215,0,0.3), rgba(255,215,0,0.15), transparent)',
            transform: 'rotate(-8deg) translateX(-50%)',
          }}
        />

        {/* Grid lines subtle */}
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: `${(i + 1) * 16.6}%`,
              height: '1px',
              background: 'rgba(255,255,255,0.02)',
            }}
          />
        ))}

        {/* Scattered dots pattern */}
        {[...Array(20)].map((_, i) => (
          <div
            key={`dot-${i}`}
            style={{
              position: 'absolute',
              width: '3px',
              height: '3px',
              borderRadius: '50%',
              background: i % 3 === 0 ? 'rgba(204,0,0,0.25)' : i % 3 === 1 ? 'rgba(0,61,165,0.25)' : 'rgba(255,215,0,0.15)',
              left: `${(i * 37 + 5) % 95}%`,
              top: `${(i * 53 + 10) % 90}%`,
            }}
          />
        ))}
      </div>

      {/* Large background text */}
      <div
        style={{
          position: 'absolute',
          bottom: '-2%',
          left: '50%',
          transform: 'translateX(-50%)',
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: 'clamp(80px, 18vw, 220px)',
          letterSpacing: '0.05em',
          color: 'rgba(255,255,255,0.025)',
          whiteSpace: 'nowrap',
          userSelect: 'none',
          pointerEvents: 'none',
          lineHeight: 1,
        }}
      >
        ЏУДО
      </div>

      {/* Main content */}
      <div
        className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8"
        style={{ position: 'relative', zIndex: 1, paddingTop: '100px', paddingBottom: '80px' }}
      >
        <div className="max-w-4xl">
          {/* Badge */}
          <motion.div {...fadeUp(0.1)} style={{ marginBottom: '32px' }}>
            <span className="hero-badge">
              <span
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: '#CC0000',
                  display: 'inline-block',
                  animation: 'pulse 2s ease-in-out infinite',
                }}
              />
              Niš • Filijala Judo Kluba Tamiš
            </span>
          </motion.div>

          {/* Main heading */}
          <motion.h1
            {...fadeUp(0.2)}
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 'clamp(3.5rem, 10vw, 8rem)',
              lineHeight: 0.9,
              letterSpacing: '0.03em',
              color: 'white',
              textShadow: '0 0 80px rgba(204,0,0,0.2)',
              marginBottom: '8px',
            }}
          >
            ЏУДО КЛУБ
          </motion.h1>

          <motion.div
            {...fadeUp(0.3)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '20px',
              marginBottom: '8px',
            }}
          >
            <div
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: 'clamp(3.5rem, 10vw, 8rem)',
                lineHeight: 0.9,
                letterSpacing: '0.03em',
                color: '#CC0000',
              }}
            >
              ТАМИШ
            </div>
            <div
              style={{
                width: '4px',
                height: 'clamp(40px, 7vw, 80px)',
                background: 'linear-gradient(180deg, #CC0000, #003DA5)',
                flexShrink: 0,
                borderRadius: '2px',
              }}
            />
            <div
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: 'clamp(3.5rem, 10vw, 8rem)',
                lineHeight: 0.9,
                letterSpacing: '0.03em',
                color: '#003DA5',
              }}
            >
              НИШ
            </div>
          </motion.div>

          {/* Subheading */}
          <motion.div
            {...fadeUp(0.4)}
            style={{ margin: '32px 0 48px' }}
          >
            <p
              style={{
                fontFamily: "'Oswald', sans-serif",
                fontSize: 'clamp(1.1rem, 3vw, 1.6rem)',
                fontWeight: 400,
                letterSpacing: '0.25em',
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.6)',
              }}
            >
              Snaga
              <span style={{ color: '#CC0000', margin: '0 12px' }}>•</span>
              Disciplina
              <span style={{ color: '#003DA5', margin: '0 12px' }}>•</span>
              Čast
            </p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            {...fadeUp(0.55)}
            style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}
          >
            <a href="#kontakt" className="btn-primary">
              Pridruži se
            </a>
            <a href="#rezultati" className="btn-secondary">
              Naši rezultati
            </a>
          </motion.div>

          {/* Stats strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '32px',
              marginTop: '64px',
              paddingTop: '32px',
              borderTop: '1px solid rgba(255,255,255,0.07)',
            }}
          >
            {[
              { value: '48', label: 'Medalja u 2026.', color: '#FFD700' },
              { value: '15', label: 'Takmičenja', color: 'rgba(255,255,255,0.6)' },
              { value: '2', label: 'Šampionata Srbije', color: '#CC0000' },
            ].map((stat) => (
              <div key={stat.label} style={{ display: 'flex', alignItems: 'baseline', gap: '10px' }}>
                <span
                  style={{
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: '2.5rem',
                    color: stat.color,
                    lineHeight: 1,
                  }}
                >
                  {stat.value}
                </span>
                <span
                  style={{
                    fontFamily: "'Oswald', sans-serif",
                    fontSize: '0.75rem',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: 'rgba(255,255,255,0.4)',
                  }}
                >
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom diagonal cut */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '80px',
          background: '#111111',
          clipPath: 'polygon(0 60%, 100% 0, 100% 100%, 0 100%)',
        }}
      />

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      `}</style>
    </section>
  );
}
