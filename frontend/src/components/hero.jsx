import "./Hero.css";
import heroImage from "../assets/hero.png";

export default function Hero() {
  return (
    <section className="hero">

      <div className="hero-left">

        <p className="tagline">
          AUTUMN / WINTER 2026
        </p>

        <h1>
          The art of <span>modern</span> shopping.
        </h1>

        <p className="hero-text">
          Discover premium products crafted for people
          who appreciate quality, elegance and simplicity.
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

      <div className="hero-right">

        <img
          src={heroImage}
          alt="Hero"
        />

      </div>

    </section>
  );
}