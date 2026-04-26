import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from './Logo';

const links = [
  { label: 'Početna', href: '#pocetna' },
  { label: 'O nama', href: '#onama' },
  { label: 'Rezultati', href: '#rezultati' },
  { label: 'Treneri', href: '#treneri' },
  { label: 'Treninzi', href: '#treninzi' },
  { label: 'Kontakt', href: '#kontakt' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const handleNavClick = (href) => {
    setOpen(false);
    setActive(href);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'glass shadow-2xl' : 'bg-transparent'
        }`}
        style={{ fontFamily: "'Oswald', sans-serif" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <a
              href="#pocetna"
              className="flex items-center gap-3 group"
              onClick={() => handleNavClick('#pocetna')}
            >
              <div className="flex-shrink-0 transition-transform duration-300 group-hover:scale-105">
                <Logo size={44} />
              </div>
              <div className="hidden sm:block leading-tight">
                <div
                  className="text-white font-bold tracking-wider"
                  style={{
                    fontFamily: "'Oswald', sans-serif",
                    fontSize: '0.95rem',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                  }}
                >
                  Judo Klub Tamiš
                </div>
                <div
                  className="tracking-widest"
                  style={{
                    fontFamily: "'Oswald', sans-serif",
                    fontSize: '0.68rem',
                    letterSpacing: '0.22em',
                    textTransform: 'uppercase',
                    color: '#CC0000',
                  }}
                >
                  Niš — Filijala
                </div>
              </div>
            </a>

            {/* Desktop Links */}
            <div className="hidden lg:flex items-center gap-3">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="relative px-5 py-2 group"
                  style={{
                    fontFamily: "'Oswald', sans-serif",
                    fontSize: '0.9rem',
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: active === link.href ? 'white' : 'rgba(255,255,255,0.65)',
                    textDecoration: 'none',
                    transition: 'color 0.3s ease',
                    fontWeight: 500,
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = 'white'; }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = active === link.href
                      ? 'white'
                      : 'rgba(255,255,255,0.65)';
                  }}
                >
                  {link.label}
                  <span
                    className="absolute bottom-0 left-4 right-4 h-0.5 bg-red-600 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                    style={{ background: '#CC0000', display: 'block' }}
                  />
                </a>
              ))}
              <a
                href="#kontakt"
                className="btn-primary ml-4"
                style={{ fontSize: '0.8rem', padding: '10px 24px' }}
                onClick={() => handleNavClick('#kontakt')}
              >
                Pridruži se
              </a>
            </div>

            {/* Hamburger */}
            <button
              className="lg:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5 relative z-50"
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
            >
              <span
                className="block w-6 h-0.5 bg-white transition-all duration-300"
                style={{
                  transform: open ? 'translateY(5px) rotate(45deg)' : '',
                }}
              />
              <span
                className="block w-6 h-0.5 bg-white transition-all duration-300"
                style={{ opacity: open ? 0 : 1, transform: open ? 'scaleX(0)' : '' }}
              />
              <span
                className="block w-6 h-0.5 bg-white transition-all duration-300"
                style={{
                  transform: open ? 'translateY(-5px) rotate(-45deg)' : '',
                }}
              />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col"
            style={{ background: 'rgba(13,13,13,0.97)', backdropFilter: 'blur(20px)' }}
          >
            {/* Diagonal accent */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '4px',
                background: 'linear-gradient(90deg, #CC0000 50%, #003DA5 50%)',
              }}
            />
            <div className="flex flex-col items-center justify-center flex-1 gap-2 pt-20">
              {links.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => handleNavClick(link.href)}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 40 }}
                  transition={{ delay: i * 0.06, duration: 0.35 }}
                  style={{
                    fontFamily: "'Oswald', sans-serif",
                    fontSize: '2.2rem',
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: 'white',
                    textDecoration: 'none',
                    padding: '8px 32px',
                    position: 'relative',
                  }}
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href="#kontakt"
                className="btn-primary mt-8"
                onClick={() => handleNavClick('#kontakt')}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ delay: 0.42, duration: 0.35 }}
              >
                Pridruži se
              </motion.a>
            </div>
            <div className="pb-8 text-center" style={{ color: 'rgba(255,255,255,0.2)', fontSize: '0.75rem', letterSpacing: '0.15em', fontFamily: "'Oswald', sans-serif" }}>
              ЏУДО КЛУБ ТАМИШ — НИШ
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
