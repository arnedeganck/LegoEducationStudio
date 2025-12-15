import { Workshop } from '../types';
import { db, isConfigured } from '../firebase';
import { WORKSHOPS as DEFAULT_WORKSHOPS } from '../constants';
import { 
  collection, 
  getDocs, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc 
} from 'firebase/firestore';

// Collection names
const WORKSHOPS_COLLECTION = 'workshops';
const ALLOWED_USERS_COLLECTION = 'allowed_users';

export const WorkshopService = {
  // --- WORKSHOPS ---

  getAll: async (): Promise<Workshop[]> => {
    // FALLBACK: Als firebase niet geconfigureerd is, toon demo data
    if (!isConfigured) {
        console.warn("Firebase niet geconfigureerd: Toon demo data");
        return DEFAULT_WORKSHOPS;
    }

    try {
      const querySnapshot = await getDocs(collection(db, WORKSHOPS_COLLECTION));
      const workshops = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Workshop[];
      return workshops;
    } catch (e) {
      console.error("Fout bij laden workshops:", e);
      return [];
    }
  },

  add: async (workshop: Omit<Workshop, 'id'>): Promise<void> => {
    if (!isConfigured) return; 
    try {
      await addDoc(collection(db, WORKSHOPS_COLLECTION), workshop);
    } catch (e) {
      console.error("Fout bij toevoegen:", e);
      throw e;
    }
  },

  update: async (workshop: Workshop): Promise<void> => {
    if (!isConfigured) return;
    try {
      // ID halen we uit het object omdat dit de document key is, niet een veld in de data
      const { id, ...data } = workshop;
      const workshopRef = doc(db, WORKSHOPS_COLLECTION, id);
      await updateDoc(workshopRef, data);
    } catch (e) {
      console.error("Fout bij updaten:", e);
      throw e;
    }
  },

  delete: async (id: string): Promise<void> => {
    if (!isConfigured) return;
    try {
      await deleteDoc(doc(db, WORKSHOPS_COLLECTION, id));
    } catch (e) {
      console.error("Fout bij verwijderen:", e);
      throw e;
    }
  },

  // --- USER MANAGEMENT (Beveiliging) ---

  // Check of email in whitelist staat
  isUserAllowed: async (email: string): Promise<boolean> => {
    if (!isConfigured) return true;

    try {
      const querySnapshot = await getDocs(collection(db, ALLOWED_USERS_COLLECTION));
      const allowedEmails = querySnapshot.docs.map(doc => doc.data().email.toLowerCase());
      return allowedEmails.includes(email.toLowerCase());
    } catch (e) {
      console.error("Fout bij checken rechten:", e);
      return false;
    }
  },

  // Haal lijst beheerders op
  getAllowedUsers: async (): Promise<{id: string, email: string}[]> => {
    if (!isConfigured) {
        return [
            { id: '1', email: 'admin@ledo.be' },
            { id: '2', email: 'directie@richtpunt.be' }
        ];
    }

    const querySnapshot = await getDocs(collection(db, ALLOWED_USERS_COLLECTION));
    return querySnapshot.docs.map(doc => ({ id: doc.id, email: doc.data().email }));
  },

  // Nieuwe beheerder toevoegen
  addAllowedUser: async (email: string): Promise<void> => {
    if (!isConfigured) return;
    await addDoc(collection(db, ALLOWED_USERS_COLLECTION), { 
      email: email.toLowerCase(),
      createdAt: new Date().toISOString()
    });
  },

  // Beheerder verwijderen
  removeAllowedUser: async (id: string): Promise<void> => {
    if (!isConfigured) return;
    await deleteDoc(doc(db, ALLOWED_USERS_COLLECTION, id));
  }
};