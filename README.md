# TEK JM - Sitio Web Profesional

Sitio web profesional para **TEK JM** (Joseph Miranda - Certificación SEC Clase B), desarrollado con React y Firebase. Diseño moderno inspirado en grupomok.com.

## 🚀 Características

- ✨ Diseño moderno y profesional
- 📱 Totalmente responsive (mobile, tablet, desktop)
- ⚡ Rendimiento optimizado con Vite
- 🔥 Backend completo con Firebase
- 📧 Sistema de cotizaciones con envío de correos
- 📊 Métricas dinámicas en tiempo real
- 🎨 Animaciones suaves y profesionales
- 🔒 Autenticación y seguridad con Firebase Auth
- 📈 Analytics integrado

## 🛠️ Tecnologías

### Frontend
- React 18
- Vite
- CSS3 con variables personalizadas
- Google Fonts (Inter, Poppins)

### Backend
- Firebase Authentication
- Cloud Firestore
- Firebase Cloud Functions
- Firebase Hosting
- Firebase Analytics
- Nodemailer (envío de correos)

## 📋 Requisitos Previos

- Node.js 20.x o superior
- npm o yarn
- Cuenta de Firebase
- Cuenta de Gmail (para envío de correos)

## 🔧 Instalación

### 1. Clonar e instalar dependencias

```bash
cd tc-electrico
npm install
```

### 2. Configurar Firebase

#### a) Crear proyecto en Firebase Console

