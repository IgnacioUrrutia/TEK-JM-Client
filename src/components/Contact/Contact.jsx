import { useState } from 'react';
import { createCotizacion } from '../../services/firebaseService';
import { httpsCallable } from 'firebase/functions';
import { functions } from '../../services/firebase';
import './Contact.css';

const servicios = [
  'Mantenciones Generales',
  'Instalaciones Nuevas',
  'Reparaciones',
  'Mantenimiento de Tableros',
  'Visitas e Inspecciones',
  'Cotizaciones Personalizadas',
  'Otro'
];

const Contact = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    servicio: '',
    mensaje: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const validateForm = () => {
    const newErrors = {};

    // Validar nombre
    if (!formData.nombre.trim()) {
      newErrors.nombre = 'El nombre es requerido';
    } else if (formData.nombre.trim().length < 3) {
      newErrors.nombre = 'El nombre debe tener al menos 3 caracteres';
    }

    // Validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'El correo electrónico es requerido';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Ingrese un correo electrónico válido';
    }

    // Validar teléfono
    const phoneRegex = /^(\+?56)?[0-9]{8,9}$/;
    if (!formData.telefono.trim()) {
      newErrors.telefono = 'El teléfono es requerido';
    } else if (!phoneRegex.test(formData.telefono.replace(/\s/g, ''))) {
      newErrors.telefono = 'Ingrese un teléfono válido (ej: +56912345678 o 912345678)';
    }

    // Validar servicio
    if (!formData.servicio) {
      newErrors.servicio = 'Seleccione un servicio';
    }

    // Validar mensaje
    if (!formData.mensaje.trim()) {
      newErrors.mensaje = 'La descripción es requerida';
    } else if (formData.mensaje.trim().length < 10) {
      newErrors.mensaje = 'La descripción debe tener al menos 10 caracteres';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));

    // Limpiar error del campo cuando el usuario escribe
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      // Guardar en Firestore
      await createCotizacion(formData);

      // Llamar a Cloud Function para enviar correos
      try {
        const sendCotizacionEmails = httpsCallable(functions, 'sendCotizacionEmails');
        await sendCotizacionEmails(formData);
      } catch (emailError) {
        console.log('Cloud Functions aún no configuradas:', emailError);
        // Continuar aunque falle el envío de email
      }

      setSubmitStatus('success');
      setFormData({
        nombre: '',
        email: '',
        telefono: '',
        servicio: '',
        mensaje: ''
      });

      // Ocultar mensaje de éxito después de 5 segundos
      setTimeout(() => {
        setSubmitStatus(null);
      }, 5000);
    } catch (error) {
      console.error('Error al enviar cotización:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contacto" className="contact">
      <div className="container">
        <div className="section-title fade-in">
          <h2>Solicita tu Cotización</h2>
          <p className="section-subtitle">
            Completa el formulario y nos pondremos en contacto contigo a la brevedad
            para brindarte una cotización personalizada sin compromiso.
          </p>
        </div>

        <div className="contact-wrapper">
          <div className="contact-info slide-in-left">
            <h3>Información de Contacto</h3>
            <p>Estamos aquí para ayudarte con todas tus necesidades eléctricas.</p>

            <div className="contact-item">
              <div className="contact-icon">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3 8L10.89 13.26C11.5389 13.6728 12.4611 13.6728 13.11 13.26L21 8M5 19H19C20.1046 19 21 18.1046 21 17V7C21 5.89543 20.1046 5 19 5H5C3.89543 5 3 5.89543 3 7V17C3 18.1046 3.89543 19 5 19Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div>
                <h4>Email</h4>
                <a href="mailto:jmirandag2150@gmail.com">jmirandag2150@gmail.com</a>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3 5C3 3.89543 3.89543 3 5 3H8.27924C8.70967 3 9.09181 3.27543 9.22792 3.68377L10.7257 8.17721C10.8831 8.64932 10.6694 9.16531 10.2243 9.38787L7.96701 10.5165C9.06925 12.9612 11.0388 14.9308 13.4835 16.033L14.6121 13.7757C14.8347 13.3306 15.3507 13.1169 15.8228 13.2743L20.3162 14.7721C20.7246 14.9082 21 15.2903 21 15.7208V19C21 20.1046 20.1046 21 19 21H18C9.71573 21 3 14.2843 3 6V5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div>
                <h4>Teléfono</h4>
                <a href="tel:+56956296468">+56 9 5629 6468</a>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17.657 16.657L13.414 20.9C12.6462 21.6674 11.6022 22.0965 10.5145 22.0965C9.42685 22.0965 8.38283 21.6674 7.615 20.9L3.373 16.657C2.60553 15.8892 2.1764 14.8452 2.1764 13.7575C2.1764 12.6699 2.60553 11.6258 3.373 10.858L7.615 6.61501C8.38284 5.8476 9.42685 5.41846 10.5145 5.41846C11.6021 5.41846 12.6461 5.8476 13.414 6.61501L17.657 10.858C18.4244 11.6258 18.8536 12.6699 18.8536 13.7575C18.8536 14.8452 18.4244 15.8892 17.657 16.657V16.657ZM9 11C9 11.7956 9.31607 12.5587 9.87868 13.1213C10.4413 13.6839 11.2044 14 12 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div>
                <h4>Certificación</h4>
                <p>SEC Clase B</p>
              </div>
            </div>
          </div>

          <form className="contact-form slide-in-right" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="nombre">Nombre Completo *</label>
              <input
                type="text"
                id="nombre"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                className={errors.nombre ? 'error' : ''}
                placeholder="Juan Pérez"
              />
              {errors.nombre && <span className="error-message">{errors.nombre}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="email">Correo Electrónico *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={errors.email ? 'error' : ''}
                placeholder="correo@ejemplo.com"
              />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="telefono">Teléfono *</label>
              <input
                type="tel"
                id="telefono"
                name="telefono"
                value={formData.telefono}
                onChange={handleChange}
                className={errors.telefono ? 'error' : ''}
                placeholder="+56 9 1234 5678"
              />
              {errors.telefono && <span className="error-message">{errors.telefono}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="servicio">Servicio Requerido *</label>
              <select
                id="servicio"
                name="servicio"
                value={formData.servicio}
                onChange={handleChange}
                className={errors.servicio ? 'error' : ''}
              >
                <option value="">Seleccione un servicio</option>
                {servicios.map((servicio) => (
                  <option key={servicio} value={servicio}>
                    {servicio}
                  </option>
                ))}
              </select>
              {errors.servicio && <span className="error-message">{errors.servicio}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="mensaje">Descripción de su Necesidad *</label>
              <textarea
                id="mensaje"
                name="mensaje"
                rows="5"
                value={formData.mensaje}
                onChange={handleChange}
                className={errors.mensaje ? 'error' : ''}
                placeholder="Describa el servicio que necesita, ubicación, detalles relevantes..."
              ></textarea>
              {errors.mensaje && <span className="error-message">{errors.mensaje}</span>}
            </div>

            <button type="submit" className="btn btn-primary btn-block" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <div className="spinner"></div>
                  Enviando...
                </>
              ) : (
                'Enviar Cotización'
              )}
            </button>

            {submitStatus === 'success' && (
              <div className="alert alert-success">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 12L11 14L15 10M21 12C21 16.971 16.971 21 12 21C7.029 21 3 16.971 3 12C3 7.029 7.029 3 12 3C16.971 3 21 7.029 21 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                ¡Gracias! Tu solicitud ha sido enviada exitosamente. Nos contactaremos contigo pronto.
              </div>
            )}

            {submitStatus === 'error' && (
              <div className="alert alert-error">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 8V12M12 16H12.01M21 12C21 16.971 16.971 21 12 21C7.029 21 3 16.971 3 12C3 7.029 7.029 3 12 3C16.971 3 21 7.029 21 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Hubo un error al enviar tu solicitud. Por favor, intenta nuevamente o contáctanos directamente.
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
