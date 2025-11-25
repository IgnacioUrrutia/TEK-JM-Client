# TEK JM - Sitio Web Profesional

Sitio web profesional para servicios eléctricos desarrollado con React y Firebase.

![TEK JM](https://img.shields.io/badge/TEK%20JM-Servicios%20El%C3%A9ctricos-blue)
![React](https://img.shields.io/badge/React-19.1-61dafb)
![Firebase](https://img.shields.io/badge/Firebase-12.3-orange)
![Vite](https://img.shields.io/badge/Vite-7.1-646cff)

## 🌟 Características

- ✨ Diseño moderno y profesional
- 📱 100% Responsive (Mobile-first)
- ⚡ Optimizado con Vite
- 🔥 Backend con Firebase
- 📧 Sistema de correos automático
- 📊 Métricas en tiempo real
- 🎨 Animaciones suaves
- 🔒 Autenticación segura
- 📈 Analytics integrado

## 🛠️ Stack Tecnológico

### Frontend
- React 19
- Vite 7
- CSS3 con variables
- Google Fonts (Inter, Poppins)

### Backend
- Firebase Authentication
- Cloud Firestore
- Firebase Functions (v2)
- Firebase Hosting
- Firebase Analytics
- Nodemailer

## 📋 Pre-requisitos

- Node.js 20.x o superior
- npm o yarn
- Cuenta de Firebase
- Cuenta de Gmail (para sistema de correos)

## 🚀 Instalación

### 1. Clonar el repositorio

\`\`\`bash
git clone https://github.com/tu-usuario/tek-jm.git
cd tek-jm
npm install
\`\`\`

### 2. Configurar Firebase

#### a) Crear proyecto en Firebase

1. Ve a [Firebase Console](https://console.firebase.google.com/)
2. Crea un nuevo proyecto
3. Habilita los servicios:
   - Authentication (Email/Password)
   - Cloud Firestore
   - Cloud Functions
   - Hosting
   - Analytics

#### b) Configurar credenciales

1. Copia \`src/services/firebase.example.js\` a \`src/services/firebase.js\`
2. Actualiza con tus credenciales de Firebase:

\`\`\`javascript
const firebaseConfig = {
  apiKey: "TU_API_KEY",
  authDomain: "TU_PROJECT_ID.firebaseapp.com",
  projectId: "TU_PROJECT_ID",
  storageBucket: "TU_PROJECT_ID.appspot.com",
  messagingSenderId: "TU_MESSAGING_SENDER_ID",
  appId: "TU_APP_ID",
  measurementId: "TU_MEASUREMENT_ID"
};
\`\`\`

### 3. Configurar Cloud Functions

#### a) Configurar credenciales de correo

1. Copia \`functions/index.example.js\` a \`functions/index.js\`
2. Obtén tu App Password de Gmail:
   - Ve a [Google Account Security](https://myaccount.google.com/security)
   - Habilita "2-Step Verification"
   - Ve a "App passwords"
   - Genera una contraseña para "Mail"
3. Actualiza en \`functions/index.js\`:

\`\`\`javascript
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'tu_correo@gmail.com',
    pass: 'tu_app_password_aqui'
  }
});
\`\`\`

#### b) Instalar dependencias de Functions

\`\`\`bash
cd functions
npm install
cd ..
\`\`\`

### 4. Configurar Firebase CLI

\`\`\`bash
npm install -g firebase-tools
firebase login
firebase use --add
\`\`\`

## 💻 Desarrollo

### Ejecutar en modo desarrollo

\`\`\`bash
npm run dev
\`\`\`

El sitio estará en \`http://localhost:5173\`

### Construir para producción

\`\`\`bash
npm run build
\`\`\`

## 🌐 Despliegue

### Desplegar todo

\`\`\`bash
npm run build
firebase deploy
\`\`\`

### Desplegar solo hosting

\`\`\`bash
npm run build
firebase deploy --only hosting
\`\`\`

### Desplegar solo functions

\`\`\`bash
firebase deploy --only functions
\`\`\`

## 📁 Estructura del Proyecto

\`\`\`
tek-jm/
├── public/
│   └── images/              # Imágenes del proyecto
├── src/
│   ├── components/
│   │   ├── Navbar/
│   │   ├── Hero/
│   │   ├── Services/
│   │   ├── About/
│   │   ├── Metrics/
│   │   ├── Projects/
│   │   ├── Contact/
│   │   └── Footer/
│   ├── services/
│   │   ├── firebase.js      # Configuración Firebase (gitignored)
│   │   └── firebaseService.js
│   ├── pages/
│   │   └── Admin.jsx
│   ├── App.jsx
│   └── main.jsx
├── functions/
│   ├── index.js            # Cloud Functions (gitignored)
│   └── package.json
└── package.json
\`\`\`

## 🎨 Personalización

### Colores

Edita las variables CSS en \`src/App.css\`:

\`\`\`css
:root {
  --primary-blue: #0066CC;
  --primary-dark: #003D7A;
  --secondary-orange: #FF6B35;
  /* ... */
}
\`\`\`

### Contenido

- **Servicios:** \`src/components/Services/Services.jsx\`
- **Proyectos:** \`src/components/Projects/Projects.jsx\`
- **Información de contacto:** \`src/components/Contact/Contact.jsx\`

## 🔐 Seguridad

⚠️ **IMPORTANTE:** Nunca subas archivos con credenciales reales a GitHub

- \`functions/index.js\` - Contiene App Password de Gmail
- \`src/services/firebase.js\` - Contiene credenciales de Firebase
- \`.firebaserc\` - Contiene ID del proyecto

Estos archivos están en \`.gitignore\` y no se suben al repositorio.

## 📧 Sistema de Correos

El sistema envía automáticamente:
1. **Al dueño:** Notificación con datos del cliente
2. **Al cliente:** Confirmación de recepción

## 📊 Analytics

Firebase Analytics rastrea:
- Visitas a la página
- Envíos de formularios
- Interacciones
- Navegación

## 🤝 Contribuir

Este es un proyecto de portafolio. Si encuentras algún bug o mejora, siéntete libre de abrir un issue.

## 📄 Licencia

Proyecto desarrollado para TEK JM - Joseph Miranda

## 📞 Contacto

Para consultas sobre el proyecto: [Tu correo de contacto]

---

**Desarrollado con ❤️ usando React + Firebase**