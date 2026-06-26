import "./Navbar.css";
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../services/api";

export default function Navbar() {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    fetchCartCount();
  }, []);

  const fetchCartCount = async () => {
    try {
      const res = await API.get("/cart");

      setCartCount(res.data.length);
    } catch (error) {
      console.log(error);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    alert("Logged Out Successfully");
    navigate("/login");
  };

  return (
    <header className="navbar">
      <div className="logo">
        MINI<span>STORE</span>
      </div>

      <nav>
        <Link to="/">Home</Link>

        <Link to="/">Shop</Link>

        <Link to="/cart">
          Cart
          <span className="badge">{cartCount}</span>
        </Link>

        <Link to="/orders">Orders</Link>

        {token ? (
          <button
            onClick={logout}
            className="logout-btn"
          >
            Logout
          </button>
        ) : (
          <>
            <Link to="/login">Login</Link>

            <Link
              to="/register"
              className="register"
            >
              Register
            </Link>
          </>
        )}
      </nav>
    </header>
  );
}