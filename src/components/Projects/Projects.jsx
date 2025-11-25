import { useState } from 'react';
import './Projects.css';

const projectsData = [
  {
    id: 1,
    title: 'Mantenimiento de Redes Eléctricas',
    category: 'Mantenimiento',
    image: '/images/Imagen_mantencion.jpeg',
    description: 'Mantenimiento preventivo y correctivo de instalaciones eléctricas comerciales.'
  },
  {
    id: 2,
    title: 'Instalación de Tableros',
    category: 'Instalación',
    image: '/images/Imagen_mantencion2.jpeg',
    description: 'Instalación de tableros eléctricos según normativa SEC vigente.'
  },
  {
    id: 3,
    title: 'Reparación de Fallas',
    category: 'Reparación',
    image: '/images/Imagen_mantencion3.jpeg',
    description: 'Diagnóstico y reparación de fallas eléctricas con respuesta inmediata.'
  },
  {
    id: 4,
    title: 'Canalización PVC/EMT',
    category: 'Instalación',
    image: '/images/Imagen_mantencion4.jpeg',
    description: 'Instalación de canalizaciones eléctricas en proyectos residenciales.'
  },
  {
    id: 5,
    title: 'Sistema de Iluminación',
    category: 'Instalación',
    image: '/images/Imagen_mantencion6.jpeg',
    description: 'Diseño e instalación de sistemas de iluminación eficientes.'
  },
  {
    id: 6,
    title: 'Inspección Técnica',
    category: 'Inspección',
    image: '/images/Imagen_mantencion7.jpeg',
    description: 'Inspecciones técnicas especializadas de instalaciones eléctricas.'
  }
];

const categories = ['Todos', 'Mantenimiento', 'Instalación', 'Reparación', 'Inspección'];

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    selectedCategory === 'Todos'
      ? projectsData
      : projectsData.filter((project) => project.category === selectedCategory);

  return (
    <section id="proyectos" className="projects bg-accent">
      <div className="container">
        <div className="section-title fade-in">
          <h2>Nuestros Proyectos</h2>
          <p className="section-subtitle">
            Explora algunos de los trabajos que hemos realizado con éxito
            para nuestros clientes.
          </p>
        </div>

        <div className="projects-filter">
          {categories.map((category) => (
            <button
              key={category}
              className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="projects-grid grid grid-3">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className="project-card card"
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => setSelectedProject(project)}
            >
              <div className="project-image">
                <img src={project.image} alt={project.title} />
                <div className="project-overlay">
                  <button className="btn btn-secondary btn-sm">Ver Detalles</button>
                </div>
              </div>
              <div className="project-info">
                <span className="project-category">{project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </div>
            </div>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="no-projects">
            <p>No hay proyectos en esta categoría.</p>
          </div>
        )}
      </div>

      {/* Modal de Proyecto */}
      {selectedProject && (
        <>
          <div className="overlay" onClick={() => setSelectedProject(null)}></div>
          <div className="project-modal">
            <button
              className="modal-close"
              onClick={() => setSelectedProject(null)}
              aria-label="Cerrar modal"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <img src={selectedProject.image} alt={selectedProject.title} />
            <div className="project-modal-content">
              <span className="project-category">{selectedProject.category}</span>
              <h3>{selectedProject.title}</h3>
              <p>{selectedProject.description}</p>
              <button
                className="btn btn-primary"
                onClick={() => {
                  setSelectedProject(null);
                  document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Solicitar Presupuesto Similar
              </button>
            </div>
          </div>
        </>
      )}
    </section>
  );
};

export default Projects;
