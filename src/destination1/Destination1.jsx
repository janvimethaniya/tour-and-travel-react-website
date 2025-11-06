import React, { useState, useEffect } from "react";
import "./destonation.css";
import Navbar from "../componet/Navbar";
import Footer from "../footer/Footer";

// ---------- Slider Images ----------
import img1 from "../assets/tokyo.jpg";
import img2 from "../assets/tahiland.jpg";
import img3 from "../assets/bali.jpg";
import img4 from "../assets/puket.jpg";
import img5 from "../assets/maxico.jpg";

// ---------- Package Images ----------
import pkg1 from "../assets/p.jpg";
import pkg2 from "../assets/m.jpg";
import pkg3 from "../assets/d.jpg";
import pkg4 from "../assets/s.jpg";
import pkg5 from "../assets/s1.jpg";
import pkg6 from "../assets/b1.jpg";
import pkg7 from "../assets/l.jpg";
import pkg8 from "../assets/r.jpg";

const Destination1 = () => {
  // ---------- SLIDER ----------
  const slides = [
    { src: img1, title: "Tokyo, Japan" },
    { src: img2, title: "Bangkok, Thailand" },
    { src: img3, title: "Bali, Indonesia" },
    { src: img4, title: "Phuket, Thailand" },
    { src: img5, title: "Cancun, Mexico" },
  ];

  const [index, setIndex] = useState(0);
  const nextSlide = () => setIndex((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setIndex((prev) => (prev - 1 + slides.length) % slides.length);

  // Auto Slide
  useEffect(() => {
    const timer = setInterval(nextSlide, 4000);
    return () => clearInterval(timer);
  }, []);

  // ---------- PACKAGES ----------
  const packages = [
    { img: pkg1, name: "Paris", rating: 4.8, price: "₹25,000", desc: "City of love and lights." },
    { img: pkg2, name: "Maldives", rating: 4.9, price: "₹40,000", desc: "Heavenly island resort." },
    { img: pkg3, name: "Dubai", rating: 4.7, price: "₹35,000", desc: "Luxury meets adventure." },
    { img: pkg4, name: "Switzerland", rating: 4.9, price: "₹60,000", desc: "Snow-capped beauty." },
    { img: pkg5, name: "Singapore", rating: 4.6, price: "₹30,000", desc: "Modern city paradise." },
    { img: pkg6, name: "Bali", rating: 4.8, price: "₹32,000", desc: "Peaceful island retreat." },
    { img: pkg7, name: "London", rating: 4.7, price: "₹55,000", desc: "Historic charm meets modern life." },
    { img: pkg8, name: "Rome", rating: 4.8, price: "₹42,000", desc: "The heart of ancient culture." },
  ];

  return (
    <div className="destination-page">
      <Navbar />
<div className="header">weekendmock</div>
      {/* ---------- SLIDER ---------- */}
      <section className="slider-section">
        <h2 className="heading">Weekendmonks</h2>
        <div className="slider-container">
          <button className="arrow left" onClick={prevSlide}>❮</button>
          <div className="slider-track" style={{ transform: `translateX(-${index * 100}%)` }}>
            {slides.map((img, i) => (
              <div className="slide" key={i}>
                <img src={img.src} alt={img.title} />
                <div className="slide-overlay">
                  <h3>{img.title}</h3>
                </div>
              </div>
            ))}
          </div>
          <button className="arrow right" onClick={nextSlide}>❯</button>
        </div>
      </section>

      {/* ---------- PACKAGE SECTION ---------- */}
      <section className="card-section">
        <h2 className="section-heading">Exclusive Tour Packages</h2>
        <div className="card-container">
          {packages.map((pkg, i) => (
            <div className="card" key={i}>
              <img src={pkg.img} alt={pkg.name} />
              <div className="card-content">
                <h3>{pkg.name}</h3>
                <p>{pkg.desc}</p>
                <div className="card-info">
                  <span className="rating">⭐ {pkg.rating}</span>
                  <span className="price">{pkg.price}</span>
                </div>
                <button className="add-btn">Add to Cart</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Destination1;
