import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

export default function ScrollReveal({
  children,
  delay = 0,
  duration = 0.7,
  y = 40,
  className = '',
  style = {},
  once = true,
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}
