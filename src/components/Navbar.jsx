// import React from "react";
// import { Link, NavLink } from "react-router-dom";
// import "../App.css";

// const Navbar = () => {
//   return (
//     <>
//       {/* Promo Header */}

//       {/* <div className="promo-marquee">
//     <p>
//       🎉 Flat <span className="highlight">15% OFF</span> on Silver & Gold Jewellery ✨ | Free Shipping on Orders Above ₹999 🚚 | Shop Now at <span className="brand">AeraFine</span>
//     </p>
//   </div> */}
//       <div className="promo-bar">
//         🎀 Welcome to <span className="brand">AeraFine</span>! Get{" "}
//         <span className="highlight">15% OFF</span> on your first order. 🎀
//       </div>

//       <nav className="navbar navbar-expand-lg bg-dark navbar-dark py-3 shadow-sm">
//         <div className="container-fluid">
//           {/* Logo / Brand */}
//           <Link
//             className="navbar-brand fs-3 fw-bold text-uppercase text-warning"
//             to="/"
//           >
//             ✨ AeraFine
//           </Link>

//           {/* Mobile Toggle */}
//           <button
//             className="navbar-toggler"
//             type="button"
//             data-bs-toggle="collapse"
//             data-bs-target="#navbarNav"
//             aria-controls="navbarNav"
//             aria-expanded="false"
//             aria-label="Toggle navigation"
//           >
//             <span className="navbar-toggler-icon"></span>
//           </button>

//           {/* Links */}
//           <div className="collapse navbar-collapse" id="navbarNav">
//             <ul className="navbar-nav ms-auto text-uppercase fw-semibold">
//               <li className="nav-item">
//                 <NavLink
//                   to="/"
//                   className={({ isActive }) =>
//                     `nav-link ${isActive ? "text-warning" : "text-light"}`
//                   }
//                 >
//                   Home
//                 </NavLink>
//               </li>
//               <li className="nav-item">
//                 <NavLink
//                   to="/collections"
//                   className={({ isActive }) =>
//                     `nav-link ${isActive ? "text-warning" : "text-light"}`
//                   }
//                 >
//                   Collections
//                 </NavLink>
//               </li>
//               <li className="nav-item">
//                 <NavLink
//                   to="/about"
//                   className={({ isActive }) =>
//                     `nav-link ${isActive ? "text-warning" : "text-light"}`
//                   }
//                 >
//                   About Us
//                 </NavLink>
//               </li>
//               <li className="nav-item">
//                 <NavLink
//                   to="/contact"
//                   className={({ isActive }) =>
//                     `nav-link ${isActive ? "text-warning" : "text-light"}`
//                   }
//                 >
//                   Contact
//                 </NavLink>
//               </li>
//             </ul>

//             {/* Right side buttons */}
//             <div className="d-flex ms-lg-3">
//               <Link
//                 to="/collections"
//                 className="btn btn-outline-warning btn-sm me-2"
//               >
//                 💍 Shop Now
//               </Link>
//               <Link to="/cart" className="btn btn-warning btn-sm">
//                 🛒 Cart
//               </Link>
//             </div>
//           </div>
//         </div>
//       </nav>
//     </>
//   );
// };

// export default Navbar;

import React from "react";
import { Link, NavLink } from "react-router-dom";
import { FaStore, FaUser, FaHeart, FaShoppingCart, FaSearch, FaMapMarkerAlt } from "react-icons/fa";
import "../App.css";
import PincodeSelector from "./PincodeSelector";

const Navbar = () => {
  return (
    <>
      {/* Promo Banner */}
      <div className="promo-bar">
        🎀 Welcome to <span className="brand">AeraFine</span>! Enjoy{" "}
        <span className="highlight">15% OFF</span> on Silver & Gold Jewellery ✨
      </div>

      {/* Top Header */}
      <div className="top-header bg-light py-2 shadow-sm">
        <div className="container d-flex justify-content-between align-items-center flex-wrap">
          {/* Brand */}
          <Link className="navbar-brand fs-3 fw-bold text-dark" to="/">
            ✨ Aerafine
          </Link>

          {/* Pincode & Search */}
          <div className="d-flex align-items-center flex-grow-1 mx-3">
            {/* Pincode Box */}
            {/* <div className="pincode-box d-flex align-items-center border rounded px-2 me-3">
              <FaMapMarkerAlt className="me-2 text-danger" />
              <span className="small">Deliver to <strong>201306</strong></span>
            </div> */}
            <PincodeSelector />

            {/* Search */}
            <div className="search-box flex-grow-1 position-relative">
              <input
                type="text"
                className="form-control rounded-pill ps-4"
                placeholder='Search "Rings, Evil Eye, Bracelets..."'
              />
              <FaSearch className="search-icon position-absolute top-50 end-0 translate-middle-y me-3 text-secondary" />
            </div>
          </div>

          {/* Icons */}
          <div className="d-flex align-items-center gap-3 mt-2 mt-lg-0">
            <Link to="/stores" className="text-dark text-decoration-none">
              <FaStore /> <span className="d-none d-md-inline">Stores</span>
            </Link>
            <Link to="/account" className="text-dark text-decoration-none">
              <FaUser /> <span className="d-none d-md-inline">Account</span>
            </Link>
            <Link to="/wishlist" className="text-dark text-decoration-none">
              <FaHeart /> <span className="d-none d-md-inline">Wishlist</span>
            </Link>
            <Link to="/cart" className="text-dark text-decoration-none">
              <FaShoppingCart /> <span className="d-none d-md-inline">Cart</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark py-2">
        <div className="container">
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav mx-auto text-uppercase fw-semibold">
              <li className="nav-item">
                <NavLink to="/categories" className="nav-link">Shop by Category</NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/gold" className="nav-link">Gold with Lab Diamonds</NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/gift-card" className="nav-link">AF Gift Card</NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/gift-store" className="nav-link">Gift Store</NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/Mens" className="nav-link">Men's Jewellery</NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/latest" className="nav-link">Latest Collections</NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/more" className="nav-link">More at AF</NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;

