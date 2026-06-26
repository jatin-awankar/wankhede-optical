"use client";

import { useState, useMemo, useEffect } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import Link from "next/link";
import { products } from "../data/productsData";
import styles from "./products.module.css";

const CATEGORIES = [
  { value: "eyeglasses", label: "Eyeglasses" },
  { value: "sunglasses", label: "Sunglasses" },
  { value: "contact-lenses", label: "Contact Lenses" },
  { value: "accessories", label: "Accessories" }
];

const SHAPES = [
  { value: "aviator", label: "Aviator" },
  { value: "round", label: "Round" },
  { value: "wayfarer", label: "Wayfarer" },
  { value: "polygon", label: "Polygon" },
  { value: "cat-eye", label: "Cat-Eye" },
  { value: "rectangle", label: "Rectangle" },
  { value: "oval", label: "Oval" },
  { value: "browline", label: "Browline" }
];

const GENDERS = [
  { value: "men", label: "Men" },
  { value: "women", label: "Women" },
  { value: "unisex", label: "Unisex" }
];

const COLOR_FILTERS = [
  { name: "Black", hex: "#1A1A1A" },
  { name: "Gold", hex: "#D4AF37" },
  { name: "Rose Gold", hex: "#B76E79" },
  { name: "Tortoise", hex: "#7A4A28" },
  { name: "Clear", hex: "#E8F1F5" },
  { name: "Pink", hex: "#FFB6C1" },
  { name: "Silver", hex: "#D3D3D3" },
  { name: "Brown", hex: "#5C3E21" }
];

const PRICE_RANGES = [
  { value: "under-1500", label: "Under ₹1,500" },
  { value: "1500-2500", label: "₹1,500 - ₹2,500" },
  { value: "2500-3500", label: "₹2,500 - ₹3,500" },
  { value: "over-3500", label: "Over ₹3,500" }
];

