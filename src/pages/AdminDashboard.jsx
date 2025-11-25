import { useState, useEffect } from 'react';
import { signOut } from 'firebase/auth';
import { auth } from '../services/firebase';
import { getCotizaciones, updateCotizacionEstado, deleteCotizacion } from '../services/firebaseService';
import './AdminDashboard.css';

const AdminDashboard = ({ user }) => {
  const [cotizaciones, setCotizaciones] = useState([]);
  const [filteredCotizaciones, setFilteredCotizaciones] = useState([]);
  const [filterStatus, setFilterStatus] = useState('todas');
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCotizacion, setSelectedCotizacion] = useState(null);

  useEffect(() => {
    loadCotizaciones();
  }, []);

  useEffect(() => {
    if (filterStatus === 'todas') {
      setFilteredCotizaciones(cotizaciones);
    } else {
      setFilteredCotizaciones(
        cotizaciones.filter((cot) => cot.estado === filterStatus)
      );
    }
  }, [filterStatus, cotizaciones]);

  const loadCotizaciones = async () => {
    try {
      setIsLoading(true);
      const data = await getCotizaciones();
      setCotizaciones(data);
    } catch (error) {
      console.error('Error cargando cotizaciones:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Error cerrando sesión:', error);
    }
  };

  const handleEstadoChange = async (id, nuevoEstado) => {
    try {
      await updateCotizacionEstado(id, nuevoEstado);
      await loadCotizaciones();
    } catch (error) {
      console.error('Error actualizando estado:', error);
      alert('Error al actualizar el estado');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar esta cotización?')) {
      try {
        await deleteCotizacion(id);
        await loadCotizaciones();
        setSelectedCotizacion(null);
      } catch (error) {
        console.error('Error eliminando cotización:', error);
        alert('Error al eliminar la cotización');
      }
    }
  };

  const getEstadoBadgeClass = (estado) => {
    switch (estado) {
      case 'pendiente':
        return 'badge badge-warning';
      case 'en_proceso':
        return 'badge badge-info';
      case 'completada':
        return 'badge badge-success';
      case 'cancelada':
        return 'badge badge-danger';
      default:
        return 'badge';
    }
  };

  const getEstadoText = (estado) => {
    switch (estado) {
      case 'pendiente':
        return 'Pendiente';
      case 'en_proceso':
        return 'En Proceso';
      case 'completada':
        return 'Completada';
      case 'cancelada':
        return 'Cancelada';
      default:
        return estado;
    }
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return 'N/A';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleDateString('es-CL', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const stats = {
    total: cotizaciones.length,
    pendientes: cotizaciones.filter((c) => c.estado === 'pendiente').length,
    en_proceso: cotizaciones.filter((c) => c.estado === 'en_proceso').length,
    completadas: cotizaciones.filter((c) => c.estado === 'completada').length
  };

  return (
    <div className="admin-dashboard">
      <header className="admin-header">
        <div className="container">
          <div className="header-content">
            <div className="header-left">
              <h1>Panel Administrativo</h1>
              <p>Bienvenido, {user.email}</p>
            </div>
            <button className="btn btn-secondary" onClick={handleLogout}>
              Cerrar Sesión
            </button>
          </div>
        </div>
      </header>

      <div className="admin-content">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon stat-icon-primary">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 5H7C5.89543 5 5 5.89543 5 7V19C5 20.1046 5.89543 21 7 21H17C18.1046 21 19 20.1046 19 19V7C19 5.89543 18.1046 5 17 5H15M9 5C9 6.10457 9.89543 7 11 7H13C14.1046 7 15 6.10457 15 5M9 5C9 3.89543 9.89543 3 11 3H13C14.1046 3 15 3.89543 15 5" stroke="currentColor" strokeWidth="2"/>
                </svg>
              </div>
              <div className="stat-info">
                <p className="stat-label">Total Cotizaciones</p>
                <p className="stat-value">{stats.total}</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon stat-icon-warning">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 8V12M12 16H12.01M21 12C21 16.971 16.971 21 12 21C7.029 21 3 16.971 3 12C3 7.029 7.029 3 12 3C16.971 3 21 7.029 21 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </div>
              <div className="stat-info">
                <p className="stat-label">Pendientes</p>
                <p className="stat-value">{stats.pendientes}</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon stat-icon-info">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 8V12L15 15M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2"/>
                </svg>
              </div>
              <div className="stat-info">
                <p className="stat-label">En Proceso</p>
                <p className="stat-value">{stats.en_proceso}</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon stat-icon-success">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 12L11 14L15 10M21 12C21 16.971 16.971 21 12 21C7.029 21 3 16.971 3 12C3 7.029 7.029 3 12 3C16.971 3 21 7.029 21 12Z" stroke="currentColor" strokeWidth="2"/>
                </svg>
              </div>
              <div className="stat-info">
                <p className="stat-label">Completadas</p>
                <p className="stat-value">{stats.completadas}</p>
              </div>
            </div>
          </div>

          <div className="cotizaciones-section">
            <div className="section-header">
              <h2>Cotizaciones</h2>
              <div className="filter-tabs">
                <button
                  className={`filter-tab ${filterStatus === 'todas' ? 'active' : ''}`}
                  onClick={() => setFilterStatus('todas')}
                >
                  Todas
                </button>
                <button
                  className={`filter-tab ${filterStatus === 'pendiente' ? 'active' : ''}`}
                  onClick={() => setFilterStatus('pendiente')}
                >
                  Pendientes
                </button>
                <button
                  className={`filter-tab ${filterStatus === 'en_proceso' ? 'active' : ''}`}
                  onClick={() => setFilterStatus('en_proceso')}
                >
                  En Proceso
                </button>
                <button
                  className={`filter-tab ${filterStatus === 'completada' ? 'active' : ''}`}
                  onClick={() => setFilterStatus('completada')}
                >
                  Completadas
                </button>
              </div>
            </div>

            {isLoading ? (
              <div className="loading-container">
                <div className="spinner"></div>
                <p>Cargando cotizaciones...</p>
              </div>
            ) : filteredCotizaciones.length === 0 ? (
              <div className="empty-state">
                <svg width="80" height="80" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 5H7C5.89543 5 5 5.89543 5 7V19C5 20.1046 5.89543 21 7 21H17C18.1046 21 19 20.1046 19 19V7C19 5.89543 18.1046 5 17 5H15M9 5C9 6.10457 9.89543 7 11 7H13C14.1046 7 15 6.10457 15 5M9 5C9 3.89543 9.89543 3 11 3H13C14.1046 3 15 3.89543 15 5" stroke="currentColor" strokeWidth="2"/>
                </svg>
                <h3>No hay cotizaciones</h3>
                <p>No se encontraron cotizaciones con este filtro.</p>
              </div>
            ) : (
              <div className="cotizaciones-table">
                <table>
                  <thead>
                    <tr>
                      <th>Fecha</th>
                      <th>Cliente</th>
                      <th>Servicio</th>
                      <th>Contacto</th>
                      <th>Estado</th>
                      <th>Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredCotizaciones.map((cotizacion) => (
                      <tr key={cotizacion.id}>
                        <td>{formatDate(cotizacion.createdAt)}</td>
                        <td>
                          <strong>{cotizacion.nombre}</strong>
                        </td>
                        <td>{cotizacion.servicio}</td>
                        <td>
                          <div className="contact-cell">
                            <a href={`mailto:${cotizacion.email}`}>{cotizacion.email}</a>
                            <a href={`tel:${cotizacion.telefono}`}>{cotizacion.telefono}</a>
                          </div>
                        </td>
                        <td>
                          <select
                            className={getEstadoBadgeClass(cotizacion.estado)}
                            value={cotizacion.estado}
                            onChange={(e) => handleEstadoChange(cotizacion.id, e.target.value)}
                          >
                            <option value="pendiente">Pendiente</option>
                            <option value="en_proceso">En Proceso</option>
                            <option value="completada">Completada</option>
                            <option value="cancelada">Cancelada</option>
                          </select>
                        </td>
                        <td>
                          <div className="action-buttons">
                            <button
                              className="btn-icon btn-icon-info"
                              onClick={() => setSelectedCotizacion(cotizacion)}
                              title="Ver detalles"
                            >
                              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M15 12C15 13.6569 13.6569 15 12 15C10.3431 15 9 13.6569 9 12C9 10.3431 10.3431 9 12 9C13.6569 9 15 10.3431 15 12Z" stroke="currentColor" strokeWidth="2"/>
                                <path d="M2 12C2 12 5 5 12 5C19 5 22 12 22 12C22 12 19 19 12 19C5 19 2 12 2 12Z" stroke="currentColor" strokeWidth="2"/>
                              </svg>
                            </button>
                            <button
                              className="btn-icon btn-icon-danger"
                              onClick={() => handleDelete(cotizacion.id)}
                              title="Eliminar"
                            >
                              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M19 7L18.1327 19.1425C18.0579 20.1891 17.187 21 16.1378 21H7.86224C6.81296 21 5.94208 20.1891 5.86732 19.1425L5 7M10 11V17M14 11V17M15 7V4C15 3.44772 14.5523 3 14 3H10C9.44772 3 9 3.44772 9 4V7M4 7H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                              </svg>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>

      {selectedCotizacion && (
        <>
          <div className="overlay" onClick={() => setSelectedCotizacion(null)}></div>
          <div className="cotizacion-modal">
            <button
              className="modal-close"
              onClick={() => setSelectedCotizacion(null)}
              aria-label="Cerrar"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>

            <div className="modal-header">
              <h3>Detalles de Cotización</h3>
              <span className={getEstadoBadgeClass(selectedCotizacion.estado)}>
                {getEstadoText(selectedCotizacion.estado)}
              </span>
            </div>

            <div className="modal-body">
              <div className="detail-group">
                <label>Cliente</label>
                <p>{selectedCotizacion.nombre}</p>
              </div>

              <div className="detail-group">
                <label>Email</label>
                <p>
                  <a href={`mailto:${selectedCotizacion.email}`}>
                    {selectedCotizacion.email}
                  </a>
                </p>
              </div>

              <div className="detail-group">
                <label>Teléfono</label>
                <p>
                  <a href={`tel:${selectedCotizacion.telefono}`}>
                    {selectedCotizacion.telefono}
                  </a>
                </p>
              </div>

              <div className="detail-group">
                <label>Servicio Solicitado</label>
                <p>{selectedCotizacion.servicio}</p>
              </div>

              <div className="detail-group">
                <label>Descripción</label>
                <p className="description-text">{selectedCotizacion.mensaje}</p>
              </div>

              <div className="detail-group">
                <label>Fecha de Solicitud</label>
                <p>{formatDate(selectedCotizacion.createdAt)}</p>
              </div>
            </div>

            <div className="modal-footer">
              <button
                className="btn btn-secondary"
                onClick={() => setSelectedCotizacion(null)}
              >
                Cerrar
              </button>
              <button
                className="btn btn-danger"
                onClick={() => handleDelete(selectedCotizacion.id)}
              >
                Eliminar Cotización
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default AdminDashboard;
