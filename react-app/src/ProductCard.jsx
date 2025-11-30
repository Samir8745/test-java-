// src/ProductCard.jsx
export default function ProductCard({ title, price, description, imageUrl }) {
  return (
    <div className="product-card">
      <img src={imageUrl} alt={title} className="product-img" />

      <h2>{title}</h2>
      <p>{description}</p>
      <h3>Rs.{price}</h3>
    </div>
  );
}