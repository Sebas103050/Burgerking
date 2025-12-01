import { useState } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Feature from './pages/Feature'
import Menu from './pages/Menu'
import Contact from './pages/Contact'
import Create from './pages/Create'
import Edit from './pages/Edit'

function App() {
  const [currentPage, setCurrentPage] = useState('home')

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home />
      case 'about':
        return <About />
      case 'feature':
        return <Feature />
      case 'menu':
        return <Menu />
      case 'contact':
        return <Contact />
      case 'create':
        return <Create />
      case 'edit':
        return <Edit />
      default:
        return <Home />
    }
  }

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="flex-grow-1">
        {renderPage()}
      </main>
      <Footer />
    </div>
  )
}

export default App
