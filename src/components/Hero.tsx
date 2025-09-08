import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../App.css";
import { Link } from "react-router-dom";

const Hero: React.FC = () => {
  return (
    <section className="hero">
      <div className="hero-overlay">
        <h1 className="hero-title">早坂組</h1>
        <div className="hero-buttons d-flex justify-content-center gap-3">
          <Link to="/services" className="btn btn-outline-light btn-lg">
            施工事例を見る
          </Link>
          <Link to="/contact" className="btn btn-primary btn-lg">
            お問い合わせ
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;
