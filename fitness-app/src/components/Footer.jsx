// src/components/Footer.jsx
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer-wrapper">
      
      {/* Top thin footer bar */}
      <div className="footer-bar footer-bar-top">
        <div className="logo">SmartHealth</div>

        <ul className="nav-links">
          <li>Home</li>
          <li>Product</li>
          <li>Services</li>
          <li>Blog</li>
          <li>Pricing</li>
        </ul>

        <span className="copyright">© 2026 SmartHealth</span>
      </div>

      {/* Main footer */}
      <div className="footer-main">
        <div className="logo center">SmartHealth</div>

        <ul className="nav-links center">
          <li>Homepage</li>
          <li>Products</li>
          <li>Services</li>
          <li>About Us</li>
          <li>Contact Us</li>
        </ul>

        <div className="social-icons">
          <i className="fab fa-facebook-f"></i>
          <i className="fab fa-x-twitter"></i>
          <i className="fab fa-instagram"></i>
          <i className="fab fa-linkedin-in"></i>
        </div>
      </div>

      {/* Bottom thin footer bar */}
      <div className="footer-bar footer-bar-bottom">
        <div className="logo">SmartHealth</div>
        <span className="copyright">© 2026 SmartHealth</span>

        <div className="social-icons small">
          <i className="fab fa-facebook-f"></i>
          <i className="fab fa-x-twitter"></i>
          <i className="fab fa-linkedin-in"></i>
          <i className="fab fa-instagram"></i>
        </div>
      </div>

    </footer>
  );
};

export default Footer;
