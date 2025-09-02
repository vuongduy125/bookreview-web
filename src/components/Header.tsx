import React, { useEffect } from "react";
// import { Offcanvas } from "bootstrap";

const Header: React.FC = () => {
  useEffect(() => {
  }, []);

  return (
    <>
      <nav className="navbar navbar-light bg-white py-2 border-bottom">
        <div className="container d-flex justify-content-between align-items-center">
          {/* Logo + brand */}
          <div className="d-flex align-items-center gap-2">
            <img
              src="https://img.icons8.com/emoji/48/books-emoji.png"
              style={{ height: 32 }}
              alt="Books"
            />
            <span className="navbar-brand mb-0 h5">Book Reviews</span>
          </div>

          {/* Desktop filter */}
          <div className="desktop-only d-flex align-items-center gap-2 flex-grow-1 justify-content-end">
            <input
              type="text"
              className="form-control form-control-sm w-25"
              placeholder="Search book title..."
            />
            <select className="form-select form-select-sm w-auto" defaultValue="">
              <option disabled value="">Categories</option>
              <option>Fiction</option>
              <option>Sci-fi</option>
              <option>Biography</option>
            </select>
            <select className="form-select form-select-sm w-auto" defaultValue="">
              <option disabled value="">Rating</option>
              <option>★★★★★</option>
              <option>★★★★☆</option>
              <option>★★★☆☆</option>
            </select>
            <button className="btn btn-primary btn-sm">Login</button>
          </div>

          {/* Hamburger toggle (mobile only) */}
          <button
            className="navbar-toggler mobile-only"
            type="button"
            data-bs-toggle="offcanvas"
            data-bs-target="#mobileMenu"
            aria-controls="mobileMenu"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>
        </div>
      </nav>

      {/* Mobile offcanvas menu */}
      <div
        className="offcanvas offcanvas-end"
        tabIndex={-1}
        id="mobileMenu"
        aria-labelledby="mobileMenuLabel"
         data-bs-backdrop="true"    // 👈 thêm dòng này
  data-bs-scroll="false"   
      >
        <div className="offcanvas-header">
          <h5 className="offcanvas-title" id="mobileMenuLabel">Menu</h5>
          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          />
        </div>
        <div className="offcanvas-body d-flex flex-column gap-3">
          <input type="text" className="form-control" placeholder="Search book title..." />
          <select className="form-select" defaultValue="">
            <option disabled value="">Categories</option>
            <option>Fiction</option>
            <option>Sci-fi</option>
            <option>Biography</option>
          </select>
          <select className="form-select" defaultValue="">
            <option disabled value="">Rating</option>
            <option>★★★★★</option>
            <option>★★★★☆</option>
            <option>★★★☆☆</option>
          </select>
          <button className="btn btn-primary">Login</button>
        </div>
      </div>
    </>
  );
};

export default Header;
