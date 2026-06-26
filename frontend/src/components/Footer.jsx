import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">

        <div>
          <h2>MINISTORE</h2>
          <p>
            Premium shopping experience with modern UI and secure checkout.
          </p>
        </div>

        <div>
          <h3>Shop</h3>
          <a href="/">Products</a>
          <a href="/cart">Cart</a>
          <a href="/orders">Orders</a>
        </div>

        <div>
          <h3>Account</h3>
          <a href="/login">Login</a>
          <a href="/register">Register</a>
        </div>

        <div>
          <h3>Contact</h3>
          <p>support@ministore.com</p>
          <p>+92 300 1234567</p>
        </div>

      </div>

      <div className="footer-bottom">
        © 2026 MiniStore. All Rights Reserved.
      </div>
    </footer>
  );
}