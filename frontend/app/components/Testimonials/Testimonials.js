'use client';

import { useState, useEffect } from 'react';
import styles from './Testimonials.module.css';

const testimonials = [
  {
    name: 'Rajesh Sharma',
    location: 'Arvi',
    rating: 5,
    text: 'Excellent service! Got my eyes tested for free and they helped me find the perfect frame. The quality of lenses is outstanding. Highly recommended!',
    product: 'Rectangle Frame — Classic',
  },
  {
    name: 'Priya Deshmukh',
    location: 'Wardha',
    rating: 5,
    text: 'Wankhede Optical has been our family\'s go-to for years. The staff is knowledgeable and patient. My new glasses are perfect!',
    product: 'Cat Eye — Rose Gold',
  },
  {
    name: 'Amit Wankhede',
    location: 'Arvi',
    rating: 5,
    text: 'Best optical shop in the area. They have a great collection and the prices are very reasonable. The eye testing facility is a bonus.',
    product: 'Round Frame — Titanium',
  },
  {
    name: 'Sneha Patil',
    location: 'Nagpur',
    rating: 4,
    text: 'Drove from Nagpur specifically for their collection. Was not disappointed. The anti-glare lenses they recommended are amazing for my computer work.',
    product: 'Aviator — Gold',
  },
  {
    name: 'Mahesh Kulkarni',
    location: 'Arvi',
    rating: 5,
    text: 'Great experience buying sunglasses here. The team helped me choose the right UV protection. Will definitely come back for my prescription glasses.',
    product: 'Wayfarer — Black',
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className={`section ${styles.testimonials}`}>
      <div className="container">
        <div className="text-center">
          <span className="section-label">Customer Love</span>
          <h2 className="section-title">What Our Customers Say</h2>
        </div>

        <div className={styles.carousel}>
          <div className={styles.carouselTrack} style={{ transform: `translateX(-${current * 100}%)` }}>
            {testimonials.map((t, i) => (
              <div key={i} className={styles.slide}>
                <div className={styles.card}>
                  <div className={styles.stars}>
                    {Array.from({ length: 5 }, (_, j) => (
                      <svg key={j} width="18" height="18" viewBox="0 0 24 24" fill={j < t.rating ? 'var(--color-accent)' : 'var(--color-border)'} stroke="none">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                      </svg>
                    ))}
                  </div>
                  <p className={styles.text}>&ldquo;{t.text}&rdquo;</p>
                  <div className={styles.product}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                    {t.product}
                  </div>
                  <div className={styles.author}>
                    <div className={styles.avatar}>{t.name.charAt(0)}</div>
                    <div>
                      <span className={styles.name}>{t.name}</span>
                      <span className={styles.location}>{t.location}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.dots}>
          {testimonials.map((_, i) => (
            <button
              key={i}
              className={`${styles.dot} ${i === current ? styles.activeDot : ''}`}
              onClick={() => setCurrent(i)}
              aria-label={`Testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
