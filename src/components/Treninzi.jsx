import ScrollReveal from './ScrollReveal';

const schedule = [
  { day: 'Ponedeljak', young: '19:00 – 20:00', senior: '20:00 – 21:00' },
  { day: 'Sreda', young: '19:00 – 20:00', senior: '20:00 – 21:00' },
  { day: 'Petak', young: '19:00 – 20:00', senior: '20:00 – 21:00' },
];

export default function Treninzi() {
  return (
    <section
      id="treninzi"
      style={{
        background: '#0D0D0D',
        padding: '100px 0 120px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Top diagonal */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '60px',
          background: '#111111',
          clipPath: 'polygon(0 0, 100% 0, 100% 0%, 0 100%)',
        }}
      />

      {/* Diagonal accent strip */}
      <div
        style={{
          position: 'absolute',
          right: 0,
          top: 0,
          bottom: 0,
          width: '35%',
          background: 'linear-gradient(135deg, rgba(0,61,165,0.06) 0%, rgba(0,61,165,0.02) 100%)',
          clipPath: 'polygon(20% 0, 100% 0, 100% 100%, 0 100%)',
        }}
      />

      {/* Ghost text */}
      <div
        style={{
          position: 'absolute',
          left: '-2%',
          bottom: '5%',
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: 'clamp(60px, 14vw, 180px)',
          color: 'rgba(255,255,255,0.018)',
          letterSpacing: '0.05em',
          userSelect: 'none',
          pointerEvents: 'none',
          lineHeight: 1,
        }}
      >
        TRENING
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" style={{ position: 'relative' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '80px',
            alignItems: 'start',
          }}
        >
          {/* Left: content */}
          <div>
            <ScrollReveal>
              <span className="section-tag">Raspored</span>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="section-title" style={{ marginBottom: '20px' }}>
                Raspored <span style={{ color: '#003DA5' }}>Treninga</span>
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.15}>
              <p style={{ color: 'rgba(255,255,255,0.5)', lineHeight: 1.8, marginBottom: '32px' }}>
                Treninzi se održavaju tri puta nedeljno. Svaki termin je podeljen na grupe prema uzrastu, kako bi svaki sportista dobio odgovarajući nivo treninga.
              </p>
            </ScrollReveal>

            {/* Sala info */}
            <ScrollReveal delay={0.2}>
              <div
                style={{
                  background: '#111111',
                  border: '1px solid rgba(255,255,255,0.07)',
                  padding: '24px 28px',
                  marginBottom: '24px',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    top: 0,
                    bottom: 0,
                    width: '3px',
                    background: '#003DA5',
                  }}
                />
                <div
                  style={{
                    fontFamily: "'Oswald', sans-serif",
                    fontSize: '0.7rem',
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    color: '#003DA5',
                    marginBottom: '8px',
                  }}
                >
                  Lokacija Sale
                </div>
                <div
                  style={{
                    fontFamily: "'Oswald', sans-serif",
                    fontSize: '1.1rem',
                    fontWeight: 600,
                    color: 'white',
                    marginBottom: '4px',
                  }}
                >
                  Vojnika Dragana Rodića 1
                </div>
                <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem' }}>
                  Deveti Maj, Niš
                </div>
              </div>
            </ScrollReveal>

            {/* Group legend */}
            <ScrollReveal delay={0.25}>
              <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    background: 'rgba(204,0,0,0.1)',
                    border: '1px solid rgba(204,0,0,0.2)',
                    padding: '10px 18px',
                    flex: 1,
                    minWidth: '140px',
                  }}
                >
                  <span style={{ fontSize: '1.2rem' }}>👦</span>
                  <div>
                    <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: '0.8rem', letterSpacing: '0.08em', color: '#CC0000', textTransform: 'uppercase' }}>Mlađi</div>
                    <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)' }}>do 12 godina</div>
                  </div>
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    background: 'rgba(0,61,165,0.1)',
                    border: '1px solid rgba(0,61,165,0.2)',
                    padding: '10px 18px',
                    flex: 1,
                    minWidth: '140px',
                  }}
                >
                  <span style={{ fontSize: '1.2rem' }}>👨</span>
                  <div>
                    <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: '0.8rem', letterSpacing: '0.08em', color: '#003DA5', textTransform: 'uppercase' }}>Stariji</div>
                    <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)' }}>13+ godina</div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right: Schedule table */}
          <div>
            <ScrollReveal delay={0.1}>
              <div
                style={{
                  background: '#111111',
                  border: '1px solid rgba(255,255,255,0.07)',
                  overflow: 'hidden',
                }}
              >
                {/* Table header */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr 1fr',
                    background: 'linear-gradient(135deg, rgba(204,0,0,0.2), rgba(0,61,165,0.2))',
                    borderBottom: '1px solid rgba(255,255,255,0.08)',
                  }}
                >
                  {['Dan', 'Mlađi', 'Stariji (13+)'].map((h) => (
                    <div
                      key={h}
                      style={{
                        padding: '16px 20px',
                        fontFamily: "'Oswald', sans-serif",
                        fontSize: '0.7rem',
                        letterSpacing: '0.15em',
                        textTransform: 'uppercase',
                        color: 'rgba(255,255,255,0.5)',
                      }}
                    >
                      {h}
                    </div>
                  ))}
                </div>

                {/* Rows */}
                {schedule.map((row, i) => (
                  <div
                    key={row.day}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr 1fr',
                      borderBottom: i < schedule.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none',
                      background: i % 2 === 1 ? 'rgba(255,255,255,0.01)' : 'transparent',
                      transition: 'background 0.2s ease',
                      cursor: 'default',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(204,0,0,0.05)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = i % 2 === 1 ? 'rgba(255,255,255,0.01)' : 'transparent'; }}
                  >
                    <div
                      style={{
                        padding: '20px',
                        fontFamily: "'Oswald', sans-serif",
                        fontSize: '1rem',
                        fontWeight: 600,
                        letterSpacing: '0.05em',
                        textTransform: 'uppercase',
                        color: 'white',
                        borderRight: '1px solid rgba(255,255,255,0.04)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                      }}
                    >
                      <span
                        style={{
                          width: '6px',
                          height: '6px',
                          borderRadius: '50%',
                          background: '#CC0000',
                          flexShrink: 0,
                        }}
                      />
                      {row.day}
                    </div>
                    <div
                      style={{
                        padding: '20px',
                        fontFamily: "'Barlow', sans-serif",
                        fontSize: '0.9rem',
                        color: 'rgba(255,255,255,0.7)',
                        borderRight: '1px solid rgba(255,255,255,0.04)',
                        display: 'flex',
                        alignItems: 'center',
                      }}
                    >
                      {row.young}
                    </div>
                    <div
                      style={{
                        padding: '20px',
                        fontFamily: "'Barlow', sans-serif",
                        fontSize: '0.9rem',
                        color: 'rgba(255,255,255,0.7)',
                        display: 'flex',
                        alignItems: 'center',
                      }}
                    >
                      {row.senior}
                    </div>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            {/* CTA Callout */}
            <ScrollReveal delay={0.2}>
              <div
                style={{
                  marginTop: '24px',
                  background: 'linear-gradient(135deg, rgba(204,0,0,0.12), rgba(0,61,165,0.12))',
                  border: '1px solid rgba(204,0,0,0.25)',
                  padding: '24px 28px',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '2px',
                    background: 'linear-gradient(90deg, #CC0000, #003DA5)',
                  }}
                />
                <p
                  style={{
                    fontFamily: "'Oswald', sans-serif",
                    fontSize: '1rem',
                    fontWeight: 500,
                    color: 'white',
                    lineHeight: 1.6,
                    marginBottom: '16px',
                  }}
                >
                  Zainteresovani za trening?{' '}
                  <span style={{ color: 'rgba(255,255,255,0.6)', fontWeight: 400 }}>
                    Pozovite nas ili dođite na besplatni probni trening!
                  </span>
                </p>
                <a
                  href="tel:0659870708"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '10px',
                    fontFamily: "'Oswald', sans-serif",
                    fontSize: '1.3rem',
                    fontWeight: 700,
                    letterSpacing: '0.05em',
                    color: '#FFD700',
                    textDecoration: 'none',
                    transition: 'color 0.2s ease',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = '#FFF'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = '#FFD700'; }}
                >
                  📞 065 9870 708
                </a>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
