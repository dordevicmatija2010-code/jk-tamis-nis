import ScrollReveal from './ScrollReveal';

const values = [
  {
    icon: '🥋',
    title: 'Džudo za sve uzraste',
    desc: 'Od najmlađih pionira do seniora — svako nalazi svoje mesto na tatamiju. Treniramo decu od 5 godina naviše.',
    accent: '#CC0000',
  },
  {
    icon: '🏆',
    title: 'Takmičarski duh',
    desc: 'Redovno nastupamo na regionalnim i državnim takmičenjima, gde naši sportisti postižu zavidne rezultate.',
    accent: '#FFD700',
  },
  {
    icon: '🤝',
    title: 'Tim i porodica',
    desc: 'Više od kluba — mi smo zajednica. Vrednosti koje naši borci uče na tatamiju nose sa sobom kroz ceo život.',
    accent: '#003DA5',
  },
];

export default function ONama() {
  return (
    <section
      id="onama"
      style={{
        background: '#111111',
        padding: '100px 0 120px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Subtle bg pattern */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'repeating-linear-gradient(-45deg, transparent, transparent 40px, rgba(255,255,255,0.012) 40px, rgba(255,255,255,0.012) 41px)',
          pointerEvents: 'none',
        }}
      />

      {/* Large ghost text */}
      <div
        style={{
          position: 'absolute',
          right: '-2%',
          top: '50%',
          transform: 'translateY(-50%) rotate(90deg)',
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: 'clamp(60px, 12vw, 140px)',
          color: 'rgba(255,255,255,0.02)',
          letterSpacing: '0.1em',
          whiteSpace: 'nowrap',
          userSelect: 'none',
          pointerEvents: 'none',
        }}
      >
        O NAMA
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" style={{ position: 'relative' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '80px',
            alignItems: 'start',
          }}
        >
          {/* Left: Text content */}
          <div style={{ gridColumn: 'span 1' }}>
            <ScrollReveal delay={0}>
              <span className="section-tag">O nama</span>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <h2 className="section-title" style={{ marginBottom: '24px' }}>
                Tradicija džudoa <br />
                <span style={{ color: '#CC0000' }}>u srcu Niša</span>
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <p
                style={{
                  color: 'rgba(255,255,255,0.6)',
                  lineHeight: 1.8,
                  fontSize: '1rem',
                  marginBottom: '20px',
                }}
              >
                Judo Klub Tamiš – Niš je filijala Judo Kluba Tamiš, posvećena razvoju džudoa u Nišu i okolini. Naš klub neguje tradiciju ovog plemenitog borilačkog sporta, uz fokus na formiranje karaktera, discipline i sportskog duha kod mladih atletičara.
              </p>
              <p
                style={{
                  color: 'rgba(255,255,255,0.6)',
                  lineHeight: 1.8,
                  fontSize: '1rem',
                  marginBottom: '32px',
                }}
              >
                Pod vodstvom iskusnih trenera, naši takmičari redovno osvajaju medalje na domaćim i međunarodnim takmičenjima, potvrđujući da je Niš centar kvalitetnog džudoa u Srbiji.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              {/* Value pills */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                {['Disciplina', 'Poštovanje', 'Istrajnost', 'Timski duh', 'Čast'].map((v) => (
                  <span
                    key={v}
                    style={{
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      color: 'rgba(255,255,255,0.7)',
                      padding: '6px 16px',
                      fontFamily: "'Oswald', sans-serif",
                      fontSize: '0.78rem',
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                    }}
                  >
                    {v}
                  </span>
                ))}
              </div>
            </ScrollReveal>
          </div>

          {/* Right: Value cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {values.map((val, i) => (
              <ScrollReveal key={val.title} delay={0.1 + i * 0.12}>
                <div
                  style={{
                    background: '#1A1A1A',
                    border: '1px solid rgba(255,255,255,0.06)',
                    padding: '28px 28px',
                    display: 'flex',
                    gap: '20px',
                    alignItems: 'flex-start',
                    transition: 'border-color 0.3s ease, transform 0.3s ease',
                    cursor: 'default',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = val.accent + '50';
                    e.currentTarget.style.transform = 'translateX(6px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)';
                    e.currentTarget.style.transform = 'translateX(0)';
                  }}
                >
                  {/* Left accent bar */}
                  <div
                    style={{
                      position: 'absolute',
                      left: 0,
                      top: 0,
                      bottom: 0,
                      width: '3px',
                      background: val.accent,
                    }}
                  />
                  <div
                    style={{
                      fontSize: '2rem',
                      flexShrink: 0,
                      marginTop: '2px',
                    }}
                  >
                    {val.icon}
                  </div>
                  <div>
                    <h3
                      style={{
                        fontFamily: "'Oswald', sans-serif",
                        fontSize: '1.1rem',
                        fontWeight: 600,
                        letterSpacing: '0.05em',
                        textTransform: 'uppercase',
                        color: 'white',
                        marginBottom: '8px',
                      }}
                    >
                      {val.title}
                    </h3>
                    <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem', lineHeight: 1.7 }}>
                      {val.desc}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom cut */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '60px',
          background: '#0D0D0D',
          clipPath: 'polygon(0 50%, 100% 0, 100% 100%, 0 100%)',
        }}
      />
    </section>
  );
}
