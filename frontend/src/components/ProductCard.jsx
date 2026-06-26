import "./ProductCard.css";

export default function ProductCard({ product, addToCart }) {
  return (
   <div className="card">

  <div className="image-container">

    <img
      src="https://picsum.photos/500/350"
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