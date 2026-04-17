function ProductGallery({ product }) {
  const galleryImages = Array.from({ length: 4 }, (_, index) => ({
    id: index,
    alt: index === 0 ? product.title : "",
  }));

  return (
    <section className="product-gallery" aria-labelledby="product-gallery-title">
      <header className="sr-only">
        <h2 id="product-gallery-title">Product gallery</h2>
      </header>

      <button
        className="wishlist-button"
        type="button"
        aria-label="Add item to wishlist"
      >
        <svg
          aria-hidden="true"
          className="wishlist-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <path d="M12 20.5 4.9 13.7a4.8 4.8 0 0 1 6.8-6.8L12 7.2l.3-.3a4.8 4.8 0 0 1 6.8 6.8Z" />
        </svg>
      </button>

      <div className="gallery-grid">
        {galleryImages.map((image) => (
          <figure className="gallery-card" key={image.id}>
            <img
              className="gallery-image"
              src={product.image}
              alt={image.alt}
              aria-hidden={image.alt ? undefined : true}
            />
          </figure>
        ))}
      </div>

      <div className="gallery-mobile-controls" aria-hidden="true">
        <div className="gallery-dots">
          <span className="gallery-dot is-active" />
          <span className="gallery-dot" />
          <span className="gallery-dot" />
          <span className="gallery-dot" />
        </div>
        <div className="gallery-progress">
          <span className="gallery-progress-bar" />
        </div>
      </div>
    </section>
  );
}

export default ProductGallery;
