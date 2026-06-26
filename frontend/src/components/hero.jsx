import "./Hero.css";
import heroImage from "../assets/hero.jpg";

export default function Hero() {
  return (
    <section className="hero">

      <div className="hero-left">

        <p className="tagline">
          SALE 2026
        </p>

        <h1>
          The  <span>modern</span> Electric Store.
        </h1>

        <p className="hero-text">
         Power Your World with the Latest Tech
        </p>

        <div className="hero-buttons">

          <button className="primary-btn">
            Shop Now
          </button>

          <button className="secondary-btn">
            Explore
          </button>

        </div>

      </div>


    </section>
  );
}