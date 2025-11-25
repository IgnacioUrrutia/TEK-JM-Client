import './Hero.css';

const Hero = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contacto');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="inicio" className="hero">
      <div className="hero-overlay"></div>
      <div className="container">
        <div className="hero-content">
          <div className="hero-text slide-in-left">
            <h1>Expertos en Soluciones Eléctricas Profesionales</h1>
            <p className="hero-subtitle">
              Somos especialistas en trabajos de mantenimiento de redes eléctricas,
              tableros, instalación de iluminación y enchufes, canalizaciones PVC/EMT,
              reparación de fallas, elaboración de planos eléctricos y cotizaciones.
            </p>
            <div className="hero-features">
              <div className="feature-item">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 12L11 14L15 10M21 12C21 16.971 16.971 21 12 21C7.029 21 3 16.971 3 12C3 7.029 7.029 3 12 3C16.971 3 21 7.029 21 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span>Certificación SEC Clase B</span>
              </div>
              <div className="feature-item">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 12L11 14L15 10M21 12C21 16.971 16.971 21 12 21C7.029 21 3 16.971 3 12C3 7.029 7.029 3 12 3C16.971 3 21 7.029 21 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span>Garantía en todos los trabajos</span>
              </div>
              <div className="feature-item">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 12L11 14L15 10M21 12C21 16.971 16.971 21 12 21C7.029 21 3 16.971 3 12C3 7.029 7.029 3 12 3C16.971 3 21 7.029 21 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span>Atención personalizada</span>
              </div>
            </div>
            <div className="hero-buttons">
              <button className="btn btn-primary" onClick={scrollToContact}>
                Solicitar Cotización
              </button>
              <button className="btn btn-secondary" onClick={() => {
                const element = document.getElementById('servicios');
                if (element) element.scrollIntoView({ behavior: 'smooth' });
              }}>
                Ver Servicios
              </button>
            </div>
          </div>
          <div className="hero-image slide-in-right">
            <img src="/images/Imagen_mantencion.jpeg" alt="Trabajo eléctrico profesional" />
            <div className="hero-badge">
              <img src="/images/Certificacion_SEC.png" alt="Certificación SEC" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
