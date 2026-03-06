import "./ProductFilters.css";

const ProductFilters = ({
  brands,
  selectedBrand,
  onBrandChange,
  priceRange,
  onPriceChange,
}) => {
  return (
    <aside className="filters">
      {/* BRAND FILTER */}
      <div className="filter-block">
        <h4>Brand</h4>
        {brands.map((brand) => (
          <label key={brand}>
            <input
              type="radio"
              name="brand"
              checked={selectedBrand === brand}
              onChange={() => onBrandChange(brand)}
            />
            {brand}
          </label>
        ))}
        <button onClick={() => onBrandChange("ALL")}>Clear</button>
      </div>

      {/* PRICE FILTER */}
      <div className="filter-block">
        <h4>Max Price</h4>
        <input
          type="range"
          min="2000"
          max="10000"
          step="500"
          value={priceRange}
          onChange={(e) => onPriceChange(+e.target.value)}
        />
        <span>₹{priceRange}</span>
      </div>
    </aside>
  );
};

export default ProductFilters;
