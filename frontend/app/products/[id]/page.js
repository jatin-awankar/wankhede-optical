import { products } from "../../data/productsData";
import ProductDetailClient from "./ProductDetailClient";
import Link from "next/link";
import styles from "./product-detail.module.css";

async function getProduct(id) {
  try {
    const apiHost = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
    const res = await fetch(`${apiHost}/products/${id}`, { cache: "no-store" });
    if (res.ok) {
      const data = await res.json();
      if (data) return data;
    }
  } catch (err) {
    console.warn(`⚠️ Server-side API fetch failed for product "${id}". Using static fallback.`, err.message);
  }
  return products.find((p) => p.id === id);
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const product = await getProduct(id);
  if (!product) {
    return {
      title: "Product Not Found | Wankhede Optical",
    };
  }
  return {
    title: `${product.name} — Premium Eyewear | Wankhede Optical`,
    description: `${product.description} Shop high-quality frames at Wankhede Optical in Arvi. Price: ₹${product.price.toLocaleString("en-IN")}.`,
  };
}

export default async function ProductDetailPage({ params }) {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) {
    return (
      <div className={styles.errorContainer}>
        <h1 className={styles.errorTitle}>Product Not Found</h1>
        <p className={styles.errorText}>
          The product you are looking for does not exist or has been removed from our catalog.
        </p>
        <Link href="/products" className={styles.backBtn}>
          Back to Catalog
        </Link>
      </div>
    );
  }

  // Find related products (same category or same shape, excluding the current one)
  const relatedProducts = products
    .filter((p) => p.id !== product.id && (p.category === product.category || p.shape === product.shape))
    .slice(0, 4);

  return (
    <ProductDetailClient product={product} relatedProducts={relatedProducts} />
  );
}
