import { useState, useEffect } from 'react';
import './Services.css';

const servicesData = [
  {
    id: 1,
    title: 'Mantenciones Generales',
    description: 'Mantenimiento preventivo y correctivo de instalaciones eléctricas para garantizar su funcionamiento óptimo.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 6V4M12 20V18M6 12H4M20 12H18M8 8L6.34 6.34M18 18L16.66 16.66M16.66 7.34L18 6M6.34 17.66L8 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    image: '/images/Imagen_mantencion2.jpeg'
  },
  {
    id: 2,
    title: 'Instalaciones Nuevas',
    description: 'Diseño e instalación de sistemas eléctricos completos para proyectos residenciales, comerciales e industriales.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    image: '/images/Imagen_mantencion3.jpeg'
  },
  {
    id: 3,
    title: 'Reparaciones',
    description: 'Diagnóstico y reparación de fallas eléctricas con respuesta rápida y soluciones efectivas.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M14.7 6.3C15.093 5.907 15.093 5.093 14.7 4.7C14.307 4.307 13.493 4.307 13.1 4.7L4.7 13.1C4.307 13.493 4.307 14.307 4.7 14.7C5.093 15.093 5.907 15.093 6.3 14.7L14.7 6.3ZM11 3L21 13L17 17L7 7L11 3ZM8.5 15.5L15.5 8.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    image: '/images/Imagen_mantencion4.jpeg'
  },
  {
    id: 4,
    title: 'Mantenimiento de Tableros',
    description: 'Revisión, actualización y mantenimiento de tableros eléctricos según normativa SEC vigente.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2"/>
        <path d="M9 9H9.01M15 9H15.01M9 15H9.01M15 15H15.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    image: '/images/Imagen_mantencion5.jpeg'
  },
  {
    id: 5,
    title: 'Visitas e Inspecciones',
    description: 'Inspecciones técnicas especializadas para evaluar el estado de sus instalaciones eléctricas.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2"/>
        <path d="M21 21L16.65 16.65" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    image: '/images/Imagen_mantencion6.jpeg'
  },
  {
    id: 6,
    title: 'Cotizaciones Personalizadas',
    description: 'Evaluación gratuita de sus necesidades con presupuestos detallados y transparentes.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M9 5H7C5.89543 5 5 5.89543 5 7V19C5 20.1046 5.89543 21 7 21H17C18.1046 21 19 20.1046 19 19V7C19 5.89543 18.1046 5 17 5H15M9 5C9 6.10457 9.89543 7 11 7H13C14.1046 7 15 6.10457 15 5M9 5C9 3.89543 9.89543 3 11 3H13C14.1046 3 15 3.89543 15 5M12 12H15M12 16H15M9 12H9.01M9 16H9.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    image: '/images/Imagen_mantencion7.jpeg'
  }
];

const Services = () => {
  const [selectedService, setSelectedService] = useState(null);

  useEffect(() => {
    if (selectedService) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedService]);

  return (
    <section id="servicios" className="services bg-accent">
      <div className="container">
        <div className="section-title fade-in">
          <h2>Nuestros Servicios</h2>
          <p className="section-subtitle">
            Ofrecemos soluciones eléctricas integrales con la más alta calidad
            y profesionalismo, respaldados por nuestra certificación SEC Clase B.
          </p>
        </div>

        <div className="services-grid grid">
          {servicesData.map((service, index) => (
            <div
              key={service.id}
              className="service-card card"
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => setSelectedService(service)}
            >
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <button className="service-link">
                Ver más
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Modal de Servicio */}
      {selectedService && (
        <>
          <div className="overlay" onClick={() => setSelectedService(null)}></div>
          <div className="service-modal">
            <button
              className="modal-close"
              onClick={() => setSelectedService(null)}
              aria-label="Cerrar modal"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <div className="modal-content">
              <img src={selectedService.image} alt={selectedService.title} />
              <div className="modal-text">
                <div className="service-icon-large">{selectedService.icon}</div>
                <h3>{selectedService.title}</h3>
                <p>{selectedService.description}</p>
                <button
                  className="btn btn-primary"
                  onClick={() => {
                    setSelectedService(null);
                    const element = document.getElementById('contacto');
                    if (element) element.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Solicitar Cotización
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </section>
  );
};

export default Services;
