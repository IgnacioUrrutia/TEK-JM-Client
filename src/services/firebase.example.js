import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getAnalytics } from 'firebase/analytics';

// Configuración de Firebase
// IMPORTANTE: Reemplaza estos valores con tus credenciales de Firebase
// Para obtener estas credenciales:
// 1. Ve a Firebase Console: https://console.firebase.google.com
// 2. Selecciona tu proyecto
// 3. Ve a Project Settings > General
// 4. En "Your apps", selecciona tu app web
// 5. Copia la configuración

const firebaseConfig = {
  apiKey: "TU_API_KEY",
  authDomain: "TU_PROJECT_ID.firebaseapp.com",
  projectId: "TU_PROJECT_ID",
  storageBucket: "TU_PROJECT_ID.appspot.com",
  messagingSenderId: "TU_MESSAGING_SENDER_ID",
  appId: "TU_APP_ID",
  measurementId: "TU_MEASUREMENT_ID"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// Servicios de Firebase
export const db = getFirestore(app);
export const auth = getAuth(app);
export const analytics = getAnalytics(app);