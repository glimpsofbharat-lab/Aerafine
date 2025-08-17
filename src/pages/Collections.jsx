import React from "react";
import five from '../assets/img5.png'

const Collections = () => {
  return (
    <div className="container my-5">
      <div className="row">
        
        {/* Sidebar */}
        <div className="col-md-3 mb-4">
          <div className="card shadow-sm p-3">
            <h5>Filters</h5>
            <hr />
            <h6>Price Range</h6>
            <input type="range" className="form-range" />
            <h6 className="mt-3">Jewellery Type</h6>
            <ul className="list-unstyled">
              <li><input type="checkbox" /> Rings</li>
              <li><input type="checkbox" /> Necklaces</li>
              <li><input type="checkbox" /> Bracelets</li>
            </ul>
            <h6>Occasion</h6>
            <ul className="list-unstyled">
              <li><input type="checkbox" /> Wedding</li>
              <li><input type="checkbox" /> Party</li>
            </ul>
            <h6>Color</h6>
            <ul className="list-unstyled">
              <li><input type="checkbox" /> Gold</li>
              <li><input type="checkbox" /> Silver</li>
            </ul>
            <h6>Stone Type</h6>
            <ul className="list-unstyled">
              <li><input type="checkbox" /> Diamond</li>
              <li><input type="checkbox" /> Ruby</li>
            </ul>
          </div>
        </div>

        {/* Product Grid */}
        <div className="col-md-9">
          <div className="row">
            {[1,2,3,4,5,6].map((item) => (
              <div className="col-md-4 col-6 mb-4" key={item}>
                <div className="card shadow-sm">
                  <img src={five} height={250} width={100} className="card-img-top" alt="product" />
                  <div className="card-body text-center">
                    <h6>Jewellery {item}</h6>
                    <p>⭐⭐⭐⭐☆</p>
                    <p><span className="fw-bold text-danger">₹1999</span> <del>₹2999</del></p>
                    <button className="btn btn-sm btn-outline-warning">Add to Cart</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Collections;
