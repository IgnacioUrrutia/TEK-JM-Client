import { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav className={`navbar ${isScrolled ? 'navbar-scrolled' : ''}`}>
      <div className="container">
        <div className="navbar-content">
          <div className="navbar-logo">
            <img src="/images/logo.jpeg" alt="TEK JM" className="logo-img" />
            <div className="logo-text">
              <h3>TEK JM</h3>
              <span className="logo-subtitle">SEC Clase B</span>
            </div>
          </div>

          <div className={`navbar-menu ${isMobileMenuOpen ? 'navbar-menu-open' : ''}`}>
            <button className="nav-link" onClick={() => scrollToSection('inicio')}>
              Inicio
            </button>
            <button className="nav-link" onClick={() => scrollToSection('servicios')}>
              Servicios
            </button>
            <button className="nav-link" onClick={() => scrollToSection('nosotros')}>
              Nosotros
            </button>
            <button className="nav-link" onClick={() => scrollToSection('proyectos')}>
              Proyectos
            </button>
            <button
              className="btn btn-primary btn-sm"
              onClick={() => scrollToSection('contacto')}
            >
              Cotiza Ahora
            </button>
          </div>

          <button
            className="navbar-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
