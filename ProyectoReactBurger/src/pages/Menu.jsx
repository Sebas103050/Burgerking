
export default function Menu() {
  return (
    <div id="menu">
      {/* Page Header Start */}
      <div className="page-header mb-0">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <h2>Food Menu</h2>
            </div>
            <div className="col-12">
              <a href="#home">Home</a>
              <a href="#menu">Menu</a>
            </div>
          </div>
        </div>
      </div>
      {/* Page Header End */}

      {/* Food Categories Start */}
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
      {/* Food Categories End */}

      {/* Menu Items Start */}
      <div className="menu">
        <div className="container">
          <div className="section-header text-center">
            <p>Food Menu</p>
            <h2>Delicious Food Menu</h2>
          </div>
          <div className="menu-tab">
            <ul className="nav nav-pills justify-content-center">
              <li className="nav-item">
                <a className="nav-link active" data-toggle="pill" href="#burgers">
                  Burgers
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" data-toggle="pill" href="#snacks">
                  Snacks
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" data-toggle="pill" href="#beverages">
                  Beverages
                </a>
              </li>
            </ul>
            <div className="tab-content">
              <div id="burgers" className="container tab-pane active">
                <div className="row">
                  <div className="col-lg-7">
                    <div className="menu-item">
                      <div className="menu-img">
                        <img src="/img/menu-burger.jpg" alt="Image" />
                      </div>
                      <div className="menu-text">
                        <h3>
                          <span>Mini cheese Burger</span> <strong>$9.00</strong>
                        </h3>
                        <p>Lorem ipsum dolor sit amet elit. Phasel nec preti facil</p>
                      </div>
                    </div>
                    <div className="menu-item">
                      <div className="menu-img">
                        <img src="/img/menu-burger.jpg" alt="Image" />
                      </div>
                      <div className="menu-text">
                        <h3>
                          <span>Beef Burger</span> <strong>$12.00</strong>
                        </h3>
                        <p>Lorem ipsum dolor sit amet elit. Phasel nec preti facil</p>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-5">
                    <div className="menu-item">
                      <div className="menu-img">
                        <img src="/img/menu-burger.jpg" alt="Image" />
                      </div>
                      <div className="menu-text">
                        <h3>
                          <span>Special Burger</span> <strong>$15.00</strong>
                        </h3>
                        <p>Lorem ipsum dolor sit amet elit. Phasel nec preti facil</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div id="snacks" className="container tab-pane">
                <div className="row">
                  <div className="col-lg-7">
                    <div className="menu-item">
                      <div className="menu-img">
                        <img src="/img/menu-burger.jpg" alt="Image" />
                      </div>
                      <div className="menu-text">
                        <h3>
                          <span>Crispy Fries</span> <strong>$4.00</strong>
                        </h3>
                        <p>Lorem ipsum dolor sit amet elit. Phasel nec preti facil</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div id="beverages" className="container tab-pane">
                <div className="row">
                  <div className="col-lg-7">
                    <div className="menu-item">
                      <div className="menu-img">
                        <img src="/img/menu-burger.jpg" alt="Image" />
                      </div>
                      <div className="menu-text">
                        <h3>
                          <span>Cold Drink</span> <strong>$2.00</strong>
                        </h3>
                        <p>Lorem ipsum dolor sit amet elit. Phasel nec preti facil</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Menu Items End */}
      



      
    </div>
  )
}
