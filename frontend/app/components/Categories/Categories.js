'use client';

import Link from 'next/link';
import styles from './Categories.module.css';

const categories = [
  {
    title: 'Eyeglasses',
    subtitle: 'Prescription & fashion frames',
    count: '200+',
    href: '/products?category=eyeglasses',
    icon: (
      <svg viewBox="0 0 80 40" fill="none" stroke="currentColor" strokeWidth="2">
        <ellipse cx="22" cy="22" rx="18" ry="16"/>
        <ellipse cx="58" cy="22" rx="18" ry="16"/>
        <path d="M40 16c-2-4-4-6-4-6"/>
        <path d="M40 16c2-4 4-6 4-6"/>
        <path d="M4 18c-2-2-3-4-3-4"/>
        <path d="M76 18c2-2 3-4 3-4"/>
      </svg>
    ),
    gradient: 'linear-gradient(135deg, #F8F6F0 0%, #EDE8DC 100%)',
  },
  {
    title: 'Sunglasses',
    subtitle: 'UV protection with style',
    count: '150+',
    href: '/products?category=sunglasses',
    icon: (
      <svg viewBox="0 0 80 40" fill="none" stroke="currentColor" strokeWidth="2">
        <ellipse cx="22" cy="22" rx="18" ry="16" fill="rgba(26,26,46,0.1)"/>
        <ellipse cx="58" cy="22" rx="18" ry="16" fill="rgba(26,26,46,0.1)"/>
        <path d="M40 16c-2-4-4-6-4-6"/>
        <path d="M40 16c2-4 4-6 4-6"/>
        <path d="M4 18c-2-2-3-4-3-4"/>
        <path d="M76 18c2-2 3-4 3-4"/>
      </svg>
    ),
    gradient: 'linear-gradient(135deg, #F0F3F8 0%, #DCE4ED 100%)',
  },
  {
    title: 'Contact Lenses',
    subtitle: 'Daily, monthly & colored',
    count: '50+',
    href: '/products?category=contact-lenses',
    icon: (
      <svg viewBox="0 0 60 60" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="30" cy="30" r="26"/>
        <circle cx="30" cy="30" r="14"/>
        <circle cx="30" cy="30" r="6"/>
      </svg>
    ),
    gradient: 'linear-gradient(135deg, #F0F8F4 0%, #DCEDe4 100%)',
  },
];

export default function Categories() {
  return (
    <section className={`section ${styles.categories}`}>
      <div className="container">
        <div className="text-center">
          <span className="section-label">Our Collection</span>
          <h2 className="section-title">Shop by Category</h2>
          <p className="section-subtitle">
            Find the perfect eyewear for every need — from prescription glasses to stylish sunglasses.
          </p>
        </div>

        <div className={styles.grid}>
          {categories.map((cat, i) => (
            <Link key={cat.title} href={cat.href} className={styles.card} style={{ '--card-bg': cat.gradient, animationDelay: `${i * 0.1}s` }}>
              <div className={styles.cardIcon}>
                {cat.icon}
              </div>
              <div className={styles.cardContent}>
                <h3 className={styles.cardTitle}>{cat.title}</h3>
                <p className={styles.cardSubtitle}>{cat.subtitle}</p>
                <div className={styles.cardFooter}>
                  <span className={styles.cardCount}>{cat.count} products</span>
                  <span className={styles.cardArrow}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
                    </svg>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
