
import "./ProductCard.css";

const productImages = {
  1: "https://p1-ofp.static.pub/medias/26844117209_ThinkBook16G8IALArcticGrey_202411250240111740617191391.png?width=1200&height=1200", // laptop
  2: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600", // Mobile
  3: "https://ronin.pk/cdn/shop/files/Blue01_2b9722f7-1e37-4191-9696-7786d6ff568c.webp?v=1781930767&width=2560", // headphone
};

export default function ProductCard({ product, addToCart }) {
  return (
    <div className="card">
      <div className="image-container">
        <img
          src={productImages[product.id]}
          alt={product.title}
        />

        <div className="wishlist">
          ♡
        </div>
      </div>

      <div className="card-body">
        <small>Premium Collection</small>

        <h2>{product.title}</h2>

        <p>{product.description}</p>

        <div className="price">
          <span>Rs {product.price}</span>

          <button onClick={() => addToCart(product.id)}>
            +
          </button>
        </div>
      </div>
    </div>
  );
}
