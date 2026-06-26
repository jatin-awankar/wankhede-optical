"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { products } from "../data/productsData";
import styles from "./try-on.module.css";

// We only want to try on products that are Eyeglasses or Sunglasses
const TRYON_PRODUCTS = products.filter(
  (p) => p.category === "eyeglasses" || p.category === "sunglasses"
);

export default function TryOnPage() {
  const [selectedProduct, setSelectedProduct] = useState(TRYON_PRODUCTS[0]);
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  
  // Photo states
  const [uploadedImage, setUploadedImage] = useState(null);
  const [isWebcamActive, setIsWebcamActive] = useState(false);
  const [stream, setStream] = useState(null);

  // Position sliders states
  const [scale, setScale] = useState(100); // percentage (50 to 200)
  const [offsetX, setOffsetX] = useState(0); // px (-200 to 200)
  const [offsetY, setOffsetY] = useState(0); // px (-200 to 200)
  const [rotation, setRotation] = useState(0); // degrees (-45 to 45)

  const videoRef = useRef(null);
  const fileInputRef = useRef(null);

  const stopWebcam = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
    }
  };

  // Handle webcam stream start/stop
  useEffect(() => {
    let activeStream = null;
    if (isWebcamActive) {
      navigator.mediaDevices
        .getUserMedia({ video: { width: 640, height: 480 } })
        .then((mediaStream) => {
          activeStream = mediaStream;
          setStream(mediaStream);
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
  }, [isWebcamActive]);

  // Upload file handler
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setIsWebcamActive(false); // turn off camera
    stopWebcam();

    const reader = new FileReader();
    reader.onload = (event) => {
      setUploadedImage(event.target.result); // Base64 data URL
    };
    reader.readAsDataURL(file);
  };

  // Reset sizing sliders
  const handleResetSliders = () => {
    setScale(100);
    setOffsetX(0);
    setOffsetY(0);
    setRotation(0);
  };

  // WhatsApp redirect pre-filled message generator
  const getWhatsAppInquiryUrl = () => {
    const number = "919422906969";
    const origin = typeof window !== "undefined" ? window.location.origin : "http://localhost:3000";
    const colorName = selectedProduct.colors[selectedColorIndex]?.name || "Default";
    const message = `Hi Wankhede Optical, I tried on this frame in your Virtual Try-On Room and really liked the style:
- Name: ${selectedProduct.name}
- Code: ${selectedProduct.code}
- Selected Color: ${colorName}
- Details Link: ${origin}/products/${selectedProduct.id}

Is this style currently in stock at your Shivaji Chowk, Arvi showroom?`;
    return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
  };

  // Switch product helper
  const handleProductSwitch = (prod) => {
    setSelectedProduct(prod);
    setSelectedColorIndex(0);
  };

  // Active frame image file path
  const activeFrameImg = selectedProduct.colors[selectedColorIndex]?.images[0] || "";

  return (
    <div className={styles.container}>
      {/* Header */}
      <section className={styles.header}>
        <h1 className={styles.title}>Virtual Try-On Room</h1>
        <p className={styles.subtitle}>
          Upload a face photo or turn on your camera to overlay and align any frame from our premium collection.
        </p>
      </section>

      {/* Main Grid */}
      <div className={styles.room}>
        {/* Left Workspace */}
        <div className={styles.workspace}>
          {/* Mirror Canvas Container */}
          <div className={styles.mirrorWrapper}>
            {/* 1. Camera active stream */}
            {isWebcamActive && (
              <video
                ref={videoRef}
                playsInline
                muted
                className={styles.mirrorVideo}
              ></video>
            )}

            {/* 2. Uploaded image background */}
            {uploadedImage && (
              <img
                src={uploadedImage}
                alt="Uploaded face profile"
                className={styles.mirrorBgImage}
              />
            )}

            {/* 3. Empty State / Placeholder */}
            {!isWebcamActive && !uploadedImage && (
              <div className={styles.placeholderArea}>
                <span className={styles.placeholderIcon}>👤</span>
                <h3>Mirror Offline</h3>
                <p>Upload a face portrait or stream live from your webcam to begin.</p>
                <div className={styles.uploadRow}>
                  <label className={styles.fileInputLabel}>
                    Upload Photo
                    <input
                      type="file"
                      accept="image/*"
                      ref={fileInputRef}
                      onChange={handleFileUpload}
                      style={{ display: "none" }}
                    />
                  </label>
                  <button
                    type="button"
                    className={styles.webcamBtn}
                    onClick={() => {
                      setIsWebcamActive(true);
                      setUploadedImage(null);
                    }}
                  >
                    Use Live Camera
                  </button>
                </div>
              </div>
            )}

            {/* Floating Topbar Control buttons */}
            {(isWebcamActive || uploadedImage) && (
              <div className={styles.mirrorControls}>
                {uploadedImage && (
                  <button
                    type="button"
                    className={styles.controlRoundBtn}
                    title="Change Photo"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    📁
                  </button>
                )}
                {isWebcamActive && (
                  <button
                    type="button"
                    className={styles.controlRoundBtn}
                    title="Stop Webcam"
                    onClick={() => {
                      setIsWebcamActive(false);
                      stopWebcam();
                    }}
                  >
                    ⏹️
                  </button>
                )}
                <button
                  type="button"
                  className={styles.controlRoundBtn}
                  title="Clear Mirror"
                  onClick={() => {
                    setUploadedImage(null);
                    setIsWebcamActive(false);
                    stopWebcam();
                  }}
                >
                  ✕
                </button>
              </div>
            )}

            {/* 4. DRAGGABLE/TRANSLATABLE GLASSES OVERLAY */}
            {(isWebcamActive || uploadedImage) && activeFrameImg && (
              <img
                src={activeFrameImg}
                alt={selectedProduct.name}
                className={styles.frameOverlay}
                style={{
                  position: "absolute",
                  left: "50%",
                  top: "42%", // average eye level placement
                  width: "45%", // base size
                  transform: `translate(-50%, -50%) translate(${offsetX}px, ${offsetY}px) scale(${scale / 100}) rotate(${rotation}deg)`,
                }}
              />
            )}
          </div>

          {/* Positioning Sliders */}
          {(isWebcamActive || uploadedImage) && (
            <div className={styles.slidersPanel}>
              {/* Scale */}
              <div className={styles.sliderGroup}>
                <div className={styles.sliderLabelRow}>
                  <span>Frame Size</span>
                  <span className={styles.sliderValue}>{scale}%</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="180"
                  value={scale}
                  className={styles.sliderInput}
                  onChange={(e) => setScale(Number(e.target.value))}
                />
              </div>

              {/* Offset X */}
              <div className={styles.sliderGroup}>
                <div className={styles.sliderLabelRow}>
                  <span>Horizontal Alignment</span>
                  <span className={styles.sliderValue}>{offsetX}px</span>
                </div>
                <input
                  type="range"
                  min="-150"
                  max="150"
                  value={offsetX}
                  className={styles.sliderInput}
                  onChange={(e) => setOffsetX(Number(e.target.value))}
                />
              </div>

              {/* Offset Y */}
              <div className={styles.sliderGroup}>
                <div className={styles.sliderLabelRow}>
                  <span>Vertical Alignment</span>
                  <span className={styles.sliderValue}>{offsetY}px</span>
                </div>
                <input
                  type="range"
                  min="-150"
                  max="150"
                  value={offsetY}
                  className={styles.sliderInput}
                  onChange={(e) => setOffsetY(Number(e.target.value))}
                />
              </div>

              {/* Rotation */}
              <div className={styles.sliderGroup}>
                <div className={styles.sliderLabelRow}>
                  <span>Frame Tilt</span>
                  <span className={styles.sliderValue}>{rotation}°</span>
                </div>
                <input
                  type="range"
                  min="-45"
                  max="45"
                  value={rotation}
                  className={styles.sliderInput}
                  onChange={(e) => setRotation(Number(e.target.value))}
                />
              </div>

              {/* Reset Button */}
              <button
                type="button"
                className={styles.resetBtn}
                onClick={handleResetSliders}
              >
                Reset Alignment
              </button>
            </div>
          )}

          {/* Bottom CTA Block */}
          <div className={styles.roomBottom}>
            <div className={styles.ctaDetails}>
              <h3>Trying on: {selectedProduct.name}</h3>
              <p>
                Code: {selectedProduct.code} | Price: ₹
                {selectedProduct.price.toLocaleString("en-IN")}
              </p>
            </div>
            <a
              href={getWhatsAppInquiryUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.whatsappShareBtn}
            >
              <svg viewBox="0 0 24 24">
                <path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984a9.96 9.96 0 0 0 1.333 4.982L2 22l5.202-1.362a9.932 9.932 0 0 0 4.81 1.237h.005c5.507 0 9.99-4.479 9.99-9.986 0-2.67-1.037-5.18-2.92-7.062A9.923 9.923 0 0 0 12.012 2zm5.727 14.126c-.32.9-1.854 1.748-2.528 1.87-.61.11-1.39.172-2.28-.115-.572-.184-1.32-.472-2.26-.882-3.99-1.744-6.57-5.836-6.77-6.104-.2-.27-1.48-1.987-1.48-3.793 0-1.807.94-2.697 1.27-3.048.33-.35.73-.44.97-.44h.7c.22 0 .47-.02.69.5.24.57.82 2.01.89 2.16.07.15.12.32.02.52-.1.2-.15.3-.3.48-.15.18-.32.4-.45.54-.15.15-.3.32-.13.62.17.3.77 1.28 1.66 2.08 1.15 1.03 2.12 1.35 2.42 1.5.3.15.48.12.66-.08.18-.2.78-.92.99-1.23.2-.31.42-.25.7-.15.28.1 1.79.85 2.1 1 .31.15.52.22.6.35.07.13.07.76-.25 1.66z" />
              </svg>
              Inquire on WhatsApp
            </a>
          </div>
        </div>

        {/* Right Sidebar Product Selectors */}
        <aside className={styles.sidebar}>
          <h3 className={styles.sidebarTitle}>Select Eyewear</h3>
          <div className={styles.productList}>
            {TRYON_PRODUCTS.map((prod) => {
              const isActive = selectedProduct.id === prod.id;
              return (
                <div
                  key={prod.id}
                  className={`${styles.productItem} ${
                    isActive ? styles.productItemActive : ""
                  }`}
                  onClick={() => handleProductSwitch(prod)}
                >
                  <img
                    src={prod.colors[0].images[0]}
                    alt={prod.name}
                    className={styles.productThumb}
                  />
                  <div className={styles.productDetails}>
                    <span className={styles.productName}>{prod.name}</span>
                    <span className={styles.productCode}>{prod.code}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </aside>
      </div>
    </div>
  );
}
