import Logo from './Logo';

const quickLinks = [
  { label: 'Početna', href: '#pocetna' },
  { label: 'O nama', href: '#onama' },
  { label: 'Rezultati', href: '#rezultati' },
  { label: 'Treneri', href: '#treneri' },
  { label: 'Treninzi', href: '#treninzi' },
  { label: 'Kontakt', href: '#kontakt' },
];

function InstagramIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
    </svg>
  );
}

export default function Footer() {
  return (
    <footer
      style={{
        background: '#0A0A0A',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Top gradient line */}
      <div
        style={{
          height: '2px',
          background: 'linear-gradient(90deg, #CC0000 0%, #FFD700 35%, #003DA5 70%, transparent 100%)',
        }}
      />

      {/* Ghost watermark */}
      <div
        style={{
          position: 'absolute',
          right: '-5%',
          bottom: '-10%',
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: 'clamp(100px, 20vw, 300px)',
          color: 'rgba(255,255,255,0.012)',
          letterSpacing: '0.05em',
          userSelect: 'none',
          pointerEvents: 'none',
          lineHeight: 1,
        }}
      >
        JK
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" style={{ position: 'relative' }}>
        {/* Main footer content */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '48px',
            padding: '64px 0 48px',
          }}
        >
          {/* Brand */}
          <div style={{ gridColumn: 'span 1' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '20px' }}>
              <Logo size={52} />
              <div>
                <div
                  style={{
                    fontFamily: "'Oswald', sans-serif",
                    fontSize: '1rem',
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: 'white',
                    lineHeight: 1.2,
                  }}
                >
                  Judo Klub<br />Tamiš – Niš
                </div>
              </div>
            </div>
            <p
              style={{
                color: 'rgba(255,255,255,0.35)',
                fontSize: '0.85rem',
                lineHeight: 1.7,
                maxWidth: '220px',
              }}
            >
              Filijala Judo Kluba Tamiš u Nišu. Razvijamo džudiste i gradimo karaktere od 2020.
            </p>

            {/* Values */}
            <div style={{ display: 'flex', gap: '12px', marginTop: '20px', flexWrap: 'wrap' }}>
              {['Snaga', 'Disciplina', 'Čast'].map((v) => (
                <span
                  key={v}
                  style={{
                    fontFamily: "'Oswald', sans-serif",
                    fontSize: '0.65rem',
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    color: 'rgba(255,255,255,0.3)',
                    borderBottom: '1px solid rgba(255,255,255,0.12)',
                    paddingBottom: '2px',
                  }}
                >
                  {v}
                </span>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              style={{
                fontFamily: "'Oswald', sans-serif",
                fontSize: '0.75rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: '#CC0000',
                marginBottom: '20px',
              }}
            >
              Brzi linkovi
            </h4>
            <nav style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {quickLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  style={{
                    fontFamily: "'Oswald', sans-serif",
                    fontSize: '0.9rem',
                    fontWeight: 500,
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    color: 'rgba(255,255,255,0.45)',
                    textDecoration: 'none',
                    transition: 'color 0.2s ease, padding-left 0.2s ease',
                    paddingLeft: '0',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = 'white';
                    e.currentTarget.style.paddingLeft = '8px';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'rgba(255,255,255,0.45)';
                    e.currentTarget.style.paddingLeft = '0';
                  }}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Treneri / Instagram */}
          <div>
            <h4
              style={{
                fontFamily: "'Oswald', sans-serif",
                fontSize: '0.75rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: '#003DA5',
                marginBottom: '20px',
              }}
            >
              Pratite trenere
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { name: 'Marko Jovanović', handle: '@_coachmarkec_', url: 'https://www.instagram.com/_coachmarkec_' },
                { name: 'Igor Nurkić', handle: '@igornurkic', url: 'https://www.instagram.com/igornurkic' },
              ].map((coach) => (
                <a
                  key={coach.handle}
                  href={coach.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.06)',
                    padding: '12px 16px',
                    textDecoration: 'none',
                    transition: 'border-color 0.2s ease, background 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(225,48,108,0.4)';
                    e.currentTarget.style.background = 'rgba(225,48,108,0.05)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)';
                    e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
                  }}
                >
                  <div
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, #833ab4, #fd1d1d)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      flexShrink: 0,
                    }}
                  >
                    <InstagramIcon />
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: "'Oswald', sans-serif",
                        fontSize: '0.8rem',
                        fontWeight: 600,
                        color: 'white',
                        letterSpacing: '0.03em',
                      }}
                    >
                      {coach.name}
                    </div>
                    <div
                      style={{
                        fontSize: '0.72rem',
                        color: 'rgba(255,255,255,0.35)',
                      }}
                    >
                      {coach.handle}
                    </div>
                  </div>
                </a>
              ))}
            </div>

            {/* Contact */}
            <div style={{ marginTop: '24px' }}>
              <h4
                style={{
                  fontFamily: "'Oswald', sans-serif",
                  fontSize: '0.75rem',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'rgba(255,255,255,0.3)',
                  marginBottom: '12px',
                }}
              >
                Kontakt
              </h4>
              <a
                href="tel:0659870708"
                style={{
                  fontFamily: "'Oswald', sans-serif",
                  fontSize: '1rem',
                  fontWeight: 600,
                  color: '#FFD700',
                  textDecoration: 'none',
                  letterSpacing: '0.05em',
                  display: 'block',
                  marginBottom: '8px',
                  transition: 'color 0.2s ease',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.color = 'white'; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = '#FFD700'; }}
              >
                065 9870 708
              </a>
              <div style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.8rem', lineHeight: 1.6 }}>
                Vojnika Dragana Rodića 1<br />
                Deveti Maj, Niš
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            borderTop: '1px solid rgba(255,255,255,0.06)',
            padding: '24px 0',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '12px',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <p
            style={{
              fontFamily: "'Barlow', sans-serif",
              fontSize: '0.8rem',
              color: 'rgba(255,255,255,0.25)',
              letterSpacing: '0.03em',
            }}
          >
            © 2026 Judo Klub Tamiš – Niš. Sva prava zadržana.
          </p>
          <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
            <span
              style={{
                width: '12px',
                height: '8px',
                background: '#CC0000',
                display: 'inline-block',
                borderRadius: '1px',
              }}
            />
            <span
              style={{
                width: '12px',
                height: '8px',
                background: '#0D0D0D',
                display: 'inline-block',
                borderRadius: '1px',
              }}
            />
            <span
              style={{
                width: '12px',
                height: '8px',
                background: '#003DA5',
                display: 'inline-block',
                borderRadius: '1px',
              }}
            />
            <span
              style={{
                fontFamily: "'Oswald', sans-serif",
                fontSize: '0.65rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.2)',
                marginLeft: '8px',
              }}
            >
              Niš, Srbija
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