1. Ve a [Firebase Console](https://console.firebase.google.com/)
2. Crea un nuevo proyecto llamado "tc-electrico" (o el nombre que prefieras)
3. Habilita los siguientes servicios:
   - Authentication (Email/Password y Google)
   - Cloud Firestore
   - Cloud Functions
   - Hosting
   - Analytics

#### b) Obtener credenciales

1. En Firebase Console → Project Settings → General
2. En "Your apps", crea una nueva aplicación web
3. Copia las credenciales de configuración

#### c) Actualizar archivo de configuración

Edita `src/services/firebase.js` y reemplaza las credenciales:

```javascript
const firebaseConfig = {
  apiKey: "TU_API_KEY",
  authDomain: "TU_PROJECT_ID.firebaseapp.com",
  projectId: "TU_PROJECT_ID",
  storageBucket: "TU_PROJECT_ID.appspot.com",
  messagingSenderId: "TU_MESSAGING_SENDER_ID",
  appId: "TU_APP_ID",
  measurementId: "TU_MEASUREMENT_ID"
};
```

#### d) Actualizar .firebaserc

Edita `.firebaserc` y reemplaza el project ID:

```json
{
  "projects": {
    "default": "TU_PROJECT_ID"
  }
}
```

### 3. Configurar Firebase CLI

```bash
# Instalar Firebase CLI globalmente
npm install -g firebase-tools

# Iniciar sesión
firebase login

# Verificar proyecto
firebase projects:list
```

### 4. Configurar Cloud Functions

#### a) Configurar credenciales de correo

Edita `functions/index.js` y actualiza:

```javascript
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'jmirandag2150@gmail.com',
    pass: 'TU_APP_PASSWORD' // Generar en myaccount.google.com/apppasswords
  }
});
```

**Importante:** Para obtener el App Password de Gmail:
1. Ve a [Google Account Security](https://myaccount.google.com/security)
2. Habilita "2-Step Verification"
3. Ve a "App passwords"
4. Genera una contraseña para "Mail"
5. Copia la contraseña generada

#### b) Instalar dependencias de Functions

```bash
cd functions
npm install
cd ..
```

### 5. Desplegar Firestore Rules e Indexes

```bash
firebase deploy --only firestore:rules
firebase deploy --only firestore:indexes
```

### 6. Inicializar datos en Firestore (Opcional)

Puedes crear manualmente en Firebase Console los siguientes documentos:

**Colección: `metricas/general`**
```json
{
  "clientesAtendidos": 150,
  "proyectosRealizados": 200,
  "anosExperiencia": 5,
  "satisfaccion": 98
}
```

**Colección: `servicios`** (Opcional - para gestión dinámica)
```json
{
  "titulo": "Mantenciones Generales",
  "descripcion": "...",
  "activo": true
}
```

## 🚀 Desarrollo

### Ejecutar en modo desarrollo

```bash
npm run dev
```

El sitio estará disponible en `http://localhost:5173`

### Construir para producción

```bash
npm run build
```

## 🌐 Despliegue

### Desplegar todo (Hosting + Functions)

```bash
# Construir el proyecto
npm run build

# Desplegar
firebase deploy
```

### Desplegar solo Hosting

```bash
npm run build
firebase deploy --only hosting
```

### Desplegar solo Functions

```bash
firebase deploy --only functions
```

### Ver el sitio desplegado

Después del despliegue, Firebase te dará una URL como:
```
https://tu-project-id.web.app
```

## 📁 Estructura del Proyecto

```
tc-electrico/
├── public/
│   └── images/              # Imágenes del proyecto
│       ├── logo.jpeg
│       ├── Certificacion_SEC.jpeg
│       └── Imagen_mantencion*.jpeg
├── src/
│   ├── components/
│   │   ├── Navbar/         # Barra de navegación
│   │   ├── Hero/           # Sección hero principal
│   │   ├── Services/       # Servicios ofrecidos
│   │   ├── About/          # Sobre la empresa
│   │   ├── Metrics/        # Métricas dinámicas
│   │   ├── Projects/       # Galería de proyectos
│   │   ├── Contact/        # Formulario de contacto
│   │   └── Footer/         # Pie de página
│   ├── services/
│   │   ├── firebase.js     # Configuración de Firebase
│   │   └── firebaseService.js # CRUD y servicios
│   ├── App.jsx             # Componente principal
│   ├── App.css             # Estilos globales
│   └── main.jsx            # Punto de entrada
├── functions/
│   ├── index.js            # Cloud Functions
│   └── package.json
├── firebase.json           # Configuración de Firebase
├── firestore.rules         # Reglas de seguridad
├── firestore.indexes.json  # Índices de Firestore
├── .firebaserc             # Configuración de proyecto
└── package.json
```

## 🎨 Personalización

### Colores

Edita las variables CSS en `src/App.css`:

```css
:root {
  --primary-blue: #0066CC;
  --primary-dark: #003D7A;
  --secondary-orange: #FF6B35;
  /* ... más colores */
}
```

### Contenido

- **Servicios:** Edita el array `servicesData` en `src/components/Services/Services.jsx`
- **Proyectos:** Edita el array `projectsData` en `src/components/Projects/Projects.jsx`
- **Información de contacto:** Actualiza en `src/components/Contact/Contact.jsx` y `src/components/Footer/Footer.jsx`

## 🔐 Seguridad

### Firestore Rules

Las reglas están configuradas en `firestore.rules`:
- Las cotizaciones pueden ser creadas por cualquiera (público)
- Solo usuarios admin pueden leer/modificar/eliminar cotizaciones
- Las métricas son públicas (lectura) y solo admin puede modificarlas

### Variables de entorno (Recomendado para producción)

Para mayor seguridad, considera usar variables de entorno:

1. Crea `.env` en la raíz:
```env
VITE_FIREBASE_API_KEY=tu_api_key
VITE_FIREBASE_AUTH_DOMAIN=tu_auth_domain
# ... más variables
```

2. Actualiza `src/services/firebase.js` para usar `import.meta.env.VITE_*`

## 📧 Sistema de Correos

El sistema envía dos correos automáticamente:

1. **Al dueño (Joseph Miranda):**
   - Notificación de nueva cotización
   - Incluye todos los datos del cliente
   - Diseño HTML profesional

2. **Al cliente:**
   - Confirmación de recepción
   - Información de contacto
   - Mensaje de agradecimiento

## 📊 Analytics

Firebase Analytics está configurado para rastrear:
- Visitas a la página
- Envíos de formularios
- Interacciones con servicios
- Navegación entre secciones

Ver datos en: Firebase Console → Analytics

## 🐛 Solución de Problemas

### Error: "Firebase config not found"
- Verifica que hayas actualizado `src/services/firebase.js` con tus credenciales

### Error al enviar correos
- Verifica que hayas configurado el App Password de Gmail
- Revisa los logs: `firebase functions:log`

### Error de permisos en Firestore
- Verifica que hayas desplegado las reglas: `firebase deploy --only firestore:rules`

### Build falla
- Ejecuta `npm install` nuevamente
- Verifica la versión de Node.js (debe ser 20.x)

## 📱 Contacto del Proyecto

**TEK JM**
- Dueño: Joseph Miranda
- Email: jmirandag2150@gmail.com
- Teléfono: +56 9 5629 6468
- Certificación: SEC Clase B

## 📄 Licencia

Este proyecto fue desarrollado específicamente para TEK JM - Joseph Miranda.

---

**Desarrollado con ❤️ para TEK JM**