export default function ProductsListClient() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Mobile Drawer State
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Get active filters from URL search params
  const activeCategories = useMemo(() => searchParams.getAll("category"), [searchParams]);
  const activeShapes = useMemo(() => searchParams.getAll("shape"), [searchParams]);
  const activeGenders = useMemo(() => searchParams.getAll("gender"), [searchParams]);
  const activeColors = useMemo(() => searchParams.getAll("color"), [searchParams]);
  const activePrices = useMemo(() => searchParams.getAll("price"), [searchParams]);
  const currentSort = searchParams.get("sort") || "newest";

  // Helper to toggle multi-select filter
  const toggleFilter = (key, value) => {
    const params = new URLSearchParams(searchParams.toString());
    const currentValues = params.getAll(key);

    if (currentValues.includes(value)) {
      // Remove it
      const newValues = currentValues.filter((v) => v !== value);
      params.delete(key);
      newValues.forEach((v) => params.append(key, v));
    } else {
      // Add it
      params.append(key, value);
    }
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  // Helper to clear a specific filter key
  const removeFilterValue = (key, value) => {
    const params = new URLSearchParams(searchParams.toString());
    const currentValues = params.getAll(key);
    const newValues = currentValues.filter((v) => v !== value);
    params.delete(key);
    newValues.forEach((v) => params.append(key, v));
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  // Clear all filters
  const clearAllFilters = () => {
    router.push(pathname, { scroll: false });
  };

  // Handle Sort Change
  const handleSortChange = (e) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("sort", e.target.value);
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  // State for fetched products and loading indicator
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch products from Express backend with local static fallback
  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true);
      try {
        const apiHost = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
        const queryParams = searchParams.toString();
        const res = await fetch(`${apiHost}/products?${queryParams}`);
        
        if (!res.ok) throw new Error("Backend query failed");
        const data = await res.json();
        setFilteredProducts(data);
      } catch (err) {
        console.warn("⚠️ API fetch failed. Using frontend static data as fallback.", err.message);
        
        // Static filter and sort fallback
        let result = [...products];

        // Filter by Search Query
        const activeSearch = searchParams.get("search");
        if (activeSearch) {
          const searchLower = activeSearch.toLowerCase();
          result = result.filter(
            (p) => p.name.toLowerCase().includes(searchLower) || p.description.toLowerCase().includes(searchLower)
          );
        }

        // Filter by Category
        if (activeCategories.length > 0) {
          result = result.filter((p) => activeCategories.includes(p.category));
        }

        // Filter by Shape
        if (activeShapes.length > 0) {
          result = result.filter((p) => activeShapes.includes(p.shape));
        }

        // Filter by Gender
        if (activeGenders.length > 0) {
          result = result.filter((p) => activeGenders.includes(p.gender));
        }

        // Filter by Color
        if (activeColors.length > 0) {
          result = result.filter((p) => {
            return p.colors.some((col) =>
              activeColors.some((filterCol) =>
                col.name.toLowerCase().includes(filterCol.toLowerCase())
              )
            );
          });
        }

        // Filter by Price Range
        if (activePrices.length > 0) {
          result = result.filter((p) => {
            return activePrices.some((priceKey) => {
              if (priceKey === "under-1500") return p.price < 1500;
              if (priceKey === "1500-2500") return p.price >= 1500 && p.price <= 2500;
              if (priceKey === "2500-3500") return p.price >= 2500 && p.price <= 3500;
              if (priceKey === "over-3500") return p.price > 3500;
              return true;
            });
          });
        }

        // Sort Products
        if (currentSort === "price-asc") {
          result.sort((a, b) => a.price - b.price);
        } else if (currentSort === "price-desc") {
          result.sort((a, b) => b.price - a.price);
        } else if (currentSort === "popular") {
          result.sort((a, b) => b.rating - a.rating);
        } else {
          result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        }

        setFilteredProducts(result);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, [searchParams, activeCategories, activeShapes, activeGenders, activeColors, activePrices, currentSort]);

  // Dynamic filter counters helper
  const getFilterCounts = useMemo(() => {
    const counts = {
      categories: {},
      shapes: {},
      genders: {},
      prices: {
        "under-1500": 0,
        "1500-2500": 0,
        "2500-3500": 0,
        "over-3500": 0
      }
    };

    products.forEach((p) => {
      // Category count
      counts.categories[p.category] = (counts.categories[p.category] || 0) + 1;
      // Shape count
      counts.shapes[p.shape] = (counts.shapes[p.shape] || 0) + 1;
      // Gender count
      counts.genders[p.gender] = (counts.genders[p.gender] || 0) + 1;
      // Price counts
      if (p.price < 1500) counts.prices["under-1500"]++;
      else if (p.price >= 1500 && p.price <= 2500) counts.prices["1500-2500"]++;
      else if (p.price >= 2500 && p.price <= 3500) counts.prices["2500-3500"]++;
      else if (p.price > 3500) counts.prices["over-3500"]++;
    });

    return counts;
  }, []);

  // WhatsApp link generator
  const getWhatsAppLink = (product) => {
    const number = "919422906969";
    const origin = typeof window !== "undefined" ? window.location.origin : "http://localhost:3000";
    const message = `Hi Wankhede Optical, I am interested in inquiring about the following product:
- Name: ${product.name}
- Code: ${product.code}
- Price: ₹${product.price}
- Details: ${origin}/products/${product.id}`;
    return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
  };

  // Build list of active filter badges for easy removal
  const activeBadgesList = useMemo(() => {
    const list = [];
    activeCategories.forEach((v) => list.push({ key: "category", value: v, label: CATEGORIES.find((c) => c.value === v)?.label || v }));
    activeShapes.forEach((v) => list.push({ key: "shape", value: v, label: SHAPES.find((s) => s.value === v)?.label || v }));
    activeGenders.forEach((v) => list.push({ key: "gender", value: v, label: GENDERS.find((g) => g.value === v)?.label || v }));
    activeColors.forEach((v) => list.push({ key: "color", value: v, label: COLOR_FILTERS.find((c) => c.name.toLowerCase() === v.toLowerCase())?.name || v }));
    activePrices.forEach((v) => list.push({ key: "price", value: v, label: PRICE_RANGES.find((p) => p.value === v)?.label || v }));
    
    // Add Search query badge
    const activeSearch = searchParams.get("search");
    if (activeSearch) {
      list.push({ key: "search", value: activeSearch, label: `Search: "${activeSearch}"` });
    }

    return list;
  }, [activeCategories, activeShapes, activeGenders, activeColors, activePrices, searchParams]);

  // Sidebar Filter JSX content
  const renderFilterContent = () => (
    <>
      <div className={styles.filterGroup}>
        <h4 className={styles.filterGroupTitle}>Categories</h4>
        <div className={styles.checkboxList}>
          {CATEGORIES.map((c) => (
            <label key={c.value} className={styles.checkboxLabel}>
              <input
                type="checkbox"
                className={styles.checkbox}
                checked={activeCategories.includes(c.value)}
                onChange={() => toggleFilter("category", c.value)}
              />
              <span>{c.label} ({getFilterCounts.categories[c.value] || 0})</span>
            </label>
          ))}
        </div>
      </div>

      <div className={styles.filterGroup}>
        <h4 className={styles.filterGroupTitle}>Frame Shape</h4>
        <div className={styles.checkboxList}>
          {SHAPES.map((s) => (
            <label key={s.value} className={styles.checkboxLabel}>
              <input
                type="checkbox"
                className={styles.checkbox}
                checked={activeShapes.includes(s.value)}
                onChange={() => toggleFilter("shape", s.value)}
              />
              <span>{s.label} ({getFilterCounts.shapes[s.value] || 0})</span>
            </label>
          ))}
        </div>
      </div>

      <div className={styles.filterGroup}>
        <h4 className={styles.filterGroupTitle}>Gender</h4>
        <div className={styles.checkboxList}>
          {GENDERS.map((g) => (
            <label key={g.value} className={styles.checkboxLabel}>
              <input
                type="checkbox"
                className={styles.checkbox}
                checked={activeGenders.includes(g.value)}
                onChange={() => toggleFilter("gender", g.value)}
              />
              <span>{g.label} ({getFilterCounts.genders[g.value] || 0})</span>
            </label>
          ))}
        </div>
      </div>

      <div className={styles.filterGroup}>
        <h4 className={styles.filterGroupTitle}>Frame Color</h4>
        <div className={styles.colorGrid}>
          {COLOR_FILTERS.map((col) => {
            const isActive = activeColors.includes(col.name.toLowerCase());
            return (
              <button
                key={col.name}
                type="button"
                className={`${styles.colorSwatchBtn} ${isActive ? styles.colorSwatchActive : ""}`}
                style={{ backgroundColor: col.hex }}
                title={col.name}
                onClick={() => toggleFilter("color", col.name.toLowerCase())}
              >
                {isActive && <span className={styles.checkmark}>✓</span>}
              </button>
            );
          })}
        </div>
      </div>

      <div className={styles.filterGroup}>
        <h4 className={styles.filterGroupTitle}>Price Range</h4>
        <div className={styles.checkboxList}>
          {PRICE_RANGES.map((p) => (
            <label key={p.value} className={styles.checkboxLabel}>
              <input
                type="checkbox"
                className={styles.checkbox}
                checked={activePrices.includes(p.value)}
                onChange={() => toggleFilter("price", p.value)}
              />
              <span>{p.label} ({getFilterCounts.prices[p.value] || 0})</span>
            </label>
          ))}
        </div>
      </div>
    </>
  );

  return (
    <div className={styles.container}>
      {/* Catalog Title */}
      <div className={styles.header}>
        <h1 className={styles.title}>Our Collection</h1>
        <p className={styles.subtitle}>Premium designs engineered for visual clarity and modern style.</p>
      </div>

      {/* Mobile Filter Button */}
      <div className={styles.mobileFilterBar}>
        <button
          type="button"
          className={styles.mobileFilterBtn}
          onClick={() => setIsDrawerOpen(true)}
        >
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 6h16M4 12h12M4 18h8" />
          </svg>
          Filters & Sort ({activeBadgesList.length})
        </button>
      </div>

      {/* Layout Grid */}
      <div className={styles.layout}>
        {/* Desktop Sidebar */}
        <aside className={styles.sidebar}>
          <div className={styles.sidebarHeader}>
            <h3>Filters</h3>
            {activeBadgesList.length > 0 && (
              <button type="button" className={styles.clearAllBtn} onClick={clearAllFilters}>
                Clear All
              </button>
            )}
          </div>
          {renderFilterContent()}
        </aside>

        {/* Catalog Items and Toolbar */}
        <div className={styles.contentArea}>
          <div className={styles.toolbar}>
            <div className={styles.resultsCount}>
              Showing <strong>{filteredProducts.length}</strong> of <strong>{products.length}</strong> products
            </div>
            <div className={styles.sortSelector}>
              <span className={styles.sortLabel}>Sort By:</span>
              <select className={styles.sortSelect} value={currentSort} onChange={handleSortChange}>
                <option value="newest">New Arrivals</option>
                <option value="popular">Popularity</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Active Filter Badges */}
          {activeBadgesList.length > 0 && (
            <div className={styles.activeFiltersRow}>
              {activeBadgesList.map((badge, idx) => (
                <button
                  key={`${badge.key}-${badge.value}-${idx}`}
                  type="button"
                  className={styles.activeBadge}
                  onClick={() => removeFilterValue(badge.key, badge.value)}
                >
                  {badge.label}
                  <span className={styles.activeBadgeClose}>×</span>
                </button>
              ))}
              <button type="button" className={styles.clearAllBtn} onClick={clearAllFilters}>
                Clear All
              </button>
            </div>
          )}

          {/* Products Grid */}
          {isLoading ? (
            <div style={{ textAlign: "center", padding: "60px 24px", color: "var(--color-text-secondary)", fontFamily: "var(--font-primary)" }}>
              <div style={{
                border: "3px solid rgba(196, 163, 90, 0.1)",
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                borderLeftColor: "var(--color-accent)",
                animation: "spin 0.8s linear infinite",
                margin: "0 auto 16px"
              }}></div>
              <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
              Loading curated collection...
            </div>
          ) : filteredProducts.length > 0 ? (
            <div className={styles.grid}>
              {filteredProducts.map((p) => {
                const discountPercentage = p.originalPrice ? Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100) : 0;
                return (
                  <div key={p.id} className={styles.card}>
                    {/* Badge Row */}
                    <div className={styles.badgeRow}>
                      {p.isNew && <span className={`${styles.badge} ${styles.badgeNew}`}>New</span>}
                      {discountPercentage > 0 && <span className={`${styles.badge} ${styles.badgeSale}`}>-{discountPercentage}%</span>}
                    </div>

                    {/* Image Area */}
                    <Link href={`/products/${p.id}`} className={styles.imageArea}>
                      <img
                        src={p.colors[0].images[0]}
                        alt={p.name}
                        className={styles.productImage}
                        loading="lazy"
                      />
                    </Link>

                    {/* Info Area */}
                    <div className={styles.infoArea}>
                      <span className={styles.cardCategory}>{p.category.replace("-", " ")}</span>
                      <Link href={`/products/${p.id}`}>
                        <h3 className={styles.cardTitle}>{p.name}</h3>
                      </Link>

                      {/* Ratings */}
                      <div className={styles.ratingRow}>
                        <span className={styles.stars}>{"★".repeat(Math.round(p.rating)) + "☆".repeat(5 - Math.round(p.rating))}</span>
                        <span className={styles.ratingText}>({p.rating})</span>
                      </div>

                      {/* Price Row */}
                      <div className={styles.priceRow}>
                        <span className={styles.price}>₹{p.price.toLocaleString("en-IN")}</span>
                        {p.originalPrice && (
                          <span className={styles.originalPrice}>₹{p.originalPrice.toLocaleString("en-IN")}</span>
                        )}
                      </div>

                      {/* Color Dots */}
                      <div className={styles.cardColors}>
                        {p.colors.map((col, cIdx) => (
                          <span
                            key={cIdx}
                            className={styles.cardColorDot}
                            style={{ backgroundColor: col.hex }}
                            title={col.name}
                          />
                        ))}
                      </div>

                      {/* Call To Action */}
                      <a
                        href={getWhatsAppLink(p)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.ctaBtn}
                      >
                        <svg viewBox="0 0 24 24">
                          <path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984a9.96 9.96 0 0 0 1.333 4.982L2 22l5.202-1.362a9.932 9.932 0 0 0 4.81 1.237h.005c5.507 0 9.99-4.479 9.99-9.986 0-2.67-1.037-5.18-2.92-7.062A9.923 9.923 0 0 0 12.012 2zm5.727 14.126c-.32.9-1.854 1.748-2.528 1.87-.61.11-1.39.172-2.28-.115-.572-.184-1.32-.472-2.26-.882-3.99-1.744-6.57-5.836-6.77-6.104-.2-.27-1.48-1.987-1.48-3.793 0-1.807.94-2.697 1.27-3.048.33-.35.73-.44.97-.44h.7c.22 0 .47-.02.69.5.24.57.82 2.01.89 2.16.07.15.12.32.02.52-.1.2-.15.3-.3.48-.15.18-.32.4-.45.54-.15.15-.3.32-.13.62.17.3.77 1.28 1.66 2.08 1.15 1.03 2.12 1.35 2.42 1.5.3.15.48.12.66-.08.18-.2.78-.92.99-1.23.2-.31.42-.25.7-.15.28.1 1.79.85 2.1 1 .31.15.52.22.6.35.07.13.07.76-.25 1.66z" />
                        </svg>
                        Inquire on WhatsApp
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className={styles.emptyState}>
              <h3 className={styles.emptyStateTitle}>No products match filters</h3>
              <p className={styles.emptyStateText}>Try adjusting your filter checkboxes or reset them completely.</p>
              <button type="button" className={styles.resetBtn} onClick={clearAllFilters}>
                Reset All Filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Drawer Slide-over */}
      <div
        className={`${styles.drawerOverlay} ${isDrawerOpen ? styles.drawerOverlayOpen : ""}`}
        onClick={() => setIsDrawerOpen(false)}
      />
      <div className={`${styles.drawer} ${isDrawerOpen ? styles.drawerOpen : ""}`}>
        <div className={styles.drawerHeader}>
          <h3>Filter & Sort</h3>
          <button
            type="button"
            className={styles.closeDrawerBtn}
            onClick={() => setIsDrawerOpen(false)}
          >
            ×
          </button>
        </div>
        <div className={styles.drawerContent}>
          <div className={styles.filterGroup}>
            <span className={styles.sortLabel}>Sort By:</span>
            <select
              className={styles.sortSelect}
              style={{ width: "100%", marginTop: "8px" }}
              value={currentSort}
              onChange={(e) => {
                handleSortChange(e);
                setIsDrawerOpen(false);
              }}
            >
              <option value="newest">New Arrivals</option>
              <option value="popular">Popularity</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
          {renderFilterContent()}
        </div>
      </div>
    </div>
  );
}
