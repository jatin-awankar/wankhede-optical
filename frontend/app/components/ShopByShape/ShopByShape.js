import Link from 'next/link';
import styles from './ShopByShape.module.css';

const shapes = [
  { name: 'Rectangle', svg: <svg viewBox="0 0 80 50"><rect x="5" y="8" width="70" height="34" rx="4" fill="none" stroke="currentColor" strokeWidth="2"/></svg> },
  { name: 'Round', svg: <svg viewBox="0 0 80 50"><circle cx="40" cy="25" r="20" fill="none" stroke="currentColor" strokeWidth="2"/></svg> },
  { name: 'Cat Eye', svg: <svg viewBox="0 0 80 50"><path d="M10 30 C10 15, 30 8, 40 8 C50 8, 70 15, 70 30 C70 40, 55 42, 40 42 C25 42, 10 40, 10 30Z" fill="none" stroke="currentColor" strokeWidth="2"/></svg> },
  { name: 'Aviator', svg: <svg viewBox="0 0 80 50"><path d="M10 18 C10 10, 25 8, 40 10 C55 8, 70 10, 70 18 L68 36 C65 42, 50 44, 40 42 C30 44, 15 42, 12 36Z" fill="none" stroke="currentColor" strokeWidth="2"/></svg> },
  { name: 'Wayfarer', svg: <svg viewBox="0 0 80 50"><path d="M8 12 H72 L68 40 H12Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/></svg> },
  { name: 'Polygon', svg: <svg viewBox="0 0 80 50"><polygon points="40,6 65,18 70,38 40,46 10,38 15,18" fill="none" stroke="currentColor" strokeWidth="2"/></svg> },
  { name: 'Oval', svg: <svg viewBox="0 0 80 50"><ellipse cx="40" cy="25" rx="30" ry="18" fill="none" stroke="currentColor" strokeWidth="2"/></svg> },
  { name: 'Browline', svg: <svg viewBox="0 0 80 50"><path d="M8 16 H72" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round"/><rect x="10" y="16" width="60" height="26" rx="8" fill="none" stroke="currentColor" strokeWidth="1.5"/></svg> },
];

export default function ShopByShape() {
  return (
    <section className={`section ${styles.shapes}`}>
      <div className="container">
        <div className="text-center">
          <span className="section-label">Find Your Style</span>
          <h2 className="section-title">Shop by Frame Shape</h2>
          <p className="section-subtitle">
            Every face is unique. Find the frame shape that complements yours perfectly.
          </p>
        </div>

        <div className={styles.grid}>
          {shapes.map((shape) => (
            <Link key={shape.name} href={`/products?shape=${shape.name.toLowerCase()}`} className={styles.card}>
              <div className={styles.shapeIcon}>
                {shape.svg}
              </div>
              <span className={styles.shapeName}>{shape.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
