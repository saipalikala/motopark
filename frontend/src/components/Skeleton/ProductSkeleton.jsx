import "./Skeleton.css";

const ProductSkeleton = ({ count = 6 }) => {
  return (
    <div className="skeleton-grid">
      {Array.from({ length: count }).map((_, i) => (
        <div className="skeleton-card" key={i}>
          <div className="skeleton-img shimmer" />
          <div className="skeleton-text shimmer" />
          <div className="skeleton-text small shimmer" />
          <div className="skeleton-btn shimmer" />
        </div>
      ))}
    </div>
  );
};

export default ProductSkeleton;
