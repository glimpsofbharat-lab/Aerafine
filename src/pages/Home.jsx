import React from "react";
import { Link } from "react-router-dom";
import girl from '../assets/img1.png'
import banner from '../assets/img2.png'
import boy from '../assets/img3.png'


const Home = () => {
  return (
    <div className="container-fluid p-0">

      {/* Hero Banner */}
      <div className="text-center bg-dark text-white py-5">
        <h1 className="display-4">✨ Discover Timeless Jewellery ✨</h1>
        <p className="lead">Crafted with love, designed for you.</p>
        <Link to="/collections" className="btn btn-warning mt-3">
          Shop Now
        </Link>
      </div>

      {/* Most Gifted */}
      <div className="container my-5">
        <h2 className="mb-4 text-center">Most Gifted</h2>
        <div className="row">
          {[1, 2, 3, 4].map((item) => (
            <div className="col-md-3 col-6 mb-4" key={item}>
              <div className="card shadow-sm">
                <img src={girl} className="card-img-top" alt="jewellery" />
                <div className="card-body text-center">
                  <h6 className="card-title">Jewellery {item}</h6>
                  <p>⭐⭐⭐⭐☆ (120)</p>
                  <p>
                    <span className="text-danger fw-bold">₹999</span>{" "}
                    <del className="text-muted">₹1499</del>
                  </p>
                  <button className="btn btn-sm btn-outline-warning">Add to Cart</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Shop By Price */}
      <div className="container my-5">
        <h2 className="mb-4 text-center">Shop By Price</h2>
        <div className="row">
          {["Under ₹1000", "₹1000 - ₹5000", "Above ₹5000"].map((range, idx) => (
            <div className="col-md-4 col-12 mb-3" key={idx}>
              <div className="card text-center p-4 shadow-sm">
                <h5>{range}</h5>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Gifting Guide */}
      <div className="container my-5">
        <h2 className="mb-4 text-center">Gifting Guide</h2>
        <div className="row">
          {["Mother", "Brother", "Sister", "Husband", "Wife", "Friends"].map((person, idx) => (
            <div className="col-6 col-md-2 mb-3" key={idx}>
              <div className="card shadow-sm text-center">
                <img src={banner} className="card-img-top" alt={person} />
                <div className="card-body p-2">
                  <p className="mb-0">{person}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Men’s Collection */}
      <div className="container my-5">
        <h2 className="mb-4 text-center">Men’s Collection</h2>
        <div className="row">
          {[1, 2, 3, 4].map((item) => (
            <div className="col-md-3 col-6 mb-4" key={item}>
              <div className="card shadow-sm">
                <img src={boy} className="card-img-top" alt="men jewellery" />
                <div className="card-body text-center">
                  <h6>Men’s Jewellery {item}</h6>
                  <p>₹1999</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Call to Action */}
      <div className="text-center bg-warning py-5">
        <h3>Want to see more?</h3>
        <Link to="/collections" className="btn btn-dark mt-3">Explore More</Link>
      </div>
    </div>
  );
};

export default Home;
