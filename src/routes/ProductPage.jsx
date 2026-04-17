import { useEffect, useState } from "react";

import ProductGallery from "../components/ProductGallery";
import ProductInfo from "../components/ProductInfo";
import "../styles/product.css";

const PRODUCT_API_URL = "https://fakestoreapi.com/products/1";

const accordionItems = [
  {
    title: "SIZE & FIT",
    content:
      "Designed for an easy regular fit. Choose your usual size for the intended look, or size up for a roomier feel.",
  },
  {
    title: "HIGHLIGHTS",
    content:
      "Soft fabric, polished finish details, and a versatile shape that works well as an everyday wardrobe staple.",
  },
  {
    title: "DESCRIPTION",
    content:
      "A clean assessment-ready product detail layout with simple structure, clear spacing, and room to expand.",
  },
];

const colorOptions = [
  { name: "Rose", value: "#d7a49c" },
  { name: "Sand", value: "#d8d0c3" },
  { name: "Espresso", value: "#60453c" },
];

const sizeOptions = ["XS", "S", "M", "L", "XL"];

function ProductPage() {
  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedColor, setSelectedColor] = useState(colorOptions[0].name);
  const [selectedSize, setSelectedSize] = useState("M");

  useEffect(() => {
    const abortController = new AbortController();

    async function loadProduct() {
      try {
        setIsLoading(true);
        setError("");

        const response = await fetch(PRODUCT_API_URL, {
          signal: abortController.signal,
        });

        if (!response.ok) {
          throw new Error("Unable to load product details.");
        }

        const data = await response.json();
        setProduct(data);
      } catch (fetchError) {
        if (fetchError.name !== "AbortError") {
          setError(fetchError.message || "Something went wrong.");
        }
      } finally {
        if (!abortController.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadProduct();

    return () => {
      abortController.abort();
    };
  }, []);

  return (
    <main className="page-shell product-page">
      {isLoading ? (
        <section className="product-status" aria-live="polite">
          <p>Loading product...</p>
        </section>
      ) : null}

      {error ? (
        <section
          className="product-status product-status-error"
          role="alert"
          aria-live="assertive"
        >
          <p>{error}</p>
        </section>
      ) : null}

      {product ? (
        <div className="product-layout">
          <ProductGallery product={product} />
          <ProductInfo
            product={product}
            accordionItems={accordionItems}
            colorOptions={colorOptions}
            selectedColor={selectedColor}
            onColorSelect={setSelectedColor}
            sizeOptions={sizeOptions}
            selectedSize={selectedSize}
            onSizeSelect={setSelectedSize}
          />
        </div>
      ) : null}
    </main>
  );
}

export default ProductPage;
