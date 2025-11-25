import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <img src="/images/logo.jpeg" alt="TEK JM" />
              <div>
                <h3>TEK JM</h3>
                <span>SEC Clase B</span>
              </div>
            </div>
            <p>
              Expertos en soluciones eléctricas profesionales.
              Calidad, confianza y garantía en cada proyecto.
            </p>
          </div>

          <div className="footer-section">
            <h4>Enlaces Rápidos</h4>
            <ul>
              <li>
                <button onClick={() => document.getElementById('inicio')?.scrollIntoView({ behavior: 'smooth' })}>
                  Inicio
                </button>
              </li>
              <li>
                <button onClick={() => document.getElementById('servicios')?.scrollIntoView({ behavior: 'smooth' })}>
                  Servicios
                </button>
              </li>
              <li>
                <button onClick={() => document.getElementById('nosotros')?.scrollIntoView({ behavior: 'smooth' })}>
                  Nosotros
                </button>
              </li>
              <li>
                <button onClick={() => document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })}>
                  Contacto
                </button>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Servicios</h4>
            <ul>
              <li>Mantenciones Generales</li>
              <li>Instalaciones Nuevas</li>
              <li>Reparaciones</li>
              <li>Mantenimiento de Tableros</li>
              <li>Visitas e Inspecciones</li>
              <li>Cotizaciones</li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contacto</h4>
            <ul className="footer-contact">
              <li>
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3 8L10.89 13.26C11.5389 13.6728 12.4611 13.6728 13.11 13.26L21 8M5 19H19C20.1046 19 21 18.1046 21 17V7C21 5.89543 20.1046 5 19 5H5C3.89543 5 3 5.89543 3 7V17C3 18.1046 3.89543 19 5 19Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <a href="mailto:jmirandag2150@gmail.com">jmirandag2150@gmail.com</a>
              </li>
              <li>
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3 5C3 3.89543 3.89543 3 5 3H8.27924C8.70967 3 9.09181 3.27543 9.22792 3.68377L10.7257 8.17721C10.8831 8.64932 10.6694 9.16531 10.2243 9.38787L7.96701 10.5165C9.06925 12.9612 11.0388 14.9308 13.4835 16.033L14.6121 13.7757C14.8347 13.3306 15.3507 13.1169 15.8228 13.2743L20.3162 14.7721C20.7246 14.9082 21 15.2903 21 15.7208V19C21 20.1046 20.1046 21 19 21H18C9.71573 21 3 14.2843 3 6V5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <a href="tel:+56956296468">+56 9 5629 6468</a>
              </li>
              <li>
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M21 10C21 17 12 23 12 23C12 23 3 17 3 10C3 7.61305 3.94821 5.32387 5.63604 3.63604C7.32387 1.94821 9.61305 1 12 1C14.3869 1 16.6761 1.94821 18.364 3.63604C20.0518 5.32387 21 7.61305 21 10Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M12 13C13.6569 13 15 11.6569 15 10C15 8.34315 13.6569 7 12 7C10.3431 7 9 8.34315 9 10C9 11.6569 10.3431 13 12 13Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span>Chile</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} TEK JM - Joseph Miranda. Todos los derechos reservados.</p>
          <div className="footer-credentials">
            <span className="credential-badge">Certificación SEC Clase B</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
