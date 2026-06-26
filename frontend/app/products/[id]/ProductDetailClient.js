"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import Link from "next/link";
import styles from "./product-detail.module.css";

const SPH_VALUES = ["-8.00", "-7.75", "-7.50", "-7.25", "-7.00", "-6.75", "-6.50", "-6.25", "-6.00", "-5.75", "-5.50", "-5.25", "-5.00", "-4.75", "-4.50", "-4.25", "-4.00", "-3.75", "-3.50", "-3.25", "-3.00", "-2.75", "-2.50", "-2.25", "-2.00", "-1.75", "-1.50", "-1.25", "-1.00", "-0.75", "-0.50", "-0.25", "0.00", "+0.25", "+0.50", "+0.75", "+1.00", "+1.25", "+1.50", "+1.75", "+2.00", "+2.25", "+2.50", "+2.75", "+3.00", "+3.25", "+3.50", "+3.75", "+4.00", "+4.25", "+4.50", "+4.75", "+5.00", "+5.25", "+5.50", "+5.75", "+6.00"];
const CYL_VALUES = ["-4.00", "-3.75", "-3.50", "-3.25", "-3.00", "-2.75", "-2.50", "-2.25", "-2.00", "-1.75", "-1.50", "-1.25", "-1.00", "-0.75", "-0.50", "-0.25", "0.00", "+0.25", "+0.50", "+0.75", "+1.00", "+1.25", "+1.50", "+1.75", "+2.00", "+2.25", "+2.50", "+2.75", "+3.00", "+3.25", "+3.50", "+3.75", "+4.00"];

