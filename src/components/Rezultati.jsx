import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import ScrollReveal from './ScrollReveal';

const competitions = [
  { id: 1, name: 'Regionalno Vojvodina JUNIORI', place: 'Stepanovićevo', date: '19.04.2026', p: 9, m: 5, z: 4, g1: 2, g2: 0, g3: 3, p5: 2, p7: 1 },
  { id: 2, name: 'Regionalno Vojvodina S.POLETARCI', place: 'Stepanovićevo', date: '19.04.2026', p: 4, m: 3, z: 1, g1: 1, g2: 1, g3: 2, p5: 0, p7: 0 },
  { id: 3, name: 'ŠAMPIONAT SRBIJE M.DEČACI', place: 'Beograd', date: '18.04.2026', p: 3, m: 1, z: 2, g1: 1, g2: 0, g3: 0, p5: 0, p7: 1 },
  { id: 4, name: 'Dragan Ciganović - Ciga 2026', place: 'Kikinda', date: '05.04.2026', p: 6, m: 5, z: 1, g1: 1, g2: 0, g3: 2, p5: 1, p7: 1 },
  { id: 5, name: 'Regionalno Vojvodina M.DEČACI', place: 'Stepanovićevo', date: '04.04.2026', p: 7, m: 5, z: 2, g1: 1, g2: 1, g3: 1, p5: 0, p7: 1 },
  { id: 6, name: 'Trofej Beograda 2026 II dan', place: 'Beograd', date: '29.03.2026', p: 5, m: 4, z: 1, g1: 0, g2: 0, g3: 0, p5: 0, p7: 0 },
  { id: 7, name: 'Trofej Beograda 2026 I dan', place: 'Beograd', date: '28.03.2026', p: 9, m: 7, z: 2, g1: 0, g2: 2, g3: 1, p5: 1, p7: 1 },
  { id: 8, name: 'Nenad Cvetković - Cvele 2026', place: 'Niš', date: '14.03.2026', p: 6, m: 2, z: 4, g1: 2, g2: 0, g3: 1, p5: 1, p7: 0 },
  { id: 9, name: 'Trofej Niša 2026 II dan', place: 'Niš', date: '08.03.2026', p: 3, m: 1, z: 2, g1: 1, g2: 0, g3: 0, p5: 0, p7: 0 },
  { id: 10, name: 'Trofej Niša 2026', place: 'Niš', date: '07.03.2026', p: 4, m: 2, z: 2, g1: 0, g2: 0, g3: 0, p5: 0, p7: 1 },
  { id: 11, name: '8. mart 2026', place: 'Zrenjanin', date: '22.02.2026', p: 13, m: 9, z: 4, g1: 0, g2: 1, g3: 1, p5: 1, p7: 2 },
  { id: 12, name: 'Kup Trudbenik Kortega 2026', place: 'Beograd', date: '08.02.2026', p: 9, m: 6, z: 3, g1: 1, g2: 2, g3: 1, p5: 3, p7: 0 },
  { id: 13, name: 'ŠAMPIONAT SRBIJE KADETI', place: 'Beograd', date: '07.02.2026', p: 6, m: 3, z: 3, g1: 1, g2: 0, g3: 3, p5: 1, p7: 0 },
  { id: 14, name: 'Regionalno Vojvodina KADETI', place: 'Stepanovićevo', date: '01.02.2026', p: 8, m: 5, z: 3, g1: 1, g2: 2, g3: 3, p5: 0, p7: 0 },
  { id: 15, name: 'Pobednik Pirota 2026', place: 'Pirot', date: '24.01.2026', p: 15, m: 10, z: 5, g1: 2, g2: 3, g3: 4, p5: 0, p7: 1 },
];

const counters = [
  { value: 14, label: 'Zlatnih medalja', icon: '🥇', color: '#FFD700' },
  { value: 12, label: 'Srebrnih medalja', icon: '🥈', color: '#C0C0C0' },
  { value: 22, label: 'Bronzanih medalja', icon: '🥉', color: '#CD7F32' },
  { value: 48, label: 'Ukupno medalja u 2026.', icon: '🏅', color: '#FFD700' },
  { value: 15, label: 'Takmičenja', icon: '🏟️', color: 'rgba(255,255,255,0.7)' },
  { value: 2, label: 'Šampionata Srbije', icon: '🇷🇸', color: '#CC0000' },
];

