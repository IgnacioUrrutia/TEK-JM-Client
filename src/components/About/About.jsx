import './About.css';

const About = () => {
  return (
    <section id="nosotros" className="about">
      <div className="container">
        <div className="about-content">
          <div className="about-image slide-in-left">
            <div className="image-grid">
              <img src="/images/Imagen_mantencion8.jpeg" alt="Trabajo profesional" className="img-main" />
            </div>
          </div>

          <div className="about-text slide-in-right">
            <h2>Sobre TEK JM</h2>
            <p className="about-lead">
              Somos especialistas en trabajos de mantenimiento de redes eléctricas,
              tableros, instalación de iluminación y enchufes, canalizaciones PVC/EMT,
              reparación de fallas, elaboración de planos eléctricos y cotizaciones.
            </p>

            <div className="about-mission">
              <h3>Nuestra Misión</h3>
              <p>
                Brindar un servicio de calidad donde el cliente no deba preocuparse
                por la funcionalidad ni por la estética. Todos los trabajos se realizan
                con prolijidad, cuidado y con garantía.
              </p>
            </div>

            <div className="about-features">
              <div className="about-feature">
                <div className="feature-icon">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9 12L11 14L15 10M21 12C21 16.971 16.971 21 12 21C7.029 21 3 16.971 3 12C3 7.029 7.029 3 12 3C16.971 3 21 7.029 21 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div>
                  <h4>Certificación SEC Clase B</h4>
                  <p>Todos nuestros trabajos cumplen con la normativa vigente</p>
                </div>
              </div>

              <div className="about-feature">
                <div className="feature-icon">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 8V12L15 15M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div>
                  <h4>Respuesta Rápida</h4>
                  <p>Atendemos emergencias y cotizaciones con agilidad</p>
                </div>
              </div>

              <div className="about-feature">
                <div className="feature-icon">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9 12L11 14L15 10M21 12C21 16.971 16.971 21 12 21C7.029 21 3 16.971 3 12C3 7.029 7.029 3 12 3C16.971 3 21 7.029 21 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div>
                  <h4>Garantía de Trabajos</h4>
                  <p>Respaldamos la calidad de nuestro servicio</p>
                </div>
              </div>

              <div className="about-feature">
                <div className="feature-icon">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 6V4M12 20V18M6 12H4M20 12H18M8 8L6.34 6.34M18 18L16.66 16.66M16.66 7.34L18 6M6.34 17.66L8 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div>
                  <h4>Atención Personalizada</h4>
                  <p>Cada proyecto recibe atención dedicada y profesional</p>
                </div>
              </div>
            </div>

            <div className="about-cta">
              <button
                className="btn btn-primary"
                onClick={() => {
                  const element = document.getElementById('contacto');
                  if (element) element.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Contáctanos
              </button>
              <button
                className="btn btn-secondary"
                onClick={() => {
                  const element = document.getElementById('proyectos');
                  if (element) element.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Ver Proyectos
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
