const { onCall, HttpsError } = require('firebase-functions/v2/https');
const { onDocumentCreated } = require('firebase-functions/v2/firestore');
const admin = require('firebase-admin');
const nodemailer = require('nodemailer');

admin.initializeApp();

// Configuración del transportador de correo
// IMPORTANTE: Reemplaza estos valores con tus credenciales de correo
// Para obtener App Password de Gmail:
// 1. Ve a https://myaccount.google.com/security
// 2. Habilita "2-Step Verification"
// 3. Ve a "App passwords"
// 4. Genera una contraseña para "Mail"
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'tu_correo@gmail.com',
    pass: 'tu_app_password_aqui' // App Password de Gmail (sin espacios)
  }
});

/**
 * Cloud Function para enviar correos de cotización
 * Se dispara cuando se crea una nueva cotización
 */
exports.sendCotizacionEmails = onCall(async (request) => {
  const { nombre, email, telefono, servicio, mensaje } = request.data;

  try {
    // HTML para el correo al dueño
    const ownerEmailHTML = `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body {
            font-family: 'Arial', sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
          }
          .header {
            background: linear-gradient(135deg, #0066CC, #003D7A);
            color: white;
            padding: 30px;
            text-align: center;
            border-radius: 10px 10px 0 0;
          }
          .content {
            background: #f5f7fa;
            padding: 30px;
            border-radius: 0 0 10px 10px;
          }
          .info-box {
            background: white;
            padding: 20px;
            margin: 15px 0;
            border-radius: 8px;
            border-left: 4px solid #0066CC;
          }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>🔌 Nueva Solicitud de Cotización</h1>
        </div>
        <div class="content">
          <div class="info-box">
            <h3>📋 Información del Cliente</h3>
            <p><strong>Nombre:</strong> ${nombre}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Teléfono:</strong> ${telefono}</p>
            <p><strong>Servicio:</strong> ${servicio}</p>
          </div>
          <div class="info-box">
            <h3>💬 Mensaje del Cliente</h3>
            <p>${mensaje}</p>
          </div>
        </div>
      </body>
      </html>
    `;

    // HTML para el correo al cliente
    const clientEmailHTML = `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body {
            font-family: 'Arial', sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
          }
          .header {
            background: linear-gradient(135deg, #0066CC, #003D7A);
            color: white;
            padding: 30px;
            text-align: center;
            border-radius: 10px 10px 0 0;
          }
          .content {
            background: #f5f7fa;
            padding: 30px;
            border-radius: 0 0 10px 10px;
          }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>✅ Solicitud Recibida</h1>
        </div>
        <div class="content">
          <h2>¡Gracias por contactarnos!</h2>
          <p>Hola <strong>${nombre}</strong>, hemos recibido tu solicitud de cotización.</p>
          <p>Nos pondremos en contacto contigo en las próximas horas.</p>
        </div>
      </body>
      </html>
    `;

    // Enviar correo al dueño
    await transporter.sendMail({
      from: '"TEK JM Web" <noreply@tekjm.com>',
      to: 'tu_correo@gmail.com', // Reemplazar con tu correo
      subject: `🔔 Nueva Cotización: ${servicio} - ${nombre}`,
      html: ownerEmailHTML
    });

    // Enviar correo de confirmación al cliente
    await transporter.sendMail({
      from: '"TEK JM" <noreply@tekjm.com>',
      to: email,
      subject: '✅ Solicitud de Cotización Recibida - TEK JM',
      html: clientEmailHTML
    });

    return {
      success: true,
      message: 'Correos enviados exitosamente'
    };
  } catch (error) {
    console.error('Error enviando correos:', error);
    throw new HttpsError('internal', 'Error al enviar correos');
  }
});

/**
 * Función para actualizar métricas automáticamente
 */
exports.updateMetricsOnCotizacion = onDocumentCreated('cotizaciones/{cotizacionId}', async (event) => {
  const metricsRef = admin.firestore().doc('metricas/general');

  try {
    await admin.firestore().runTransaction(async (transaction) => {
      const metricsDoc = await transaction.get(metricsRef);

      if (!metricsDoc.exists) {
        transaction.set(metricsRef, {
          clientesAtendidos: 1,
          proyectosRealizados: 0,
          anosExperiencia: 5,
          satisfaccion: 98
        });
      } else {
        const currentClientes = metricsDoc.data().clientesAtendidos || 0;
        transaction.update(metricsRef, {
          clientesAtendidos: currentClientes + 1
        });
      }
    });

    console.log('Métricas actualizadas correctamente');
  } catch (error) {
    console.error('Error actualizando métricas:', error);
  }
});