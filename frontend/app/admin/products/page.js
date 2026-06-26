/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useEffect, useState, useMemo } from "react";
import styles from "../admin.module.css";

export default function AdminProductsPage() {
  const [productsList, setProductsList] = useState([]);
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null);

  // Form states
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  
  // Fields states
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [originalPrice, setOriginalPrice] = useState("");
  const [category, setCategory] = useState("eyeglasses");
  const [shape, setShape] = useState("rectangle");
  const [gender, setGender] = useState("unisex");
  const [description, setDescription] = useState("");
  const [isFeatured, setIsFeatured] = useState(false);
  const [isNew, setIsNew] = useState(false);
  
  // Color swatches (default to 1 variant)
  const [colorName, setColorName] = useState("");
  const [colorHex, setColorHex] = useState("");
  const [colorImage, setColorImage] = useState("");

  // Dimension specs
  const [frameWidth, setFrameWidth] = useState("138mm");
  const [bridgeWidth, setBridgeWidth] = useState("18mm");
  const [templeLength, setTempleLength] = useState("145mm");
  const [lensHeight, setLensHeight] = useState("42mm");

  const fetchProducts = async () => {
    try {
      const token = localStorage.getItem("admin_token");
      const apiHost = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

      const res = await fetch(`${apiHost}/products`);
      if (!res.ok) throw new Error("Failed to load products from server");
      const data = await res.json();
      setProductsList(data);
    } catch (err) {
      console.warn("⚠️ API products fetch failed. Loading mock frames database...", err.message);
      
      // Fallback local products
      const mockData = require("../../data/productsData");
      setProductsList(mockData.products || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Filter products list
  const filteredProducts = useMemo(() => {
    let result = productsList;

    if (categoryFilter !== "All") {
      result = result.filter(p => p.category === categoryFilter);
    }

    if (searchQuery.trim() !== "") {
      const q = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.id.toLowerCase().includes(q) || 
        p.code?.toLowerCase().includes(q) || 
        p.shape.toLowerCase().includes(q)
      );
    }

    return result;
  }, [productsList, categoryFilter, searchQuery]);

  const handleOpenCreate = () => {
    setEditingProduct(null);
    setName("");
    setPrice("");
    setOriginalPrice("");
    setCategory("eyeglasses");
    setShape("rectangle");
    setGender("unisex");
    setDescription("");
    setIsFeatured(false);
    setIsNew(false);
    setColorName("Black");
    setColorHex("#000000");
    setColorImage("/images/products/wayfarer_black_1782450624142.png");
    setFrameWidth("138mm");
    setBridgeWidth("18mm");
    setTempleLength("145mm");
    setLensHeight("42mm");
    setIsFormOpen(true);
  };

  const handleOpenEdit = (product) => {
    setEditingProduct(product);
    setName(product.name);
    setPrice(product.price);
    setOriginalPrice(product.originalPrice || "");
    setCategory(product.category);
    setShape(product.shape);
    setGender(product.gender);
    setDescription(product.description);
    setIsFeatured(!!product.isFeatured);
    setIsNew(!!product.isNew);
    
    // Set color values from first swatch
    const mainColor = product.colors?.[0] || { name: "Black", hex: "#000000", images: ["/images/products/wayfarer_black_1782450624142.png"] };
    setColorName(mainColor.name);
    setColorHex(mainColor.hex);
    setColorImage(mainColor.images?.[0] || "");

    // Set specifications
    setFrameWidth(product.specs?.frameWidth || "138mm");
    setBridgeWidth(product.specs?.bridgeWidth || "18mm");
    setTempleLength(product.specs?.templeLength || "145mm");
    setLensHeight(product.specs?.lensHeight || "42mm");
    setIsFormOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !price || !category) return;

    const payload = {
      name,
      price: Number(price),
      originalPrice: originalPrice ? Number(originalPrice) : undefined,
      category,
      shape,
      gender,
      description,
      isFeatured,
      isNew,
      colors: [
        {
          name: colorName,
          hex: colorHex,
          images: [colorImage]
        }
      ],
      specs: {
        frameWidth,
        bridgeWidth,
        templeLength,
        lensHeight
      }
    };

    const token = localStorage.getItem("admin_token");
    const apiHost = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

    try {
      if (editingProduct) {
        // Edit PUT request
        const res = await fetch(`${apiHost}/products/${editingProduct.id || editingProduct._id}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          },
          body: JSON.stringify(payload)
        });

        if (!res.ok) throw new Error("Failed to update product on API server");
        setMessage(`Product "${name}" updated successfully!`);
      } else {
        // Create POST request
        const res = await fetch(`${apiHost}/products`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          },
          body: JSON.stringify(payload)
        });

        if (!res.ok) throw new Error("Failed to create product on API server");
        setMessage(`Product "${name}" created successfully!`);
      }
      setIsFormOpen(false);
      fetchProducts();
    } catch (err) {
      console.warn("⚠️ API save failed. Updating in-memory mock catalog...", err.message);
      
      if (editingProduct) {
        // Mock PUT
        setProductsList(prev => prev.map(p => p.id === editingProduct.id ? { ...p, ...payload } : p));
        setMessage(`Product "${name}" updated (Mock Offline Mode)`);
      } else {
        // Mock POST
        const mockNew = {
          id: "wo-" + Math.floor(1000 + Math.random() * 9000),
          code: "WO-" + category.toUpperCase().slice(0, 3) + "-" + Math.floor(100 + Math.random() * 900),
          ...payload,
          rating: 4.5
        };
        setProductsList(prev => [mockNew, ...prev]);
        setMessage(`Product "${name}" created (Mock Offline Mode)`);
      }
      setIsFormOpen(false);
    }
  };

  const handleDelete = async (product) => {
    if (!confirm(`Are you sure you want to permanently delete "${product.name}" (Code: ${product.code || product.id})?`)) return;

    const token = localStorage.getItem("admin_token");
    const apiHost = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

    try {
      const res = await fetch(`${apiHost}/products/${product.id || product._id}`, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });

      if (!res.ok) throw new Error("Failed to delete product on API server");
      
      setMessage(`Product "${product.name}" deleted!`);
      fetchProducts();
    } catch (err) {
      console.warn("⚠️ API delete failed. Modifying mock index in-memory...", err.message);
      setProductsList(prev => prev.filter(p => p.id !== product.id));
      setMessage(`Product "${product.name}" deleted (Mock Offline Mode)`);
    }
  };

  return (
    <div>
      {message && (
        <div className={`${styles.alertMessage} ${styles.alertSuccess}`}>
          <span>{message}</span>
          <button onClick={() => setMessage(null)} style={{ background: "transparent", border: "none", cursor: "pointer", fontSize: "1rem" }}>×</button>
        </div>
      )}

      <div className={styles.card}>
        {/* Controls Grid */}
        <div className={styles.controlsRow}>
          <input
            type="text"
            placeholder="Search by name, code, shape..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={styles.searchBox}
          />

          <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className={styles.filterSelect}
            >
              <option value="All">All Categories</option>
              <option value="eyeglasses">Eyeglasses</option>
              <option value="sunglasses">Sunglasses</option>
              <option value="contact-lenses">Contact Lenses</option>
              <option value="accessories">Accessories</option>
            </select>

            <button onClick={handleOpenCreate} className={`${styles.btn} ${styles.btnPrimary}`}>
              ＋ Add New Product
            </button>
          </div>
        </div>

        {/* Table layout */}
        <div className={styles.tableResponsive}>
          {loading ? (
            <div className={styles.emptyState}>Loading product catalog...</div>
          ) : filteredProducts.length === 0 ? (
            <div className={styles.emptyState}>No products found matching filters.</div>
          ) : (
            <table className={styles.adminTable}>
              <thead>
                <tr>
                  <th>Preview</th>
                  <th>Product Details</th>
                  <th>Specs</th>
                  <th>Price</th>
                  <th>Attributes</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map((prod) => (
                  <tr key={prod.id || prod._id}>
                    <td>
                      {prod.colors?.[0]?.images?.[0] ? (
                        <img
                          src={prod.colors[0].images[0]}
                          alt={prod.name}
                          style={{ width: "80px", height: "40px", objectFit: "contain", background: "#fcfcfc", border: "1px solid var(--color-border)", borderRadius: "4px" }}
                        />
                      ) : (
                        <span style={{ fontSize: "1.5rem" }}>👓</span>
                      )}
                    </td>
                    <td>
                      <strong style={{ fontSize: "1.05rem", color: "var(--color-primary)" }}>{prod.name}</strong>
                      <div style={{ fontSize: "0.8rem", color: "var(--color-text-secondary)", marginTop: "4px" }}>
                        Code: <code>{prod.code || prod.id}</code> | Category: {prod.category}
                      </div>
                    </td>
                    <td>
                      <div style={{ fontSize: "0.8rem", color: "var(--color-text)" }}>Shape: {prod.shape}</div>
                      <div style={{ fontSize: "0.8rem", color: "var(--color-text-secondary)" }}>Gender: {prod.gender}</div>
                    </td>
                    <td>
                      <strong style={{ color: "var(--color-primary)" }}>₹{prod.price?.toLocaleString("en-IN")}</strong>
                      {prod.originalPrice && (
                        <div style={{ fontSize: "0.8rem", color: "var(--color-text-secondary)", textDecoration: "line-through" }}>
                          ₹{prod.originalPrice.toLocaleString("en-IN")}
                        </div>
                      )}
                    </td>
                    <td>
                      <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                        {prod.isFeatured && <span className={styles.badge} style={{ background: "#fef3c7", color: "#d97706", width: "fit-content" }}>Featured</span>}
                        {prod.isNew && <span className={styles.badge} style={{ background: "#e0f2fe", color: "#0369a1", width: "fit-content" }}>New</span>}
                      </div>
                    </td>
                    <td>
                      <div style={{ display: "flex", gap: "6px" }}>
                        <button
                          onClick={() => handleOpenEdit(prod)}
                          className={`${styles.btn} ${styles.btnSecondary} ${styles.btnSmall}`}
                        >
                          ✏️ Edit
                        </button>
                        <button
                          onClick={() => handleDelete(prod)}
                          className={`${styles.btn} ${styles.btnDanger} ${styles.btnSmall}`}
                          title="Delete Product"
                        >
                          🗑️
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Slide overlay edit form modal */}
      {isFormOpen && (
        <div className={styles.modalOverlay} onClick={() => setIsFormOpen(false)}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h2>{editingProduct ? `Edit Frame: ${name}` : "Add New Frame to Catalog"}</h2>
              <button onClick={() => setIsFormOpen(false)} style={{ background: "transparent", border: "none", fontSize: "1.3rem", cursor: "pointer" }}>×</button>
            </div>

            <form onSubmit={handleSubmit} className={styles.modalBody}>
              <div className={styles.formGrid}>
                {/* Basic Fields */}
                <div className={`${styles.inputGroup} ${styles.formFullWidth}`}>
                  <label htmlFor="name">Product Frame Name</label>
                  <input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    placeholder="e.g. Classic Wayfarer Slate"
                  />
                </div>

                <div className={styles.inputGroup}>
                  <label htmlFor="price">Showroom Price (₹)</label>
                  <input
                    id="price"
                    type="number"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    required
                    placeholder="2499"
                  />
                </div>

                <div className={styles.inputGroup}>
                  <label htmlFor="originalPrice">Original Price (₹ - Optional)</label>
                  <input
                    id="originalPrice"
                    type="number"
                    value={originalPrice}
                    onChange={(e) => setOriginalPrice(e.target.value)}
                    placeholder="2999"
                  />
                </div>

                <div className={styles.inputGroup}>
                  <label htmlFor="category">Category</label>
                  <select
                    id="category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                  >
                    <option value="eyeglasses">Eyeglasses</option>
                    <option value="sunglasses">Sunglasses</option>
                    <option value="contact-lenses">Contact Lenses</option>
                    <option value="accessories">Accessories</option>
                  </select>
                </div>

                <div className={styles.inputGroup}>
                  <label htmlFor="shape">Frame Shape</label>
                  <select
                    id="shape"
                    value={shape}
                    onChange={(e) => setShape(e.target.value)}
                  >
                    <option value="rectangle">Rectangle</option>
                    <option value="round">Round</option>
                    <option value="cat-eye">Cat-Eye</option>
                    <option value="aviator">Aviator</option>
                    <option value="wayfarer">Wayfarer</option>
                    <option value="polygon">Polygon</option>
                    <option value="oval">Oval</option>
                    <option value="browline">Browline</option>
                  </select>
                </div>

                <div className={styles.inputGroup}>
                  <label htmlFor="gender">Gender Target</label>
                  <select
                    id="gender"
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                  >
                    <option value="unisex">Unisex</option>
                    <option value="men">Men</option>
                    <option value="women">Women</option>
                  </select>
                </div>

                <div className={styles.inputGroup} style={{ display: "flex", flexDirection: "row", gap: "20px", alignItems: "center", paddingTop: "25px" }}>
                  <label style={{ display: "flex", gap: "6px", cursor: "pointer" }}>
                    <input
                      type="checkbox"
                      checked={isFeatured}
                      onChange={(e) => setIsFeatured(e.target.checked)}
                    />
                    Featured Product
                  </label>

                  <label style={{ display: "flex", gap: "6px", cursor: "pointer" }}>
                    <input
                      type="checkbox"
                      checked={isNew}
                      onChange={(e) => setIsNew(e.target.checked)}
                    />
                    New Arrival
                  </label>
                </div>

                {/* Primary Color Swatch */}
                <div className={`${styles.inputGroup} ${styles.formFullWidth}`}>
                  <label>Primary Color Swatch & Image</label>
                  <div className={styles.colorsEditorGrid}>
                    <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr 2fr", gap: "10px" }}>
                      <div>
                        <span style={{ fontSize: "0.8rem", color: "var(--color-primary)", fontWeight: 500 }}>Color Name</span>
                        <input
                          type="text"
                          value={colorName}
                          onChange={(e) => setColorName(e.target.value)}
                          placeholder="e.g. Gold"
                          required
                          style={{ width: "100%", padding: "6px", marginTop: "4px" }}
                        />
                      </div>
                      <div>
                        <span style={{ fontSize: "0.8rem", color: "var(--color-primary)", fontWeight: 500 }}>Hex Code</span>
                        <input
                          type="text"
                          value={colorHex}
                          onChange={(e) => setColorHex(e.target.value)}
                          placeholder="#C4A35A"
                          required
                          style={{ width: "100%", padding: "6px", marginTop: "4px" }}
                        />
                      </div>
                      <div>
                        <span style={{ fontSize: "0.8rem", color: "var(--color-primary)", fontWeight: 500 }}>Image Path URL</span>
                        <input
                          type="text"
                          value={colorImage}
                          onChange={(e) => setColorImage(e.target.value)}
                          placeholder="/images/products/aviator_gold_1782450598323.png"
                          required
                          style={{ width: "100%", padding: "6px", marginTop: "4px" }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Dimension specs */}
                <div className={`${styles.inputGroup} ${styles.formFullWidth}`}>
                  <label>Frame Specifications</label>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "10px", border: "1px solid var(--color-border)", borderRadius: "var(--radius-sm)", padding: "12px" }}>
                    <div>
                      <span style={{ fontSize: "0.75rem", color: "var(--color-text-secondary)" }}>Frame Width</span>
                      <input
                        type="text"
                        value={frameWidth}
                        onChange={(e) => setFrameWidth(e.target.value)}
                        style={{ width: "100%", padding: "6px", marginTop: "4px", fontSize: "0.85rem" }}
                      />
                    </div>
                    <div>
                      <span style={{ fontSize: "0.75rem", color: "var(--color-text-secondary)" }}>Bridge Width</span>
                      <input
                        type="text"
                        value={bridgeWidth}
                        onChange={(e) => setBridgeWidth(e.target.value)}
                        style={{ width: "100%", padding: "6px", marginTop: "4px", fontSize: "0.85rem" }}
                      />
                    </div>
                    <div>
                      <span style={{ fontSize: "0.75rem", color: "var(--color-text-secondary)" }}>Temple Length</span>
                      <input
                        type="text"
                        value={templeLength}
                        onChange={(e) => setTempleLength(e.target.value)}
                        style={{ width: "100%", padding: "6px", marginTop: "4px", fontSize: "0.85rem" }}
                      />
                    </div>
                    <div>
                      <span style={{ fontSize: "0.75rem", color: "var(--color-text-secondary)" }}>Lens Height</span>
                      <input
                        type="text"
                        value={lensHeight}
                        onChange={(e) => setLensHeight(e.target.value)}
                        style={{ width: "100%", padding: "6px", marginTop: "4px", fontSize: "0.85rem" }}
                      />
                    </div>
                  </div>
                </div>

                <div className={`${styles.inputGroup} ${styles.formFullWidth}`}>
                  <label htmlFor="description">Product Description</label>
                  <textarea
                    id="description"
                    rows="3"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe design features, material grade, and style points..."
                    required
                  />
                </div>
              </div>

              <div className={styles.formActions}>
                <button type="button" onClick={() => setIsFormOpen(false)} className={`${styles.btn} ${styles.btnSecondary}`}>
                  Cancel
                </button>
                <button type="submit" className={`${styles.btn} ${styles.btnPrimary}`}>
                  {editingProduct ? "Save Changes" : "Create Product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
