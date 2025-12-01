export default function Contact() {
  return (
    <div id="contact">
      {/* Page Header Start */}
      <div className="page-header mb-0">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <h2>Contact Us</h2>
            </div>
            <div className="col-12">
              <a href="#home">Home</a>
              <a href="#contact">Contact</a>
            </div>
          </div>
        </div>
      </div>
      {/* Page Header End */}

      {/* Contact Start */}
      <div className="contact">
        <div className="container">
          <div className="section-header text-center">
            <p>Contact Us</p>
            <h2>For Any Query</h2>
          </div>
          <div className="row">
            <div className="col-md-6">
              <div className="contact-information">
                <div className="contact-info">
                  <div className="contact-icon">
                    <i className="fa fa-map-marker-alt"></i>
                  </div>
                  <div className="contact-text">
                    <h3>Address</h3>
                    <p>123 Burger Street, Food City</p>
                  </div>
                </div>
                <div className="contact-info">
                  <div className="contact-icon">
                    <i className="fa fa-phone-alt"></i>
                  </div>
                  <div className="contact-text">
                    <h3>Phone</h3>
                    <p>+1 (234) 567-89</p>
                  </div>
                </div>
                <div className="contact-info">
                  <div className="contact-icon">
                    <i className="fa fa-envelope"></i>
                  </div>
                  <div className="contact-text">
                    <h3>Email</h3>
                    <p>info@burgerking.com</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="contact-form">
                <form>
                  <div className="form-group">
                    <input type="text" className="form-control" placeholder="Your Name" required />
                  </div>
                  <div className="form-group">
                    <input type="email" className="form-control" placeholder="Your Email" required />
                  </div>
                  <div className="form-group">
                    <textarea className="form-control" rows="5" placeholder="Message" required></textarea>
                  </div>
                  <div>
                    <button className="btn custom-btn" type="submit">
                      Send Message
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Contact End */}
    </div>
  )
}
