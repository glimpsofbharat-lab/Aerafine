import React from "react";

const Mens = () => {
  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">Men’s Collection</h2>
      <div className="row">
        {[1,2,3,4,5,6].map((item) => (
          <div className="col-md-4 col-6 mb-4" key={item}>
            <div className="card shadow-sm position-relative">
              <img src="https://via.placeholder.com/300" className="card-img-top" alt="men" />
              <button className="btn btn-light position-absolute top-0 end-0 m-2">❤️</button>
              <div className="card-body text-center">
                <h6>Men’s Jewellery {item}</h6>
                <p>₹2499</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Mens;
