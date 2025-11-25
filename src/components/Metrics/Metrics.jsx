import { useState, useEffect } from 'react';
import { getMetricas } from '../../services/firebaseService';
import './Metrics.css';

const Metrics = () => {
  const [metrics, setMetrics] = useState({
    clientesAtendidos: 50,
    proyectosRealizados: 75,
    anosExperiencia: 5,
    satisfaccion: 98
  });

  const [counters, setCounters] = useState({
    clientesAtendidos: 0,
    proyectosRealizados: 0,
    anosExperiencia: 0,
    satisfaccion: 0
  });

  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Intentar obtener métricas de Firebase
    const fetchMetrics = async () => {
      try {
        const data = await getMetricas();
        if (data && Object.keys(data).length > 0) {
          setMetrics(data);
        }
      } catch (error) {
        console.log('Usando métricas por defecto');
      }
    };

    fetchMetrics();

    // Activar animación después de un pequeño delay
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const duration = 2000; // 2 segundos
    const steps = 60;
    const interval = duration / steps;

    const timers = [];

    Object.keys(metrics).forEach((key) => {
      const target = metrics[key];
      const increment = target / steps;
      let current = 0;
      let step = 0;

      const timer = setInterval(() => {
        step++;
        current += increment;

        if (step >= steps) {
          setCounters((prev) => ({ ...prev, [key]: target }));
          clearInterval(timer);
        } else {
          setCounters((prev) => ({ ...prev, [key]: Math.floor(current) }));
        }
      }, interval);

      timers.push(timer);
    });

    return () => {
      timers.forEach((timer) => clearInterval(timer));
    };
  }, [isVisible]);

  return (
    <section id="metricas" className="metrics bg-primary">
      <div className="container">
        <div className="metrics-grid">
          <div className="metric-item fade-in">
            <div className="metric-icon">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13M16 3.13C16.8604 3.3503 17.623 3.8507 18.1676 4.55231C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89317 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88M13 7C13 9.20914 11.2091 11 9 11C6.79086 11 5 9.20914 5 7C5 4.79086 6.79086 3 9 3C11.2091 3 13 4.79086 13 7Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div className="metric-number">{counters.clientesAtendidos}+</div>
            <div className="metric-label">Clientes Atendidos</div>
          </div>

          <div className="metric-item fade-in" style={{ animationDelay: '0.1s' }}>
            <div className="metric-icon">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 11L12 14L22 4M21 12V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div className="metric-number">{counters.proyectosRealizados}+</div>
            <div className="metric-label">Proyectos Realizados</div>
          </div>

          <div className="metric-item fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="metric-icon">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 8V12L15 15M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div className="metric-number">{counters.anosExperiencia}+</div>
            <div className="metric-label">Años de Experiencia</div>
          </div>

          <div className="metric-item fade-in" style={{ animationDelay: '0.3s' }}>
            <div className="metric-icon">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M11.049 2.927C11.3483 2.00556 12.6517 2.00556 12.951 2.927L14.4699 7.60081C14.6038 8.01284 14.9877 8.29266 15.4209 8.29266H20.3354C21.3041 8.29266 21.7068 9.53152 20.9232 10.1008L16.9474 12.9894C16.5969 13.2483 16.4503 13.6998 16.5841 14.1118L18.1026 18.7856C18.4019 19.7071 17.3475 20.4717 16.5638 19.9024L12.588 17.0139C12.2375 16.755 11.7625 16.755 11.412 17.0139L7.43622 19.9024C6.65252 20.4717 5.5981 19.7071 5.89742 18.7856L7.41589 14.1118C7.54974 13.6998 7.40309 13.2483 7.05263 12.9894L3.07683 10.1008C2.29317 9.53152 2.69592 8.29266 3.66461 8.29266H8.57911C9.01231 8.29266 9.39623 8.01284 9.53011 7.60081L11.049 2.927Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div className="metric-number">{counters.satisfaccion}%</div>
            <div className="metric-label">Satisfacción del Cliente</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Metrics;
