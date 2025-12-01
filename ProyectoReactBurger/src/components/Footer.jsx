export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <div className="footer">
      <div className="container">
        <div className="row">
          <div className="col-lg-3 col-md-6">
            <div className="footer-contact">
              <h2>
                Get In <span>Touch</span>
              </h2>
              <p>
                <i className="fa fa-map-marker-alt"></i>123 Burger Street, Food City
              </p>
              <p>
                <i className="fa fa-phone-alt"></i>+1 (234) 567-89
              </p>
              <p>
                <i className="fa fa-envelope"></i>info@burgerking.com
              </p>
              <div className="footer-social">
                <a href="#">
                  <i className="fab fa-twitter"></i>
                </a>
                <a href="#">
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a href="#">
                  <i className="fab fa-youtube"></i>
                </a>
                <a href="#">
                  <i className="fab fa-instagram"></i>
                </a>
              </div>
            </div>
          </div>
          <div className="col-lg-3 col-md-6">
            <div className="footer-link">
              <h2>Quick Links</h2>
              <a href="#about">About Us</a>
              <a href="#contact">Contact Us</a>
              <a href="#privacy">Privacy Policy</a>
              <a href="#terms">Terms & Condition</a>
            </div>
          </div>
          <div className="col-lg-3 col-md-6">
            <div className="footer-link">
              <h2>Popular Links</h2>
              <a href="#menu">Menu</a>
              <a href="#booking">Booking</a>
              <a href="#blog">Blog</a>
              <a href="#faq">FAQ</a>
            </div>
          </div>
          <div className="col-lg-3 col-md-6">
            <div className="footer-newsletter">
              <h2>Newsletter</h2>
              <p>Subscribe to our newsletter to get latest updates and exclusive offers.</p>
              <div className="form">
                <input type="text" placeholder="Your Email" />
                <button type="submit" className="btn custom-btn">Sign Up</button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="copyright">
        <div className="container">
          <p>
            &copy; <a href="#">{currentYear} Burger King</a>. All Right Reserved.
          </p>
        </div>
      </div>
    </div>
  )
}
