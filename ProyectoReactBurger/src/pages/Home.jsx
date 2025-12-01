import { useEffect } from 'react'

export default function Home() {
  useEffect(() => {
    // Inicializar Owl Carousel
    if (window.jQuery && window.jQuery().owlCarousel) {
      window.jQuery('.owl-carousel').owlCarousel({
        items: 1,
        loop: true,
        margin: 0,
        nav: false,
        dots: false,
        autoplay: true,
        autoplayTimeout: 5000,
        autoplayHoverPause: true,
      })
    }
  }, [])

  return (
    <div id="home">
      {/* Carousel Start */}
      <div className="carousel">
        <div className="container-fluid">
          <div className="owl-carousel">
            <div className="carousel-item">
              <div className="carousel-img">
                <img src="/img/carousel-1.jpg" alt="Image" />
              </div>
              <div className="carousel-text">
                <h1>
                  Best <span>Quality</span> Ingredients
                </h1>
                <p>
                  Lorem ipsum dolor sit amet elit. Phasellus ut mollis mauris. Vivamus egestas eleifend dui ac
                  consequat at lectus in malesuada
                </p>
                <div className="carousel-btn">
                  <a className="btn custom-btn" href="">
                    View Menu
                  </a>
                  <a className="btn custom-btn" href="">
                    Book Table
                  </a>
                </div>
              </div>
            </div>
            <div className="carousel-item">
              <div className="carousel-img">
                <img src="/img/carousel-2.jpg" alt="Image" />
              </div>
              <div className="carousel-text">
                <h1>
                  World's <span>Best</span> Chef
                </h1>
                <p>
                  Morbi sagittis turpis id suscipit feugiat. Suspendisse eu augue urna. Morbi sagittis, orci sodales
                  varius fermentum, tortor
                </p>
                <div className="carousel-btn">
                  <a className="btn custom-btn" href="">
                    View Menu
                  </a>
                  <a className="btn custom-btn" href="">
                    Book Table
                  </a>
                </div>
              </div>
            </div>
            <div className="carousel-item">
              <div className="carousel-img">
                <img src="/img/carousel-3.jpg" alt="Image" />
              </div>
              <div className="carousel-text">
                <h1>
                  Fastest Order <span>Delivery</span>
                </h1>
                <p>
                  Pellentesque molestie, odio non mollis fringilla, lacus nulla vehicula felis, et blandit justo mauris
                  quis
                </p>
                <div className="carousel-btn">
                  <a className="btn custom-btn" href="">
                    View Menu
                  </a>
                  <a className="btn custom-btn" href="">
                    Book Table
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Carousel End */}

      {/* Feature Section Start */}
      <div className="feature">
        <div className="container">
          <div className="section-header text-center">
            <p>Why Choose Us</p>
            <h2>Our Amazing Features</h2>
          </div>
          <div className="row">
            <div className="col-lg-4 col-md-6">
              <div className="feature-item">
                <i className="fas fa-star"></i>
                <h3>Quality Food</h3>
                <p>Sed erat volutpat sed dolor lorem ipsum dolor sit amet</p>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="feature-item">
                <i className="fas fa-truck"></i>
                <h3>Fast Delivery</h3>
                <p>Sed erat volutpat sed dolor lorem ipsum dolor sit amet</p>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="feature-item">
                <i className="fas fa-headset"></i>
                <h3>24/7 Support</h3>
                <p>Sed erat volutpat sed dolor lorem ipsum dolor sit amet</p>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="feature-item">
                <i className="fas fa-lock"></i>
                <h3>Secure Payment</h3>
                <p>Sed erat volutpat sed dolor lorem ipsum dolor sit amet</p>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="feature-item">
                <i className="fas fa-leaf"></i>
                <h3>Fresh Ingredients</h3>
                <p>Sed erat volutpat sed dolor lorem ipsum dolor sit amet</p>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="feature-item">
                <i className="fas fa-grin-hearts"></i>
                <h3>Happy Customers</h3>
                <p>Sed erat volutpat sed dolor lorem ipsum dolor sit amet</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Feature Section End */}

      {/* Menu Section Start */}
      <div className="food">
        <div className="container">
          <div className="section-header text-center">
            <p>Food Menu</p>
            <h2>Most Popular Items</h2>
          </div>
          <div className="row">
            <div className="col-lg-4 col-md-6">
              <div className="food-item">
                <i className="fas fa-utensils"></i>
                <h2>Burger King Special</h2>
                <a href="">Learn More</a>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="food-item">
                <i className="fas fa-drumstick-bite"></i>
                <h2>Crispy Fries</h2>
                <a href="">Learn More</a>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="food-item">
                <i className="fas fa-ice-cream"></i>
                <h2>Cold Drinks</h2>
                <a href="">Learn More</a>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Menu Section End */}
    </div>
  )
}
