import ScrollReveal from './ScrollReveal';

const coaches = [
  {
    initials: 'MJ',
    name: 'Marko Jovanović',
    title: 'Glavni trener',
    bio: 'Posvećen razvoju mladih džudista u Nišu. Trener sa iskustvom na domaćim i međunarodnim takmičenjima. Kroz rad sa sportistima svih uzrasta, gradi ne samo atletičare, već i ljude pune karaktera i discipline.',
    instagram: 'https://www.instagram.com/_coachmarkec_',
    handle: '@_coachmarkec_',
    gradientFrom: '#CC0000',
    gradientTo: '#003DA5',
  },
  {
    initials: 'IN',
    name: 'Igor Nurkić',
    title: 'Trener',
    bio: 'Iskusan džudo trener i stručnjak, doprinos razvoju džudoa u Nišu kroz rad sa sportistima svih uzrasta. Njegova posvećenost i znanje čine ga nezaobilaznim delom našeg tima.',
    instagram: 'https://www.instagram.com/igornurkic',
    handle: '@igornurkic',
    gradientFrom: '#003DA5',
    gradientTo: '#CC0000',
  },
];

function InstagramIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
    </svg>
  );
}

export default function Treneri() {
  return (
    <section
      id="treneri"
      style={{
        background: '#111111',
        padding: '100px 0 120px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background accent */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(204,0,0,0.04) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* Ghost text */}
      <div
        style={{
          position: 'absolute',
          right: '-2%',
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
        TRENERI
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" style={{ position: 'relative' }}>
        <ScrollReveal>
          <span className="section-tag">Naš tim</span>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <h2 className="section-title" style={{ marginBottom: '12px' }}>
            Stručni <span style={{ color: '#CC0000' }}>treneri</span>
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={0.15}>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.95rem', marginBottom: '60px', maxWidth: '500px' }}>
            Iskusni i posvećeni profesionalci koji svakodnevno rade na razvoju naših sportista.
          </p>
        </ScrollReveal>

        {/* Coach cards grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '32px',
            maxWidth: '800px',
          }}
        >
          {coaches.map((coach, i) => (
            <ScrollReveal key={coach.name} delay={0.1 + i * 0.15}>
              <div
                className="coach-card"
                style={{
                  background: '#1A1A1A',
                  border: '1px solid rgba(255,255,255,0.07)',
                  overflow: 'hidden',
                  position: 'relative',
                }}
              >
                {/* Top accent gradient bar */}
                <div
                  style={{
                    height: '3px',
                    background: `linear-gradient(90deg, ${coach.gradientFrom}, ${coach.gradientTo})`,
                  }}
                />

                {/* Avatar section */}
                <div
                  style={{
                    padding: '40px 32px 28px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    textAlign: 'center',
                  }}
                >
                  {/* Avatar */}
                  <div
                    style={{
                      width: '100px',
                      height: '100px',
                      borderRadius: '50%',
                      background: `linear-gradient(135deg, ${coach.gradientFrom}, ${coach.gradientTo})`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '20px',
                      boxShadow: `0 0 0 3px rgba(255,255,255,0.05), 0 8px 30px ${coach.gradientFrom}30`,
                      position: 'relative',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "'Bebas Neue', sans-serif",
                        fontSize: '2.2rem',
                        color: 'white',
                        letterSpacing: '0.05em',
                      }}
                    >
                      {coach.initials}
                    </span>
                    {/* Belt icon decoration */}
                    <div
                      style={{
                        position: 'absolute',
                        bottom: '-4px',
                        right: '-4px',
                        width: '28px',
                        height: '28px',
                        background: '#FFD700',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '14px',
                        border: '2px solid #1A1A1A',
                      }}
                    >
                      🥋
                    </div>
                  </div>

                  {/* Title badge */}
                  <span
                    style={{
                      background: `${coach.gradientFrom}20`,
                      border: `1px solid ${coach.gradientFrom}40`,
                      color: coach.gradientFrom,
                      fontFamily: "'Oswald', sans-serif",
                      fontSize: '0.7rem',
                      letterSpacing: '0.18em',
                      textTransform: 'uppercase',
                      padding: '4px 14px',
                      borderRadius: '2px',
                      marginBottom: '12px',
                    }}
                  >
                    {coach.title}
                  </span>

                  {/* Name */}
                  <h3
                    style={{
                      fontFamily: "'Oswald', sans-serif",
                      fontSize: '1.5rem',
                      fontWeight: 700,
                      letterSpacing: '0.05em',
                      textTransform: 'uppercase',
                      color: 'white',
                      marginBottom: '16px',
                    }}
                  >
                    {coach.name}
                  </h3>

                  {/* Divider */}
                  <div
                    style={{
                      width: '40px',
                      height: '2px',
                      background: `linear-gradient(90deg, ${coach.gradientFrom}, ${coach.gradientTo})`,
                      marginBottom: '20px',
                    }}
                  />

                  {/* Bio */}
                  <p
                    style={{
                      color: 'rgba(255,255,255,0.55)',
                      fontSize: '0.9rem',
                      lineHeight: 1.75,
                      marginBottom: '28px',
                    }}
                  >
                    {coach.bio}
                  </p>

                  {/* Instagram button */}
                  <a
                    href={coach.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="insta-btn"
                  >
                    <InstagramIcon />
                    {coach.handle}
                  </a>
                </div>
              </div>
            </ScrollReveal>
          ))}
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
          clipPath: 'polygon(0 0, 100% 60%, 100% 100%, 0 100%)',
        }}
      />
    </section>
  );
}
