import { Suspense } from "react";
import ProductsListClient from "./ProductsListClient";

export const metadata = {
  title: "Shop Premium Eyewear | Wankhede Optical",
  description: "Explore our collection of premium eyeglasses, sunglasses, contact lenses, and accessories. Premium quality, customizable lenses, and free eye testing in Arvi.",
};

export default function ProductsPage() {
  return (
    <Suspense fallback={
      <div style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        backgroundColor: "var(--color-background)",
        color: "var(--color-primary)",
        fontFamily: "var(--font-primary)",
        fontSize: "1.2rem"
      }}>
        Loading Wankhede Catalog...
      </div>
    }>
      <ProductsListClient />
    </Suspense>
  );
}
