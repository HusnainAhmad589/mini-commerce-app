import { useEffect, useState } from "react";
import API from "../services/api";
import Hero from "../components/hero";
import ProductCard from "../components/ProductCard";
import "./Products.css";
import Footer from "../components/Footer";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await API.get("/products");
      setProducts(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (productId) => {
    try {
      await API.post("/cart", {
        cart_id: 1,
        product_id: productId,
        quantity: 1,
      });

      alert("Added To Cart");
    } catch (error) {
      console.log(error);
      alert("Failed To Add");
    }
  };

  if (loading) return <h2>Loading...</h2>;

return (
  <>

    <Hero />

    <section className="products">

      <div className="container">

        <h2 className="section-title">
          Featured <span className="gold">Products</span>
        </h2>

        <div className="products-grid">

          {products.map((product) => (

            <ProductCard
              key={product.id}
              product={product}
              addToCart={addToCart}
            />

          ))}

        </div>

      </div>

    </section>
    <Footer/>

  </>
);
}