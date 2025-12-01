export default function About() {
  return (
    <div id="about">
      {/* Page Header Start */}
      <div className="page-header mb-0">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <h2>About Us</h2>
            </div>
            <div className="col-12">
              <a href="#home">Home</a>
              <a href="#about">About Us</a>
            </div>
          </div>
        </div>
      </div>
      {/* Page Header End */}

      {/* Food Start */}
      <div className="food mt-0">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-4">
              <div className="food-item">
                <i className="flaticon-burger"></i>
                <h2>Burgers</h2>
                <p>
                  Lorem ipsum dolor sit amet elit. Phasel nec pretium mi. Curabit facilis ornare velit non vulputa. Aliquam metus tortor auctor quis sem.
                </p>
                <a href="">View Menu</a>
              </div>
            </div>
            <div className="col-md-4">
              <div className="food-item">
                <i className="flaticon-snack"></i>
                <h2>Snacks</h2>
                <p>
                  Lorem ipsum dolor sit amet elit. Phasel nec pretium mi. Curabit facilis ornare velit non vulputa. Aliquam metus tortor auctor quis sem.
                </p>
                <a href="">View Menu</a>
              </div>
            </div>
            <div className="col-md-4">
              <div className="food-item">
                <i className="flaticon-cocktail"></i>
                <h2>Beverages</h2>
                <p>
                  Lorem ipsum dolor sit amet elit. Phasel nec pretium mi. Curabit facilis ornare velit non vulputa. Aliquam metus tortor auctor quis sem.
                </p>
                <a href="">View Menu</a>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Food End */}

      {/* About Start */}
      <div className="about">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div className="about-img">
                <img src="/img/about.jpg" alt="Image" />
                <button type="button" className="btn-play" data-toggle="modal" data-src="https://www.youtube.com/embed/DWRcNpR6Kdc" data-target="#videoModal">
                  <span></span>
                </button>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="about-content">
                <div className="section-header">
                  <p>About Us</p>
                  <h2>Cooking Since 1990</h2>
                </div>
                <div className="about-text">
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus nec pretium mi. Curabitur facilisis ornare velit non vulputate. Aliquam metus tortor, auctor id gravida condimentum, viverra quis sem.
                  </p>
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus nec pretium mi. Curabitur facilisis ornare velit non vulputate. Aliquam metus tortor, auctor id gravida condimentum, viverra quis sem. Curabitur non nisl nec nisi scelerisque maximus.
                  </p>
                  <a className="btn custom-btn" href="">
                    Book A Table
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* About End */}
    </div>
  )
}
