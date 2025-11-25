// Firebase Service - CRUD Operations
import {
  collection,
  addDoc,
  getDocs,
  getDoc,
  doc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  Timestamp
} from 'firebase/firestore';
import { db } from './firebase';

// ==================== COTIZACIONES ====================

/**
 * Crear una nueva cotización
 * @param {Object} cotizacionData - Datos de la cotización
 * @returns {Promise<Object>} - Documento creado con ID
 */
export const createCotizacion = async (cotizacionData) => {
  try {
    const docRef = await addDoc(collection(db, 'cotizaciones'), {
      ...cotizacionData,
      estado: 'pendiente',
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now()
    });
    return { id: docRef.id, ...cotizacionData };
  } catch (error) {
    console.error('Error creando cotización:', error);
    throw error;
  }
};

/**
 * Obtener todas las cotizaciones
 * @returns {Promise<Array>} - Array de cotizaciones
 */
export const getCotizaciones = async () => {
  try {
    const querySnapshot = await getDocs(
      query(collection(db, 'cotizaciones'), orderBy('createdAt', 'desc'))
    );
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error('Error obteniendo cotizaciones:', error);
    throw error;
  }
};

/**
 * Obtener una cotización por ID
 * @param {string} id - ID de la cotización
 * @returns {Promise<Object>} - Cotización
 */
export const getCotizacionById = async (id) => {
  try {
    const docRef = doc(db, 'cotizaciones', id);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() };
    }
    return null;
  } catch (error) {
    console.error('Error obteniendo cotización:', error);
    throw error;
  }
};

/**
 * Actualizar estado de una cotización
 * @param {string} id - ID de la cotización
 * @param {string} estado - Nuevo estado (pendiente, en_proceso, completada, cancelada)
 * @returns {Promise<void>}
 */
export const updateCotizacionEstado = async (id, estado) => {
  try {
    const docRef = doc(db, 'cotizaciones', id);
    await updateDoc(docRef, {
      estado,
      updatedAt: Timestamp.now()
    });
  } catch (error) {
    console.error('Error actualizando cotización:', error);
    throw error;
  }
};

/**
 * Eliminar una cotización
 * @param {string} id - ID de la cotización
 * @returns {Promise<void>}
 */
export const deleteCotizacion = async (id) => {
  try {
    await deleteDoc(doc(db, 'cotizaciones', id));
  } catch (error) {
    console.error('Error eliminando cotización:', error);
    throw error;
  }
};

// ==================== SERVICIOS ====================

/**
 * Obtener todos los servicios
 * @returns {Promise<Array>} - Array de servicios
 */
export const getServicios = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, 'servicios'));
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error('Error obteniendo servicios:', error);
    throw error;
  }
};

/**
 * Crear un nuevo servicio
 * @param {Object} servicioData - Datos del servicio
 * @returns {Promise<Object>} - Servicio creado
 */
export const createServicio = async (servicioData) => {
  try {
    const docRef = await addDoc(collection(db, 'servicios'), {
      ...servicioData,
      createdAt: Timestamp.now()
    });
    return { id: docRef.id, ...servicioData };
  } catch (error) {
    console.error('Error creando servicio:', error);
    throw error;
  }
};

/**
 * Actualizar un servicio
 * @param {string} id - ID del servicio
 * @param {Object} servicioData - Datos actualizados
 * @returns {Promise<void>}
 */
export const updateServicio = async (id, servicioData) => {
  try {
    const docRef = doc(db, 'servicios', id);
    await updateDoc(docRef, {
      ...servicioData,
      updatedAt: Timestamp.now()
    });
  } catch (error) {
    console.error('Error actualizando servicio:', error);
    throw error;
  }
};

/**
 * Eliminar un servicio
 * @param {string} id - ID del servicio
 * @returns {Promise<void>}
 */
export const deleteServicio = async (id) => {
  try {
    await deleteDoc(doc(db, 'servicios', id));
  } catch (error) {
    console.error('Error eliminando servicio:', error);
    throw error;
  }
};

// ==================== MÉTRICAS ====================

/**
 * Obtener métricas del sistema
 * @returns {Promise<Object>} - Objeto con métricas
 */
export const getMetricas = async () => {
  try {
    const docRef = doc(db, 'metricas', 'general');
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return docSnap.data();
    }
    return {
      clientesAtendidos: 0,
      proyectosRealizados: 0,
      anosExperiencia: 0,
      satisfaccion: 0
    };
  } catch (error) {
    console.error('Error obteniendo métricas:', error);
    throw error;
  }
};

/**
 * Actualizar métricas
 * @param {Object} metricasData - Datos de métricas
 * @returns {Promise<void>}
 */
export const updateMetricas = async (metricasData) => {
  try {
    const docRef = doc(db, 'metricas', 'general');
    await updateDoc(docRef, metricasData);
  } catch (error) {
    console.error('Error actualizando métricas:', error);
    throw error;
  }
};

// ==================== USUARIOS ====================

/**
 * Crear perfil de usuario en Firestore
 * @param {string} uid - ID del usuario
 * @param {Object} userData - Datos del usuario
 * @returns {Promise<void>}
 */
export const createUserProfile = async (uid, userData) => {
  try {
    const docRef = doc(db, 'usuarios', uid);
    await updateDoc(docRef, {
      ...userData,
      createdAt: Timestamp.now()
    });
  } catch (error) {
    console.error('Error creando perfil de usuario:', error);
    throw error;
  }
};

/**
 * Obtener perfil de usuario
 * @param {string} uid - ID del usuario
 * @returns {Promise<Object>} - Datos del usuario
 */
export const getUserProfile = async (uid) => {
  try {
    const docRef = doc(db, 'usuarios', uid);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return docSnap.data();
    }
    return null;
  } catch (error) {
    console.error('Error obteniendo perfil de usuario:', error);
    throw error;
  }
};

/**
 * Obtener todos los usuarios (solo admin)
 * @returns {Promise<Array>} - Array de usuarios
 */
export const getUsuarios = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, 'usuarios'));
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error('Error obteniendo usuarios:', error);
    throw error;
  }
};