function AnimatedCounter({ target, duration = 1800 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target, duration]);

  return (
    <span ref={ref}>
      {count}
    </span>
  );
}

export default function Rezultati() {
  const totals = {
    p: competitions.reduce((a, c) => a + c.p, 0),
    m: competitions.reduce((a, c) => a + c.m, 0),
    z: competitions.reduce((a, c) => a + c.z, 0),
    g1: competitions.reduce((a, c) => a + c.g1, 0),
    g2: competitions.reduce((a, c) => a + c.g2, 0),
    g3: competitions.reduce((a, c) => a + c.g3, 0),
    p5: competitions.reduce((a, c) => a + c.p5, 0),
    p7: competitions.reduce((a, c) => a + c.p7, 0),
  };

  return (
    <section
      id="rezultati"
      style={{
        background: '#0D0D0D',
        padding: '100px 0 120px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* BG accent */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '3px',
          background: 'linear-gradient(90deg, #CC0000 0%, #FFD700 35%, #003DA5 70%, #CC0000 100%)',
        }}
      />

      {/* Ghost text */}
      <div
        style={{
          position: 'absolute',
          left: '-3%',
          top: '10%',
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: 'clamp(80px, 16vw, 200px)',
          color: 'rgba(255,255,255,0.018)',
          letterSpacing: '0.05em',
          userSelect: 'none',
          pointerEvents: 'none',
          lineHeight: 1,
        }}
      >
        2026
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" style={{ position: 'relative' }}>
        <ScrollReveal>
          <span className="section-tag">Sezona 2026</span>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <h2 className="section-title" style={{ marginBottom: '12px' }}>
            Rezultati & <span style={{ color: '#CC0000' }}>Dostignuća</span>
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={0.15}>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.95rem', marginBottom: '60px', maxWidth: '500px' }}>
            Sva takmičenja u sezoni 2026. — medalje, plasmani i nastup naših sportista.
          </p>
        </ScrollReveal>

        {/* Table */}
        <ScrollReveal delay={0.2}>
          <div
            className="table-container"
            style={{
              background: '#111111',
              border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: '2px',
              marginBottom: '72px',
            }}
          >
            <table
              className="results-table"
              style={{ width: '100%', borderCollapse: 'collapse' }}
            >
              <thead>
                <tr>
                  {['#', 'Takmičenje', 'Mesto', 'Datum', 'P', 'M', 'Ž', '🥇', '🥈', '🥉', '5.', '7.'].map((h) => (
                    <th key={h} style={{ textAlign: h === 'Takmičenje' ? 'left' : 'center' }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {competitions.map((c) => (
                  <tr key={c.id}>
                    <td style={{ textAlign: 'center', color: 'rgba(255,255,255,0.3)', fontFamily: "'Oswald', sans-serif" }}>
                      {c.id}
                    </td>
                    <td style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 500, letterSpacing: '0.03em', minWidth: '200px' }}>
                      {c.name}
                    </td>
                    <td style={{ color: 'rgba(255,255,255,0.5)', textAlign: 'center' }}>{c.place}</td>
                    <td style={{ color: 'rgba(255,255,255,0.4)', textAlign: 'center', fontSize: '0.78rem' }}>{c.date}</td>
                    <td style={{ textAlign: 'center', fontFamily: "'Oswald', sans-serif", fontWeight: 600 }}>{c.p}</td>
                    <td style={{ textAlign: 'center', color: 'rgba(255,255,255,0.6)' }}>{c.m}</td>
                    <td style={{ textAlign: 'center', color: 'rgba(255,255,255,0.6)' }}>{c.z}</td>
                    <td style={{ textAlign: 'center' }}>
                      {c.g1 > 0 && (
                        <span style={{ color: '#FFD700', fontWeight: 700, fontFamily: "'Oswald', sans-serif" }}>
                          {c.g1}
                        </span>
                      )}
                      {c.g1 === 0 && <span style={{ color: 'rgba(255,255,255,0.2)' }}>—</span>}
                    </td>
                    <td style={{ textAlign: 'center' }}>
                      {c.g2 > 0 && (
                        <span style={{ color: '#C0C0C0', fontWeight: 700, fontFamily: "'Oswald', sans-serif" }}>
                          {c.g2}
                        </span>
                      )}
                      {c.g2 === 0 && <span style={{ color: 'rgba(255,255,255,0.2)' }}>—</span>}
                    </td>
                    <td style={{ textAlign: 'center' }}>
                      {c.g3 > 0 && (
                        <span style={{ color: '#CD7F32', fontWeight: 700, fontFamily: "'Oswald', sans-serif" }}>
                          {c.g3}
                        </span>
                      )}
                      {c.g3 === 0 && <span style={{ color: 'rgba(255,255,255,0.2)' }}>—</span>}
                    </td>
                    <td style={{ textAlign: 'center', color: 'rgba(255,255,255,0.4)' }}>{c.p5 > 0 ? c.p5 : '—'}</td>
                    <td style={{ textAlign: 'center', color: 'rgba(255,255,255,0.4)' }}>{c.p7 > 0 ? c.p7 : '—'}</td>
                  </tr>
                ))}

                {/* Totals row */}
                <tr
                  style={{
                    background: 'linear-gradient(135deg, rgba(204,0,0,0.15), rgba(0,61,165,0.15))',
                    borderTop: '2px solid rgba(255,215,0,0.2)',
                  }}
                >
                  <td />
                  <td
                    colSpan={2}
                    style={{
                      fontFamily: "'Oswald', sans-serif",
                      fontWeight: 700,
                      fontSize: '0.85rem',
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      color: '#FFD700',
                      padding: '14px 10px',
                    }}
                  >
                    UKUPNO — 15 takmičenja
                  </td>
                  <td />
                  <td style={{ textAlign: 'center', fontFamily: "'Oswald', sans-serif", fontWeight: 700, color: 'white' }}>{totals.p}</td>
                  <td style={{ textAlign: 'center', fontFamily: "'Oswald', sans-serif", fontWeight: 700, color: 'white' }}>{totals.m}</td>
                  <td style={{ textAlign: 'center', fontFamily: "'Oswald', sans-serif", fontWeight: 700, color: 'white' }}>{totals.z}</td>
                  <td style={{ textAlign: 'center', fontFamily: "'Oswald', sans-serif", fontWeight: 800, color: '#FFD700', fontSize: '1rem' }}>{totals.g1}</td>
                  <td style={{ textAlign: 'center', fontFamily: "'Oswald', sans-serif", fontWeight: 800, color: '#C0C0C0', fontSize: '1rem' }}>{totals.g2}</td>
                  <td style={{ textAlign: 'center', fontFamily: "'Oswald', sans-serif", fontWeight: 800, color: '#CD7F32', fontSize: '1rem' }}>{totals.g3}</td>
                  <td style={{ textAlign: 'center', fontFamily: "'Oswald', sans-serif", fontWeight: 700, color: 'white' }}>{totals.p5}</td>
                  <td style={{ textAlign: 'center', fontFamily: "'Oswald', sans-serif", fontWeight: 700, color: 'white' }}>{totals.p7}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </ScrollReveal>

        {/* Counter cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
            gap: '16px',
          }}
        >
          {counters.map((counter, i) => (
            <ScrollReveal key={counter.label} delay={i * 0.07}>
              <div
                style={{
                  background: '#111111',
                  border: '1px solid rgba(255,255,255,0.07)',
                  padding: '28px 20px',
                  textAlign: 'center',
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'border-color 0.3s ease, transform 0.3s ease',
                  cursor: 'default',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = counter.color + '50';
                  e.currentTarget.style.transform = 'translateY(-4px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '2px',
                    background: counter.color,
                    opacity: 0.7,
                  }}
                />
                <div style={{ fontSize: '1.8rem', marginBottom: '8px' }}>{counter.icon}</div>
                <div
                  style={{
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: '2.8rem',
                    lineHeight: 1,
                    color: counter.color,
                    marginBottom: '8px',
                    textShadow: `0 0 20px ${counter.color}40`,
                  }}
                >
                  <AnimatedCounter target={counter.value} />
                </div>
                <div
                  style={{
                    fontFamily: "'Oswald', sans-serif",
                    fontSize: '0.7rem',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: 'rgba(255,255,255,0.4)',
                    lineHeight: 1.4,
                  }}
                >
                  {counter.label}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
