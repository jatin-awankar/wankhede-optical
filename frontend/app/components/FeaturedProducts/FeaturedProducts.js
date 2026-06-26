"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import styles from "./FeaturedProducts.module.css";

const fallbackProducts = [
  {
    id: "wo-001",
    name: "Aura Round Acetate",
    category: "eyeglasses",
    price: 1899,
    originalPrice: 2499,
    colors: [
      { name: "Tortoiseshell Gold", hex: "#7A4A28", images: ["/images/products/round-tortoise.png"] },
      { name: "Crystal Clear", hex: "#E8F1F5", images: ["/images/products/clear-crystal.png"] }
    ]
  },
  {
    id: "wo-002",
    name: "Classic Aviator Gold",
    category: "eyeglasses",
    price: 2999,
    originalPrice: 3499,
    colors: [
      { name: "Glossy Gold", hex: "#D4AF37", images: ["/images/products/aviator-gold.png"] }
    ]
  },
  {
    id: "wo-003",
    name: "Neo Wayfarer Matte",
    category: "sunglasses",
    price: 2199,
    originalPrice: 2999,
    colors: [
      { name: "Matte Black", hex: "#1A1A1A", images: ["/images/products/wayfarer-black.png"] }
    ]
  },
  {
    id: "wo-004",
    name: "Rose Hexagon Metal",
    category: "eyeglasses",
    price: 2499,
    originalPrice: 2999,
    colors: [
      { name: "Rose Gold", hex: "#B76E79", images: ["/images/products/polygon-metal.png"] }
    ]
  }
];

export default function FeaturedProducts() {
  const scrollRef = useRef(null);
  const [productsList, setProductsList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const apiHost = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
        const res = await fetch(`${apiHost}/products/featured`);
        if (!res.ok) throw new Error("Featured API failed");
        const data = await res.json();
        setProductsList(data);
      } catch (err) {
        console.warn("⚠️ Featured products fetch failed. Using homepage fallback data.", err.message);
        setProductsList(fallbackProducts);
      } finally {
        setIsLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 320;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const getDiscount = (original, current) => Math.round(((original - current) / original) * 100);

  // Log analytical click events for inquiries
  const logInquiryClick = async (product) => {
    try {
      const apiHost = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
      const selectedColorName = product.colors && product.colors[0] ? product.colors[0].name : "Standard";
      await fetch(`${apiHost}/inquiries`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          productId: product.id,
          productName: product.name,
          selectedColor: selectedColorName,
          price: product.price
        })
      });
    } catch (err) {
      // Silent catch
    }
  };

  return (
    <section className={`section ${styles.featured}`}>
      <div className="container">
        <div className={styles.header}>
          <div>
            <span className="section-label">Handpicked for You</span>
            <h2 className="section-title">Featured Eyewear</h2>
            <p className="section-subtitle">Our bestsellers and new arrivals — curated for quality and style.</p>
          </div>
          <div className={styles.controls}>
            <button className={styles.arrowBtn} onClick={() => scroll("left")} aria-label="Scroll left">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
            </button>
            <button className={styles.arrowBtn} onClick={() => scroll("right")} aria-label="Scroll right">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
            </button>
          </div>
        </div>

        <div className={styles.carousel} ref={scrollRef}>
          {isLoading ? (
            Array.from({ length: 4 }).map((_, idx) => (
              <div key={idx} className={styles.card} style={{ minWidth: "280px", opacity: 0.6, cursor: "default" }}>
                <div style={{ background: "#e8e8e4", aspectRatio: "4/3", borderRadius: "var(--border-radius-md)", display: "flex", justifyContent: "center", alignItems: "center" }}>
                  <span style={{ fontSize: "0.9rem", color: "var(--color-text-secondary)", fontWeight: 500 }}>Loading Eyewear...</span>
                </div>
                <div style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "10px" }}>
                  <div style={{ background: "#e8e8e4", height: "10px", width: "35%", borderRadius: "3px" }}></div>
                  <div style={{ background: "#e8e8e4", height: "18px", width: "75%", borderRadius: "3px" }}></div>
                  <div style={{ display: "flex", gap: "6px", margin: "6px 0" }}>
                    <div style={{ background: "#e8e8e4", width: "12px", height: "12px", borderRadius: "50%" }}></div>
                    <div style={{ background: "#e8e8e4", width: "12px", height: "12px", borderRadius: "50%" }}></div>
                  </div>
                  <div style={{ background: "#e8e8e4", height: "16px", width: "45%", borderRadius: "3px", marginBottom: "10px" }}></div>
                  <div style={{ background: "#e8e8e4", height: "38px", width: "100%", borderRadius: "var(--border-radius-md)" }}></div>
                </div>
              </div>
            ))
          ) : (
            productsList.map((product) => {
              const hasColors = product.colors && product.colors.length > 0;
              const detailUrl = `/products/${product.id}`;

              return (
                <div key={product.id} className={styles.card}>
                  {product.originalPrice > product.price && (
                    <span className={styles.badge}>{getDiscount(product.originalPrice, product.price)}% OFF</span>
                  )}
                  
                  {/* Visual Card Image Area */}
                  <Link href={detailUrl} className={styles.imageWrap} style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
                    {hasColors && product.colors[0].images ? (
                      <img
                        src={product.colors[0].images[0]}
                        alt={product.name}
                        style={{ maxWidth: "85%", maxHeight: "85%", objectFit: "contain" }}
                      />
                    ) : (
                      <span className={styles.emoji}>{product.image || "👓"}</span>
                    )}
                  </Link>

                  <div className={styles.info}>
                    <span className={styles.brand}>{product.category ? product.category.replace("-", " ") : "Wankhede Collection"}</span>
                    
                    <Link href={detailUrl} style={{ textDecoration: "none" }}>
                      <h3 className={styles.name}>{product.name}</h3>
                    </Link>

                    <div className={styles.colors}>
                      {hasColors && product.colors.map((color, i) => (
                        <span key={i} className={styles.colorDot} style={{ background: color.hex }} title={color.name}></span>
                      ))}
                    </div>

                    <div className={styles.pricing}>
                      <span className={styles.price}>₹{product.price.toLocaleString("en-IN")}</span>
                      {product.originalPrice > product.price && (
                        <span className={styles.originalPrice}>₹{product.originalPrice.toLocaleString("en-IN")}</span>
                      )}
                    </div>

                    <a
                      href={`https://wa.me/919422906969?text=Hi!%20I'm%20interested%20in%20${encodeURIComponent(product.name)}%20(Code:%20${product.code || product.id},%20Price:%20₹${product.price})`}
                      className={styles.inquireBtn}
                      onClick={() => logInquiryClick(product)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                      </svg>
                      Inquire
                    </a>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