export default function ProductDetailClient({ product, relatedProducts }) {
  // Option States
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0] || { name: "Default", hex: "#000", images: [] });
  const [activeImage, setActiveImage] = useState(product.colors?.[0]?.images?.[0] || "");
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // Reviews States
  const [reviewsList, setReviewsList] = useState(product.reviews || []);
  const [newAuthor, setNewAuthor] = useState("");
  const [newComment, setNewComment] = useState("");
  const [newRating, setNewRating] = useState(5);
  const [reviewPhoto, setReviewPhoto] = useState("");
  const [isVerifiedReview, setIsVerifiedReview] = useState(false);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  // Virtual Try-On Modal States
  const [isTryOnOpen, setIsTryOnOpen] = useState(false);
  const [isWebcamActive, setIsWebcamActive] = useState(false);
  const [webcamStream, setWebcamStream] = useState(null);
  const [uploadedFaceImage, setUploadedFaceImage] = useState(null);
  
  // VTO Positioning parameters
  const [scale, setScale] = useState(100);
  const [offsetX, setOffsetX] = useState(0);
  const [offsetY, setOffsetY] = useState(0);
  const [rotation, setRotation] = useState(0);

  const videoRef = useRef(null);
  const fileInputRef = useRef(null);

  // Prescription Form Accordion States
  const [isPrescriptionOpen, setIsPrescriptionOpen] = useState(false);
  const [prescriptionSaved, setPrescriptionSaved] = useState(false);
  const [prescriptionForm, setPrescriptionForm] = useState({
    name: "",
    phone: "",
    odSph: "0.00",
    odCyl: "0.00",
    odAxis: "0",
    osSph: "0.00",
    osCyl: "0.00",
    osAxis: "0",
    pd: "",
    slipUrl: ""
  });

  const stopWebcam = () => {
    if (webcamStream) {
      webcamStream.getTracks().forEach((track) => track.stop());
      setWebcamStream(null);
    }
  };

  // Handle webcam stream start/stop inside VTO Modal
  useEffect(() => {
    let activeStream = null;
    if (isTryOnOpen && isWebcamActive) {
      navigator.mediaDevices
        .getUserMedia({ video: { width: 640, height: 480 } })
        .then((mediaStream) => {
          activeStream = mediaStream;
          setWebcamStream(mediaStream);
          if (videoRef.current) {
            videoRef.current.srcObject = mediaStream;
            videoRef.current.play();
          }
        })
        .catch((err) => {
          console.warn("⚠️ Webcam access rejected or failed:", err.message);
          alert("Could not access webcam. Please verify camera permissions or upload a face photo instead!");
          setIsWebcamActive(false);
        });
    }

    return () => {
      if (activeStream) {
        activeStream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [isTryOnOpen, isWebcamActive]);

  // Close try-on modal cleanup
  const handleCloseTryOn = () => {
    setIsTryOnOpen(false);
    setIsWebcamActive(false);
    stopWebcam();
  };

  // Upload face image handler inside try-on modal
  const handleFaceUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setIsWebcamActive(false);
    stopWebcam();

    const reader = new FileReader();
    reader.onload = (event) => {
      setUploadedFaceImage(event.target.result); // Base64 data URL
    };
    reader.readAsDataURL(file);
  };

  const handleResetSliders = () => {
    setScale(100);
    setOffsetX(0);
    setOffsetY(0);
    setRotation(0);
  };

  // Fetch reviews on mount from Express API
  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const apiHost = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
        const res = await fetch(`${apiHost}/reviews/${product.id}`);
        if (!res.ok) throw new Error("API reviews endpoint returned error status");
        const data = await res.json();
        setReviewsList(data);
      } catch (err) {
        console.warn("⚠️ API reviews fetch failed. Using offline fallback review data.", err.message);
        setReviewsList(product.reviews || []);
      }
    };
    fetchReviews();
  }, [product.id, product.reviews]);

  // Generate color gallery images
  const galleryImages = useMemo(() => {
    return selectedColor?.images || (product.colors?.[0]?.images?.[0] ? [product.colors[0].images[0]] : []);
  }, [selectedColor, product]);

  // Color selection handler
  const handleColorChange = (color) => {
    setSelectedColor(color);
    setActiveImage(color.images?.[0] || "");
    setActiveImageIndex(0);
  };

  // WhatsApp click handler
  const getWhatsAppUrl = () => {
    const number = "919422906969";
    const origin = typeof window !== "undefined" ? window.location.origin : "http://localhost:3000";
    let message = `Hi Wankhede Optical, I am interested in inquiring about this eyewear:
- Name: ${product.name}
- Code: ${product.code}
- Selected Color: ${selectedColor.name}
- Price: ₹${product.price.toLocaleString("en-IN")}
- Link: ${origin}/products/${product.id}`;

    if (prescriptionSaved) {
      message += `

My Lens Prescription details:
   SPH   |   CYL   |  AXIS
OD: ${prescriptionForm.odSph} | ${prescriptionForm.odCyl} | ${prescriptionForm.odAxis}
OS: ${prescriptionForm.osSph} | ${prescriptionForm.osCyl} | ${prescriptionForm.osAxis}
PD: ${prescriptionForm.pd ? prescriptionForm.pd + ' mm' : 'N/A'}
Patient Name: ${prescriptionForm.name}
Patient Phone: ${prescriptionForm.phone}`;
    }

    message += `\n\nIs this variant available in your Shivaji Chowk, Arvi showroom?`;
    return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
  };

  // Log WhatsApp Inquiry analytic click event
  const logInquiryClick = async () => {
    try {
      const apiHost = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
      await fetch(`${apiHost}/inquiries`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          productId: product.id,
          productName: product.name,
          selectedColor: selectedColor.name,
          price: product.price
        })
      });
    } catch (err) {
      console.warn("⚠️ Failed to log WhatsApp inquiry click analytical event.", err.message);
    }
  };

  // Submitting review
  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!newAuthor.trim() || !newComment.trim()) return;

    const today = new Date().toISOString().split("T")[0];
    const reviewData = {
      productId: product.id,
      author: newAuthor,
      rating: Number(newRating),
      comment: newComment,
      photo: reviewPhoto,
      isVerified: isVerifiedReview
    };

    try {
      const apiHost = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
      const res = await fetch(`${apiHost}/reviews`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(reviewData)
      });

      if (!res.ok) throw new Error("API post returned bad status");
      const savedReview = await res.json();
      setReviewsList([savedReview, ...reviewsList]);
    } catch (err) {
      console.warn("⚠️ API review post failed. Appending review locally as mock fallback.", err.message);
      
      const newReview = {
        id: Date.now(),
        author: newAuthor,
        rating: newRating,
        date: today,
        comment: newComment,
        photo: reviewPhoto,
        isVerified: isVerifiedReview
      };
      setReviewsList([newReview, ...reviewsList]);
    }

    setNewAuthor("");
    setNewComment("");
    setNewRating(5);
    setReviewPhoto("");
    setIsVerifiedReview(false);
    setReviewSubmitted(true);

    setTimeout(() => {
      setReviewSubmitted(false);
    }, 4000);
  };

  // Submit prescription form
  const handlePrescriptionSubmit = async (e) => {
    e.preventDefault();
    if (!prescriptionForm.name.trim() || !prescriptionForm.phone.trim()) {
      alert("Please enter patient name and phone number!");
      return;
    }

    try {
      const apiHost = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
      const res = await fetch(`${apiHost}/prescriptions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(prescriptionForm)
      });

      if (!res.ok) throw new Error("API post returned bad status");
      setPrescriptionSaved(true);
      alert("✓ Prescription saved! Your details are prefilled for WhatsApp.");
    } catch (err) {
      console.warn("⚠️ API prescription post failed. Saving locally.", err.message);
      setPrescriptionSaved(true);
      alert("✓ Prescription loaded! Your details are prefilled for WhatsApp.");
    }
  };

  // Math for review stats
  const reviewStats = useMemo(() => {
    if (reviewsList.length === 0) {
      return { average: product.rating, counts: [0, 0, 0, 0, 0], total: 0 };
    }

    const total = reviewsList.length;
    let sum = 0;
    const counts = [0, 0, 0, 0, 0]; // index 0 for 1 star, 4 for 5 stars

    reviewsList.forEach((r) => {
      sum += r.rating;
      const index = Math.min(Math.max(Math.round(r.rating) - 1, 0), 4);
      counts[index]++;
    });

    return {
      average: (sum / total).toFixed(1),
      counts: counts.reverse(), // reverse so index 0 corresponds to 5 stars
      total
    };
  }, [reviewsList, product.rating]);

  // Active frame image file path
  const activeFrameImg = selectedColor?.images?.[0] || "";

  return (
    <div className={styles.container}>
      {/* Breadcrumbs */}
      <nav className={styles.breadcrumbs}>
        <Link href="/">Home</Link>
        <span className={styles.breadcrumbsSeparator}>/</span>
        <Link href="/products">Shop</Link>
        <span className={styles.breadcrumbsSeparator}>/</span>
        <Link href={`/products?category=${product.category}`}>
          {product.category.charAt(0).toUpperCase() + product.category.slice(1).replace("-", " ")}
        </Link>
        <span className={styles.breadcrumbsSeparator}>/</span>
        <span className={styles.breadcrumbsActive}>{product.name}</span>
      </nav>

      {/* Product Information and Gallery Grid */}
      <div className={styles.mainGrid}>
        {/* Left Column: Image Gallery */}
        <div className={styles.galleryContainer}>
          <div className={styles.mainImageWrapper}>
            <img
              src={activeImage}
              alt={`${product.name} - ${selectedColor.name}`}
              className={styles.mainImage}
            />
          </div>
          {/* Thumbnails if multiple exist */}
          {galleryImages.length > 1 && (
            <div className={styles.thumbnailRow}>
              {galleryImages.map((img, index) => (
                <button
                  key={index}
                  type="button"
                  className={`${styles.thumbnailBtn} ${activeImageIndex === index ? styles.thumbnailBtnActive : ""}`}
                  onClick={() => {
                    setActiveImage(img);
                    setActiveImageIndex(index);
                  }}
                >
                  <img src={img} alt="Thumbnail view" className={styles.thumbnailImg} />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Details & Actions */}
        <div className={styles.infoColumn}>
          <span className={styles.categoryTag}>{product.category.replace("-", " ")}</span>
          <h1 className={styles.productName}>{product.name}</h1>
          <span className={styles.productCode}>Product Code: {product.code}</span>

          {/* Rating summary */}
          <div className={styles.ratingRow}>
            <span className={styles.stars}>{"★".repeat(Math.round(reviewStats.average)) + "☆".repeat(5 - Math.round(reviewStats.average))}</span>
            <span className={styles.ratingText}>
              {reviewStats.average} out of 5 ({reviewStats.total} {reviewStats.total === 1 ? "review" : "reviews"})
            </span>
          </div>

          {/* Price box */}
          <div className={styles.priceBox}>
            <span className={styles.price}>₹{product.price.toLocaleString("en-IN")}</span>
            {product.originalPrice && (
              <>
                <span className={styles.originalPrice}>₹{product.originalPrice.toLocaleString("en-IN")}</span>
                <span className={styles.saveBadge}>
                  Save {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                </span>
              </>
            )}
          </div>

          <p className={styles.description}>{product.description}</p>

          {/* Option Selector: Colors */}
          <div className={styles.optionsSection}>
            <h4 className={styles.sectionTitle}>Select Color: <span className={styles.colorName}>{selectedColor.name}</span></h4>
            <div className={styles.colorList}>
              {product.colors.map((color, idx) => (
                <button
                  key={idx}
                  type="button"
                  className={`${styles.colorOption} ${selectedColor.name === color.name ? styles.colorOptionActive : ""}`}
                  style={{ backgroundColor: color.hex }}
                  title={color.name}
                  onClick={() => handleColorChange(color)}
                />
              ))}
            </div>
          </div>

          {/* Specifications Table */}
          {product.specs && product.specs.frameWidth !== "N/A" && (
            <div className={styles.specsSection}>
              <h4 className={styles.sectionTitle}>Frame Specifications</h4>
              <table className={styles.specsTable}>
                <tbody>
                  <tr>
                    <td className={styles.specsLabel}>Frame Shape</td>
                    <td className={styles.specsValue}>{product.shape.charAt(0).toUpperCase() + product.shape.slice(1)}</td>
                  </tr>
                  <tr>
                    <td className={styles.specsLabel}>Gender Suitability</td>
                    <td className={styles.specsValue}>{product.gender.charAt(0).toUpperCase() + product.gender.slice(1)}</td>
                  </tr>
                  <tr>
                    <td className={styles.specsLabel}>Frame Width</td>
                    <td className={styles.specsValue}>{product.specs.frameWidth}</td>
                  </tr>
                  <tr>
                    <td className={styles.specsLabel}>Bridge Width</td>
                    <td className={styles.specsValue}>{product.specs.bridgeWidth}</td>
                  </tr>
                  <tr>
                    <td className={styles.specsLabel}>Temple Length</td>
                    <td className={styles.specsValue}>{product.specs.templeLength}</td>
                  </tr>
                  <tr>
                    <td className={styles.specsLabel}>Lens Height</td>
                    <td className={styles.specsValue}>{product.specs.lensHeight}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}

          {/* Call to Actions */}
          <div className={styles.actionRow}>
            {/* Launch Try-On Button (Only for Eyeglasses/Sunglasses) */}
            {(product.category === "eyeglasses" || product.category === "sunglasses") && (
              <button
                type="button"
                className={styles.vtoLaunchBtn}
                onClick={() => setIsTryOnOpen(true)}
              >
                🕶️ Try On Virtually
              </button>
            )}

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.whatsappBtn}
              onClick={logInquiryClick}
            >
              <svg viewBox="0 0 24 24">
                <path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984a9.96 9.96 0 0 0 1.333 4.982L2 22l5.202-1.362a9.932 9.932 0 0 0 4.81 1.237h.005c5.507 0 9.99-4.479 9.99-9.986 0-2.67-1.037-5.18-2.92-7.062A9.923 9.923 0 0 0 12.012 2zm5.727 14.126c-.32.9-1.854 1.748-2.528 1.87-.61.11-1.39.172-2.28-.115-.572-.184-1.32-.472-2.26-.882-3.99-1.744-6.57-5.836-6.77-6.104-.2-.27-1.48-1.987-1.48-3.793 0-1.807.94-2.697 1.27-3.048.33-.35.73-.44.97-.44h.7c.22 0 .47-.02.69.5.24.57.82 2.01.89 2.16.07.15.12.32.02.52-.1.2-.15.3-.3.48-.15.18-.32.4-.45.54-.15.15-.3.32-.13.62.17.3.77 1.28 1.66 2.08 1.15 1.03 2.12 1.35 2.42 1.5.3.15.48.12.66-.08.18-.2.78-.92.99-1.23.2-.31.42-.25.7-.15.28.1 1.79.85 2.1 1 .31.15.52.22.6.35.07.13.07.76-.25 1.66z" />
              </svg>
              Inquire on WhatsApp
            </a>

            {/* Expandable Prescription Section */}
            {(product.category === "eyeglasses" || product.category === "sunglasses" || product.category === "contact-lenses") && (
              <div className={styles.prescriptionAccordion}>
                <button
                  type="button"
                  className={styles.accordionHeader}
                  onClick={() => setIsPrescriptionOpen(!isPrescriptionOpen)}
                >
                  <span>📋 {prescriptionSaved ? "Lens Prescription Added" : "Add Lens Prescription"}</span>
                  <span className={styles.accordionArrow}>{isPrescriptionOpen ? "▲" : "▼"}</span>
                </button>
                {isPrescriptionOpen && (
                  <div className={styles.accordionContent}>
                    {prescriptionSaved && (
                      <div className={styles.prescriptionSuccessInfo}>
                        ✓ Prescription details pre-filled. Click &quot;Inquire on WhatsApp&quot; above to send.
                      </div>
                    )}
                    <form onSubmit={handlePrescriptionSubmit} className={styles.prescriptionForm}>
                      <div className={styles.prescFormGrid}>
                        <div className={styles.prescGroup}>
                          <label>Patient Full Name *</label>
                          <input
                            type="text"
                            required
                            placeholder="Enter name"
                            value={prescriptionForm.name}
                            onChange={(e) => setPrescriptionForm({ ...prescriptionForm, name: e.target.value })}
                          />
                        </div>
                        <div className={styles.prescGroup}>
                          <label>Phone Number *</label>
                          <input
                            type="tel"
                            required
                            placeholder="Enter contact number"
                            value={prescriptionForm.phone}
                            onChange={(e) => setPrescriptionForm({ ...prescriptionForm, phone: e.target.value })}
                          />
                        </div>
                      </div>

                      <div className={styles.gridTable}>
                        <div className={styles.gridRowHeader}>
                          <div>Eye</div>
                          <div>SPH (Spherical)</div>
                          <div>CYL (Cylindrical)</div>
                          <div>Axis (Tilt)</div>
                        </div>
                        
                        <div className={styles.gridRow}>
                          <div className={styles.eyeLabel}>OD (Right Eye)</div>
                          <div>
                            <select
                              value={prescriptionForm.odSph}
                              onChange={(e) => setPrescriptionForm({ ...prescriptionForm, odSph: e.target.value })}
                            >
                              {SPH_VALUES.map(v => <option key={v} value={v}>{v}</option>)}
                            </select>
                          </div>
                          <div>
                            <select
                              value={prescriptionForm.odCyl}
                              onChange={(e) => setPrescriptionForm({ ...prescriptionForm, odCyl: e.target.value })}
                            >
                              {CYL_VALUES.map(v => <option key={v} value={v}>{v}</option>)}
                            </select>
                          </div>
                          <div>
                            <input
                              type="number"
                              min="0"
                              max="180"
                              placeholder="0"
                              value={prescriptionForm.odAxis}
                              onChange={(e) => setPrescriptionForm({ ...prescriptionForm, odAxis: e.target.value })}
                            />
                          </div>
                        </div>

                        <div className={styles.gridRow}>
                          <div className={styles.eyeLabel}>OS (Left Eye)</div>
                          <div>
                            <select
                              value={prescriptionForm.osSph}
                              onChange={(e) => setPrescriptionForm({ ...prescriptionForm, osSph: e.target.value })}
                            >
                              {SPH_VALUES.map(v => <option key={v} value={v}>{v}</option>)}
                            </select>
                          </div>
                          <div>
                            <select
                              value={prescriptionForm.osCyl}
                              onChange={(e) => setPrescriptionForm({ ...prescriptionForm, osCyl: e.target.value })}
                            >
                              {CYL_VALUES.map(v => <option key={v} value={v}>{v}</option>)}
                            </select>
                          </div>
                          <div>
                            <input
                              type="number"
                              min="0"
                              max="180"
                              placeholder="0"
                              value={prescriptionForm.osAxis}
                              onChange={(e) => setPrescriptionForm({ ...prescriptionForm, osAxis: e.target.value })}
                            />
                          </div>
                        </div>
                      </div>

                      <div className={styles.prescFormGrid} style={{ marginTop: "16px" }}>
                        <div className={styles.prescGroup}>
                          <label>Pupillary Distance (PD) mm (Optional)</label>
                          <input
                            type="number"
                            min="40"
                            max="80"
                            placeholder="e.g. 62"
                            value={prescriptionForm.pd}
                            onChange={(e) => setPrescriptionForm({ ...prescriptionForm, pd: e.target.value })}
                          />
                        </div>
                        <div className={styles.prescGroup}>
                          <label>Doctor&apos;s Slip (Image) (Optional)</label>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => {
                              const file = e.target.files[0];
                              if (file) {
                                const reader = new FileReader();
                                reader.onload = (event) => {
                                  setPrescriptionForm({ ...prescriptionForm, slipUrl: event.target.result });
                                };
                                reader.readAsDataURL(file);
                              }
                            }}
                          />
                          {prescriptionForm.slipUrl && (
                            <span className={styles.uploadedFileName}>✓ Image Attached</span>
                          )}
                        </div>
                      </div>

                      <div className={styles.prescriptionActions}>
                        <button type="submit" className={styles.savePrescBtn}>
                          Save & Apply Prescription
                        </button>
                        {prescriptionSaved && (
                          <button
                            type="button"
                            className={styles.clearPrescBtn}
                            onClick={() => {
                              setPrescriptionForm({
                                name: "",
                                phone: "",
                                odSph: "0.00",
                                odCyl: "0.00",
                                odAxis: "0",
                                osSph: "0.00",
                                osCyl: "0.00",
                                osAxis: "0",
                                pd: "",
                                slipUrl: ""
                              });
                              setPrescriptionSaved(false);
                            }}
                          >
                            Reset Form
                          </button>
                        )}
                      </div>
                    </form>
                  </div>
                )}
              </div>
            )}

            <div className={styles.eyeTestBox}>
              <span className={styles.eyeTestIcon}>👁️</span>
              <div className={styles.eyeTestText}>
                <h4>Free Eye Testing in Store</h4>
                <p>Every Saturday & Sunday. Visit us at Shivaji Chowk, Gaurakshan Complex, Arvi to check your eyes with advanced equipment.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Try-On Overlay Modal */}
      {isTryOnOpen && (
        <div className={styles.vtoOverlay}>
          <div className={styles.vtoModal}>
            <button
              type="button"
              className={styles.vtoCloseBtn}
              onClick={handleCloseTryOn}
              aria-label="Close Virtual Try-On"
            >
              ✕
            </button>
            <h2 className={styles.vtoModalTitle}>Virtual Try-On Room</h2>
            <p className={styles.vtoModalSubtitle}>
              Overlay this frame on your face photo or live camera stream. Adjust fit using sliders.
            </p>

            <div className={styles.vtoWorkspace}>
              <div className={styles.vtoMirror}>
                {isWebcamActive && (
                  <video
                    ref={videoRef}
                    playsInline
                    muted
                    className={styles.vtoVideo}
                  ></video>
                )}

                {uploadedFaceImage && (
                  <img
                    src={uploadedFaceImage}
                    alt="Uploaded face profile"
                    className={styles.vtoBgImage}
                  />
                )}

                {!isWebcamActive && !uploadedFaceImage && (
                  <div className={styles.vtoPlaceholder}>
                    <span className={styles.vtoPlaceholderIcon}>👤</span>
                    <h3>Mirror Offline</h3>
                    <p>Provide a face photo to visualize this frame on you.</p>
                    <div className={styles.vtoUploadRow}>
                      <label className={styles.vtoFileInputLabel}>
                        Upload Face Photo
                        <input
                          type="file"
                          accept="image/*"
                          ref={fileInputRef}
                          onChange={handleFaceUpload}
                          style={{ display: "none" }}
                        />
                      </label>
                      <button
                        type="button"
                        className={styles.vtoWebcamBtn}
                        onClick={() => {
                          setIsWebcamActive(true);
                          setUploadedFaceImage(null);
                        }}
                      >
                        Use Live Camera
                      </button>
                    </div>
                  </div>
                )}

                {(isWebcamActive || uploadedFaceImage) && (
                  <div className={styles.vtoMirrorControls}>
                    {uploadedFaceImage && (
                      <button
                        type="button"
                        className={styles.vtoRoundBtn}
                        onClick={() => fileInputRef.current?.click()}
                        title="Upload New Photo"
                      >
                        📁
                      </button>
                    )}
                    {isWebcamActive && (
                      <button
                        type="button"
                        className={styles.vtoRoundBtn}
                        onClick={() => {
                          setIsWebcamActive(false);
                          stopWebcam();
                        }}
                        title="Stop Live Stream"
                      >
                        ⏹️
                      </button>
                    )}
                    <button
                      type="button"
                      className={styles.vtoRoundBtn}
                      onClick={() => {
                        setUploadedFaceImage(null);
                        setIsWebcamActive(false);
                        stopWebcam();
                      }}
                      title="Clear Mirror"
                    >
                      ✕
                    </button>
                  </div>
                )}

                {(isWebcamActive || uploadedFaceImage) && activeFrameImg && (
                  <img
                    src={activeFrameImg}
                    alt={product.name}
                    className={styles.vtoFrameOverlay}
                    style={{
                      position: "absolute",
                      left: "50%",
                      top: "42%",
                      width: "45%",
                      transform: `translate(-50%, -50%) translate(${offsetX}px, ${offsetY}px) scale(${scale / 100}) rotate(${rotation}deg)`,
                      pointerEvents: "none"
                    }}
                  />
                )}
              </div>

              {(isWebcamActive || uploadedFaceImage) && (
                <div className={styles.vtoSliders}>
                  <div className={styles.vtoSliderGroup}>
                    <div className={styles.vtoSliderLabel}>
                      <span>Frame Size</span>
                      <span>{scale}%</span>
                    </div>
                    <input
                      type="range"
                      min="50"
                      max="180"
                      value={scale}
                      onChange={(e) => setScale(Number(e.target.value))}
                    />
                  </div>

                  <div className={styles.vtoSliderGroup}>
                    <div className={styles.vtoSliderLabel}>
                      <span>Horizontal Position</span>
                      <span>{offsetX}px</span>
                    </div>
                    <input
                      type="range"
                      min="-150"
                      max="150"
                      value={offsetX}
                      onChange={(e) => setOffsetX(Number(e.target.value))}
                    />
                  </div>

                  <div className={styles.vtoSliderGroup}>
                    <div className={styles.vtoSliderLabel}>
                      <span>Vertical Position</span>
                      <span>{offsetY}px</span>
                    </div>
                    <input
                      type="range"
                      min="-150"
                      max="150"
                      value={offsetY}
                      onChange={(e) => setOffsetY(Number(e.target.value))}
                    />
                  </div>

                  <div className={styles.vtoSliderGroup}>
                    <div className={styles.vtoSliderLabel}>
                      <span>Frame Tilt</span>
                      <span>{rotation}°</span>
                    </div>
                    <input
                      type="range"
                      min="-45"
                      max="45"
                      value={rotation}
                      onChange={(e) => setRotation(Number(e.target.value))}
                    />
                  </div>

                  <button
                    type="button"
                    className={styles.vtoResetBtn}
                    onClick={handleResetSliders}
                  >
                    Reset Alignment
                  </button>
                </div>
              )}
            </div>

            <div className={styles.vtoFooter}>
              <span>Trying: <strong>{product.name}</strong> ({selectedColor.name})</span>
              <button
                type="button"
                className={styles.vtoCloseActionBtn}
                onClick={handleCloseTryOn}
              >
                Close Mirror
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reviews Tab Section */}
      <section className={styles.reviewsSection}>
        <h2 className={styles.sectionTitle} style={{ fontSize: "1.4rem", marginBottom: "30px" }}>Customer Reviews</h2>

        <div className={styles.reviewsGrid}>
          {/* Rating metrics summary */}
          <div className={styles.reviewsSummary}>
            <div className={styles.ratingLarge}>{reviewStats.average}</div>
            <span className={styles.ratingMax}>out of 5</span>
            <div className={styles.stars} style={{ fontSize: "1.2rem", margin: "10px 0" }}>
              {"★".repeat(Math.round(reviewStats.average)) + "☆".repeat(5 - Math.round(reviewStats.average))}
            </div>
            <p style={{ fontSize: "0.85rem", color: "var(--color-text-secondary)" }}>
              Based on {reviewStats.total} {reviewStats.total === 1 ? "rating" : "ratings"}
            </p>

            {/* Rating breakdown bars */}
            <div style={{ marginTop: "24px" }}>
              {reviewStats.counts.map((count, index) => {
                const starsCount = 5 - index;
                const percentage = reviewStats.total > 0 ? (count / reviewStats.total) * 100 : 0;
                return (
                  <div key={index} className={styles.ratingBarRow}>
                    <span className={styles.ratingBarLabel}>{starsCount} Stars</span>
                    <div className={styles.ratingBarOuter}>
                      <div className={styles.ratingBarInner} style={{ width: `${percentage}%` }} />
                    </div>
                    <span className={styles.ratingBarCount}>{count}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* List and Submission Form */}
          <div>
            <div className={styles.reviewsList}>
              {reviewsList.length > 0 ? (
                reviewsList.map((rev, index) => (
                  <div key={rev._id || rev.id || index} className={styles.reviewCard}>
                    <div className={styles.reviewHeader}>
                      <span className={styles.reviewAuthor}>{rev.author}</span>
                      <span className={styles.reviewDate}>{rev.date}</span>
                    </div>
                    
                    <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "10px" }}>
                      <div className={styles.stars}>
                        {"★".repeat(Math.round(rev.rating || 5)) + "☆".repeat(5 - Math.round(rev.rating || 5))}
                      </div>
                      {rev.isVerified && (
                        <span className={styles.verifiedBadge}>
                          ✓ Verified Buyer
                        </span>
                      )}
                    </div>

                    <p className={styles.reviewComment}>{rev.comment}</p>
                    
                    {rev.photo && (
                      <div className={styles.reviewPhotoAttachment}>
                        <img src={rev.photo} alt="User submitted product photo" />
                      </div>
                    )}
                  </div>
                ))
              ) : (
                <p style={{ color: "var(--color-text-secondary)", fontStyle: "italic" }}>
                  No reviews yet for this product. Be the first to write a review below!
                </p>
              )}
            </div>

            {/* Write a review form */}
            <form className={styles.reviewForm} onSubmit={handleReviewSubmit}>
              <h3 className={styles.sectionTitle} style={{ marginBottom: "20px" }}>Share Your Feedback</h3>
              
              {reviewSubmitted && (
                <div style={{
                  background: "#eafaf1",
                  border: "1px solid #4CAF7D",
                  color: "#2e7d56",
                  padding: "12px",
                  borderRadius: "6px",
                  marginBottom: "20px",
                  fontSize: "0.9rem"
                }}>
                  ✓ Review submitted successfully!
                </div>
              )}

              <div className={styles.formGrid}>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>Your Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your name"
                    className={styles.formInput}
                    value={newAuthor}
                    onChange={(e) => setNewAuthor(e.target.value)}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>Rating</label>
                  <div className={styles.ratingSelect}>
                    {[1, 2, 3, 4, 5].map((val) => (
                      <span
                        key={val}
                        className={`${styles.ratingStar} ${newRating >= val ? styles.ratingStarActive : ""}`}
                        onClick={() => setNewRating(val)}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                </div>

                <div className={`${styles.formGroup} ${styles.formGroupFull}`}>
                  <label className={styles.formLabel}>Review Comments</label>
                  <textarea
                    required
                    placeholder="Tell us what you liked about this eyewear..."
                    className={styles.formTextarea}
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                  />
                </div>

                {/* Upload Review Photo & Verified Checkbox */}
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>Attach Photo (Optional)</label>
                  <input
                    type="file"
                    accept="image/*"
                    className={styles.formInput}
                    onChange={(e) => {
                      const file = e.target.files[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onload = (event) => {
                          setReviewPhoto(event.target.result); // Base64 encoding
                        };
                        reader.readAsDataURL(file);
                      }
                    }}
                  />
                  {reviewPhoto && (
                    <div className={styles.reviewPhotoPreview}>
                      <img src={reviewPhoto} alt="Review attachment preview" />
                      <button type="button" onClick={() => setReviewPhoto("")}>Remove</button>
                    </div>
                  )}
                </div>

                <div className={styles.formGroup} style={{ justifyContent: "center" }}>
                  <label className={styles.checkboxLabel}>
                    <input
                      type="checkbox"
                      checked={isVerifiedReview}
                      onChange={(e) => setIsVerifiedReview(e.target.checked)}
                    />
                    <span>I bought this item from Wankhede Optical (Verified Buyer)</span>
                  </label>
                </div>
              </div>

              <button type="submit" className={styles.submitBtn}>Submit Review</button>
            </form>
          </div>
        </div>
      </section>

      {/* Related Products Carousel */}
      {relatedProducts.length > 0 && (
        <section className={styles.relatedSection}>
          <h2 className={styles.relatedTitle}>You May Also Like</h2>
          <div className={styles.relatedGrid}>
            {relatedProducts.map((p) => {
              const discountPercentage = p.originalPrice ? Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100) : 0;
              return (
                <div key={p.id} className={styles.relatedCard} style={{
                  background: "var(--color-surface)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "var(--border-radius-lg)",
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                  position: "relative"
                }}>
                  {p.isNew && (
                    <span style={{
                      position: "absolute",
                      top: "12px",
                      left: "12px",
                      background: "var(--color-accent)",
                      color: "white",
                      fontSize: "0.7rem",
                      fontWeight: "600",
                      padding: "3px 8px",
                      borderRadius: "3px",
                      textTransform: "uppercase"
                    }}>
                      New
                    </span>
                  )}
                  <Link href={`/products/${p.id}`} style={{
                    background: "#f5f5f2",
                    aspectRatio: "4/3",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "16px"
                  }}>
                    <img src={p.colors[0].images[0]} alt={p.name} style={{
                      maxWidth: "100%",
                      maxHeight: "100%",
                      objectFit: "contain"
                    }} />
                  </Link>
                  <div style={{ padding: "16px", display: "flex", flexDirection: "column", flexGrow: 1 }}>
                    <span style={{ fontSize: "0.7rem", color: "var(--color-text-secondary)", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "4px" }}>
                      {p.category.replace("-", " ")}
                    </span>
                    <Link href={`/products/${p.id}`} style={{ textDecoration: "none" }}>
                      <h4 style={{ fontSize: "0.95rem", color: "var(--color-primary)", fontWeight: "600", margin: "0 0 6px 0", lineHeight: "1.3" }}>{p.name}</h4>
                    </Link>
                    <span style={{ fontSize: "1.1rem", fontWeight: "700", color: "var(--color-primary)" }}>₹{p.price.toLocaleString("en-IN")}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
