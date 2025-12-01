import { useState, useEffect } from 'react'

export default function Navbar({ currentPage, setCurrentPage }) {
  const [isExpanded, setIsExpanded] = useState(false)
  const [isSticky, setIsSticky] = useState(false)

  // Mantener el sticky tal como lo tenías, pero sin causar rerenders infinitos
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setIsSticky(true)
      } else {
        setIsSticky(false)
      }
    }

    window.addEventListener('scroll', handleScroll)

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (page) => {
    setCurrentPage(page)
    setIsExpanded(false)
  }

  return (
    <div className={`navbar navbar-expand-lg bg-light navbar-light ${isSticky ? 'nav-sticky' : ''}`}>
      <div className="container-fluid">

        {/* Marca tal como la tenías */}
        <a href="#" className="navbar-brand" onClick={() => handleNavClick('home')}>
          Burger <span>King</span>
        </a>

        {/* Botón hamburguesa exactamente igual, solo quitando props innecesarios */}
        <button
          type="button"
          className="navbar-toggler"
          data-toggle="collapse"
          data-target="#navbarCollapse"
          onClick={() => setIsExpanded(!isExpanded)}
          aria-controls="navbarCollapse"
          aria-expanded={isExpanded}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Contenedor del menú con collapse */}
        <div
          className={`collapse navbar-collapse justify-content-between ${isExpanded ? 'show' : ''}`}
          id="navbarCollapse"
        >
          <div className="navbar-nav ml-auto">

            <a
              href="#home"
              className={`nav-item nav-link ${currentPage === 'home' ? 'active' : ''}`}
              onClick={() => handleNavClick('home')}
            >
              Home
            </a>

            <a
              href="#about"
              className={`nav-item nav-link ${currentPage === 'about' ? 'active' : ''}`}
              onClick={() => handleNavClick('about')}
            >
              About
            </a>

            <a
              href="#feature"
              className={`nav-item nav-link ${currentPage === 'feature' ? 'active' : ''}`}
              onClick={() => handleNavClick('feature')}
            >
              Feature
            </a>

            <a
              href="#menu"
              className={`nav-item nav-link ${currentPage === 'menu' ? 'active' : ''}`}
              onClick={() => handleNavClick('menu')}
            >
              Menu
            </a>

            {/* DROPDOWN PAGES — idéntico a tu versión */}
            <div className="nav-item dropdown">
              <a href="#" className="nav-link dropdown-toggle" data-toggle="dropdown">
                Pages
              </a>
              <div className="dropdown-menu">
                <a
                  href="#create"
                  className="dropdown-item"
                  onClick={() => handleNavClick('create')}
                >
                  Create
                </a>

                <a
                  href="#edit"
                  className="dropdown-item"
                  onClick={() => handleNavClick('edit')}
                >
                  Edit
                </a>
              </div>
            </div>

            <a
              href="#contact"
              className={`nav-item nav-link ${currentPage === 'contact' ? 'active' : ''}`}
              onClick={() => handleNavClick('contact')}
            >
              Contact
            </a>

          </div>
        </div>

      </div>
    </div>
  )
}
