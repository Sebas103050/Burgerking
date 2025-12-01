export default function Feature() {
  return (
    <div id="feature">
      {/* Page Header Start */}
      <div className="page-header">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <h2>Why Choose Us</h2>
            </div>
            <div className="col-12">
              <a href="#home">Home</a>
              <a href="#feature">Features</a>
            </div>
          </div>
        </div>
      </div>
      {/* Page Header End */}

      {/* Feature Start */}
      <div className="feature">
        <div className="container">
          <div className="row">
            <div className="col-lg-5">
              <div className="section-header">
                <p>Why Choose Us</p>
                <h2>Our Key Features</h2>
              </div>
              <div className="feature-text">
                <div className="feature-img">
                  <div className="row">
                    <div className="col-6">
                      <img src="/img/feature-1.jpg" alt="Image" />
                    </div>
                    <div className="col-6">
                      <img src="/img/feature-2.jpg" alt="Image" />
                    </div>
                    <div className="col-6">
                      <img src="/img/feature-3.jpg" alt="Image" />
                    </div>
                    <div className="col-6">
                      <img src="/img/feature-4.jpg" alt="Image" />
                    </div>
                  </div>
                </div>
                <p>
                  Lorem ipsum dolor sit amet consec adipis elit. Phasel nec preti mi. Curabit facilis ornare velit non vulputa. Aliquam metus tortor, auctor id gravida condime, viverra quis sem.
                </p>
                <a className="btn custom-btn" href="">
                  Book A Table
                </a>
              </div>
            </div>
            <div className="col-lg-7">
              <div className="row">
                <div className="col-sm-6">
                  <div className="feature-item">
                    <i className="flaticon-cooking"></i>
                    <h3>World's best Chef</h3>
                    <p>Lorem ipsum dolor sit amet elit. Phasel nec preti mi. Curabit facilis ornare velit non vulput metus tortor</p>
                  </div>
                </div>
                <div className="col-sm-6">
                  <div className="feature-item">
                    <i className="flaticon-vegetable"></i>
                    <h3>Natural ingredients</h3>
                    <p>Lorem ipsum dolor sit amet elit. Phasel nec preti mi. Curabit facilis ornare velit non vulput metus tortor</p>
                  </div>
                </div>
              </div>
              <div className="row">
                <div className="col-sm-6">
                  <div className="feature-item">
                    <i className="flaticon-medal"></i>
                    <h3>Best quality products</h3>
                    <p>Lorem ipsum dolor sit amet elit. Phasel nec preti mi. Curabit facilis ornare velit non vulput metus tortor</p>
                  </div>
                </div>
                <div className="col-sm-6">
                  <div className="feature-item">
                    <i className="flaticon-meat"></i>
                    <h3>Fresh vegetables & Meat</h3>
                    <p>Lorem ipsum dolor sit amet elit. Phasel nec preti mi. Curabit facilis ornare velit non vulput metus tortor</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Feature End */}
    </div>
  )
}
