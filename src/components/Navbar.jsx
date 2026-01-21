import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X, Lock, BookOpen, User, Mail, Home } from 'lucide-react'
import './Navbar.css'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => setIsOpen(!isOpen)

  return (
    <nav className="navbar">
      <div className="nav-container">
        {/* Logo */}
        <Link to="/" className="nav-logo">
          My<span className="logo-highlight">Space.</span>
        </Link>

        {/* Hamburger İkonu */}
        <div className="hamburger" onClick={toggleMenu}>
          {isOpen ? <X size={30} /> : <Menu size={30} />}
        </div>

        {/* Açılır Menü (Slide Menu) */}
        <div className={`nav-links ${isOpen ? 'active' : ''}`}>
          
          <Link to="/" onClick={toggleMenu} className="nav-item">
            <Home size={18} /> Ana Sayfa
          </Link>
          
          <Link to="/about" onClick={toggleMenu} className="nav-item">
            <User size={18} /> Hakkımda
          </Link>
          
          <Link to="/blog" onClick={toggleMenu} className="nav-item">
            <BookOpen size={18} /> Blog
          </Link>
          
          <Link to="/contact" onClick={toggleMenu} className="nav-item">
            <Mail size={18} /> İletişim
          </Link>
          
          <Link to="/secret-diary" onClick={toggleMenu} className="nav-item secret-link">
            <Lock size={16} /> Sır Defteri
          </Link>
          
          <Link to="/admin" onClick={toggleMenu} className="nav-item admin-link">
             o
          </Link>

        </div>
        
        {/* Menü açılınca arkadaki karartma */}
        {isOpen && <div className="overlay" onClick={toggleMenu}></div>}
      </div>
    </nav>
  )
}