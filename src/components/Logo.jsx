export default function Logo({ size = 48 }) {
  return (
    <img
      src="/logo.png"
      alt="Џудо Клуб Тамиш – Ниш"
      width={size}
      height={size * 1.15}
      style={{ objectFit: 'contain', display: 'block' }}
    />
  );
}
