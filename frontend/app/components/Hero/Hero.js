'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './Hero.module.css';

const slides = [
  {
    title: 'Clarity You\nCan Trust',
    subtitle: 'Premium eyewear crafted for comfort, style, and crystal-clear vision.',
    cta: 'Explore Collection',
    ctaLink: '/products',
    accent: 'Since 1995 — Arvi\'s Trusted Optical',
  },
  {
    title: 'Free Eye\nTesting',
    subtitle: 'Get your eyes tested by experts — every Saturday & Sunday at our store.',
    cta: 'Book Appointment',
    ctaLink: '/contact',
    accent: 'Walk-in or Book Online',
  },
  {
    title: 'Find Your\nPerfect Frame',
    subtitle: 'From classic rectangles to trendy cat-eyes. 500+ frames to choose from.',
    cta: 'Shop Eyeglasses',
    ctaLink: '/products?category=eyeglasses',
    accent: 'New Collection Available',
  },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
        setIsAnimating(false);
      }, 300);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index) => {
    if (index === currentSlide) return;
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentSlide(index);
      setIsAnimating(false);
    }, 300);
  };

  const slide = slides[currentSlide];

  return (
    <section className={styles.hero}>
      {/* Background decorative elements */}
      <div className={styles.bgDecor}>
        <div className={styles.circle1}></div>
        <div className={styles.circle2}></div>
        <div className={styles.gridPattern}></div>
      </div>

      <div className={`container ${styles.heroInner}`}>
        <div className={styles.content}>
          <div className={`${styles.contentInner} ${isAnimating ? styles.fadeOut : styles.fadeIn}`}>
            <span className={styles.accent}>{slide.accent}</span>
            <h1 className={styles.title}>{slide.title}</h1>
            <p className={styles.subtitle}>{slide.subtitle}</p>
            <div className={styles.actions}>
              <Link href={slide.ctaLink} className="btn btn--accent btn--lg">
                {slide.cta}
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m9 18 6-6-6-6"/>
                </svg>
              </Link>
              <a href="https://wa.me/919422906969?text=Hi!%20I'm%20interested%20in%20your%20eyewear%20collection." className="btn btn--whatsapp" target="_blank" rel="noopener noreferrer">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Chat with Us
              </a>
            </div>
          </div>

          {/* Slide Indicators */}
          <div className={styles.indicators}>
            {slides.map((_, index) => (
              <button
                key={index}
                className={`${styles.indicator} ${index === currentSlide ? styles.active : ''}`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
              >
                <span className={styles.indicatorFill}></span>
              </button>
            ))}
          </div>
        </div>

        {/* Right side — Decorative Glasses Visual */}
        <div className={styles.visual}>
          <div className={styles.glassesFrame}>
            <div className={styles.lensLeft}></div>
            <div className={styles.bridge}></div>
            <div className={styles.lensRight}></div>
            <div className={styles.templeLeft}></div>
            <div className={styles.templeRight}></div>
          </div>
          <div className={styles.floatingBadge}>
            <span className={styles.badgeNumber}>500+</span>
            <span className={styles.badgeText}>Frames</span>
          </div>
          <div className={styles.floatingBadge2}>
            <span className={styles.badgeNumber}>₹</span>
            <span className={styles.badgeText}>Best Prices</span>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className={styles.scrollIndicator}>
        <div className={styles.scrollMouse}>
          <div className={styles.scrollWheel}></div>
        </div>
        <span className={styles.scrollText}>Scroll to explore</span>
      </div>
    </section>
  );
}
