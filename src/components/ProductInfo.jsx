import Accordion from "./Accordion";

function ProductInfo({
  product,
  accordionItems,
  colorOptions,
  selectedColor,
  onColorSelect,
  sizeOptions,
  selectedSize,
  onSizeSelect,
}) {
  const installmentPrice = (product.price / 4).toFixed(2);

  return (
    <section className="product-info" aria-labelledby="product-info-title">
      <div className="product-badges" aria-label="Product labels">
        <span className="product-badge">BEST SELLER</span>
        <span className="product-badge">NEW COLOR</span>
      </div>

      <div className="product-summary">
        <h1 className="product-title" id="product-info-title">
          {product.title}
        </h1>

        <div className="product-price-row">
          <p className="product-price">${product.price.toFixed(2)}</p>
          <p className="product-stock">In Stock</p>
        </div>

        <p className="product-payment-note">
          Or 4 interest free payments of <strong>${installmentPrice}</strong>
        </p>
      </div>

      <section className="option-group" aria-labelledby="color-heading">
        <div className="option-header">
          <h2 className="option-label" id="color-heading">
            COLOR: <span>{selectedColor}</span>
          </h2>
        </div>

        <div
          className="swatch-list"
          role="radiogroup"
          aria-labelledby="color-heading"
        >
          {colorOptions.map((color) => (
            <button
              key={color.name}
              className={`swatch-button${
                selectedColor === color.name ? " is-selected" : ""
              }`}
              type="button"
              onClick={() => onColorSelect(color.name)}
              role="radio"
              aria-checked={selectedColor === color.name}
              aria-label={`Select ${color.name}`}
              style={{ "--swatch-color": color.value }}
            />
          ))}
        </div>
      </section>

      <section className="option-group" aria-labelledby="size-heading">
        <div className="option-header">
          <h2 className="option-label" id="size-heading">
            SIZE
          </h2>
          <button className="size-guide-button" type="button">
            Size guide
          </button>
        </div>

        <div
          className="size-list"
          role="radiogroup"
          aria-labelledby="size-heading"
        >
          {sizeOptions.map((size) => (
            <button
              key={size}
              className={`size-button${
                selectedSize === size ? " is-selected" : ""
              }`}
              type="button"
              onClick={() => onSizeSelect(size)}
              role="radio"
              aria-checked={selectedSize === size}
            >
              {size}
            </button>
          ))}
        </div>
      </section>

      <button className="add-to-bag-button" type="button">
        ADD 1 ITEM TO BAG
      </button>

      <section className="product-details" aria-label="Product details">
        {accordionItems.map((item, index) => (
          <Accordion
            key={item.title}
            title={item.title}
            content={index === 2 ? product.description : item.content}
          />
        ))}
      </section>
    </section>
  );
}

export default ProductInfo;
