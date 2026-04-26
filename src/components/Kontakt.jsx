import { useState } from 'react';
import emailjs from '@emailjs/browser';
import ScrollReveal from './ScrollReveal';

const EMAILJS_SERVICE  = 'service_lejprnp';
const EMAILJS_TEMPLATE = 'template_x70d62l';
const EMAILJS_KEY      = 'FWSZBuhdCiB52TZ14';

function MapPinIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
      <circle cx="12" cy="10" r="3"/>
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.25h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
    </svg>
  );
}

const contactInfo = [
  {
    icon: <MapPinIcon />,
    label: 'Adresa',
    value: 'Vojnika Dragana Rodića 1, Deveti Maj, Niš',
    link: null,
    color: '#CC0000',
  },
  {
    icon: <PhoneIcon />,
    label: 'Telefon',
    value: '065 9870 708',
    link: 'tel:0659870708',
    color: '#003DA5',
  },
  {
    icon: <InstagramIcon />,
    label: 'Instagram',
    value: '@_coachmarkec_ i @igornurkic',
    link: null,
    color: '#E1306C',
  },
];

export default function Kontakt() {
  const [form, setForm] = useState({ ime: '', kontakt: '', poruka: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      await emailjs.send(
        EMAILJS_SERVICE,
        EMAILJS_TEMPLATE,
        { ime: form.ime, kontakt: form.kontakt, poruka: form.poruka },
        EMAILJS_KEY
      );
      setStatus('success');
      setForm({ ime: '', kontakt: '', poruka: '' });
    } catch {
      setStatus('error');
    }
  };

  return (
    <section
      id="kontakt"
      style={{
        background: '#111111',
        padding: '100px 0 0',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Top diagonal from previous section */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '60px',
          background: '#0D0D0D',
          clipPath: 'polygon(0 0, 100% 0, 100% 40%, 0 100%)',
        }}
      />

      {/* BG grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
          pointerEvents: 'none',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" style={{ position: 'relative' }}>
        <ScrollReveal>
          <span className="section-tag">Kontaktirajte nas</span>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <h2 className="section-title" style={{ marginBottom: '12px' }}>
            Pridruži se <span style={{ color: '#CC0000' }}>timu</span>
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={0.15}>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.95rem', marginBottom: '60px', maxWidth: '500px' }}>
            Imaš pitanja ili želiš da se prijaviš? Javi nam se — jedino što trebaš je volja!
          </p>
        </ScrollReveal>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '48px',
            marginBottom: '0',
          }}
        >
          {/* Contact info + map */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {contactInfo.map((info, i) => (
              <ScrollReveal key={info.label} delay={0.1 + i * 0.1}>
                <div
                  style={{
                    background: '#1A1A1A',
                    border: '1px solid rgba(255,255,255,0.06)',
                    padding: '20px 24px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px',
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
                      background: info.color,
                    }}
                  />
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '4px',
                      background: `${info.color}18`,
                      border: `1px solid ${info.color}30`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: info.color,
                      flexShrink: 0,
                    }}
                  >
                    {info.icon}
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: "'Oswald', sans-serif",
                        fontSize: '0.65rem',
                        letterSpacing: '0.18em',
                        textTransform: 'uppercase',
                        color: 'rgba(255,255,255,0.35)',
                        marginBottom: '4px',
                      }}
                    >
                      {info.label}
                    </div>
                    {info.link ? (
                      <a
                        href={info.link}
                        style={{
                          fontFamily: "'Oswald', sans-serif",
                          fontSize: '1.05rem',
                          fontWeight: 600,
                          color: 'white',
                          textDecoration: 'none',
                          letterSpacing: '0.03em',
                          transition: 'color 0.2s ease',
                        }}
                        onMouseEnter={(e) => { e.currentTarget.style.color = info.color; }}
                        onMouseLeave={(e) => { e.currentTarget.style.color = 'white'; }}
                      >
                        {info.value}
                      </a>
                    ) : (
                      <div
                        style={{
                          fontFamily: "'Oswald', sans-serif",
                          fontSize: '1rem',
                          fontWeight: 500,
                          color: 'white',
                          letterSpacing: '0.03em',
                        }}
                      >
                        {info.value}
                      </div>
                    )}
                  </div>
                </div>
              </ScrollReveal>
            ))}

            {/* Map */}
            <ScrollReveal delay={0.4}>
              <div className="map-container" style={{ height: '260px' }}>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2906.4!2d21.893!3d43.3209!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4755b0cba3bdb591%3A0x36b3e77c1ff47b13!2sVojnika%20Dragana%20Rodi%C4%87a%201%2C%20Ni%C5%A1!5e0!3m2!1ssr!2srs!4v1700000000000!5m2!1ssr!2srs"
                  title="Lokacija Judo Kluba Tamiš – Niš"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </ScrollReveal>
          </div>

          {/* Contact form */}
          <ScrollReveal delay={0.2}>
            <div
              style={{
                background: '#1A1A1A',
                border: '1px solid rgba(255,255,255,0.07)',
                padding: '40px',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Top accent */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '3px',
                  background: 'linear-gradient(90deg, #CC0000, #003DA5)',
                }}
              />

              <h3
                style={{
                  fontFamily: "'Oswald', sans-serif",
                  fontSize: '1.4rem',
                  fontWeight: 700,
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                  color: 'white',
                  marginBottom: '8px',
                }}
              >
                Pošalji poruku
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.88rem', marginBottom: '32px' }}>
                Odgovorimo u roku od 24 sata.
              </p>

              {status === 'success' ? (
                <div
                  style={{
                    background: 'rgba(0,200,100,0.1)',
                    border: '1px solid rgba(0,200,100,0.3)',
                    padding: '32px',
                    textAlign: 'center',
                  }}
                >
                  <div style={{ fontSize: '2.5rem', marginBottom: '16px' }}>✅</div>
                  <h4
                    style={{
                      fontFamily: "'Oswald', sans-serif",
                      fontSize: '1.2rem',
                      fontWeight: 600,
                      color: 'white',
                      letterSpacing: '0.05em',
                      marginBottom: '8px',
                    }}
                  >
                    Poruka poslata!
                  </h4>
                  <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem' }}>
                    Hvala na interesovanju. Javićemo vam se uskoro!
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div>
                    <label
                      style={{
                        display: 'block',
                        fontFamily: "'Oswald', sans-serif",
                        fontSize: '0.7rem',
                        letterSpacing: '0.18em',
                        textTransform: 'uppercase',
                        color: 'rgba(255,255,255,0.4)',
                        marginBottom: '8px',
                      }}
                    >
                      Ime i prezime
                    </label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Vaše ime..."
                      value={form.ime}
                      onChange={(e) => setForm({ ...form, ime: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label
                      style={{
                        display: 'block',
                        fontFamily: "'Oswald', sans-serif",
                        fontSize: '0.7rem',
                        letterSpacing: '0.18em',
                        textTransform: 'uppercase',
                        color: 'rgba(255,255,255,0.4)',
                        marginBottom: '8px',
                      }}
                    >
                      Telefon / Email
                    </label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Vaš kontakt..."
                      value={form.kontakt}
                      onChange={(e) => setForm({ ...form, kontakt: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label
                      style={{
                        display: 'block',
                        fontFamily: "'Oswald', sans-serif",
                        fontSize: '0.7rem',
                        letterSpacing: '0.18em',
                        textTransform: 'uppercase',
                        color: 'rgba(255,255,255,0.4)',
                        marginBottom: '8px',
                      }}
                    >
                      Poruka
                    </label>
                    <textarea
                      className="form-input"
                      placeholder="Napišite vašu poruku..."
                      value={form.poruka}
                      onChange={(e) => setForm({ ...form, poruka: e.target.value })}
                      required
                    />
                  </div>
                  {status === 'error' && (
                    <p style={{ color: '#ff6b6b', fontSize: '0.88rem', marginBottom: '8px' }}>
                      Greška pri slanju. Pokušajte ponovo ili nas pozovite direktno.
                    </p>
                  )}
                  <button
                    type="submit"
                    className="btn-primary"
                    style={{ width: '100%', marginTop: '8px', opacity: status === 'sending' ? 0.6 : 1 }}
                    disabled={status === 'sending'}
                  >
                    {status === 'sending' ? 'Slanje...' : 'Pošalji poruku'}
                  </button>
                </form>
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
