import { BookingSlot, BlogPost, UserRole, SiteContent, User } from '../types';
import { db, auth } from './firebaseConfig';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import * as firebaseAuth from 'firebase/auth';

// Document References using Modular API
const SLOTS_REF = doc(db, 'app_data', 'slots');
const POSTS_REF = doc(db, 'app_data', 'posts');
const CONTENT_REF = doc(db, 'app_data', 'content');

// Default Content (Fallback)
const defaultContent: SiteContent = {
  hero: {
    title: "Systemische Beratung & Entwicklung",
    subtitle: "Entdecken Sie neue Perspektiven, lösen Sie Muster auf und finden Sie Ihre eigene Lösung in einem komplexen Umfeld.",
    imageUrl: "https://picsum.photos/1920/1080?grayscale&blur=2",
    buttonText: "Termin vereinbaren"
  },
  info: {
    title: "Was ist systemische Beratung?",
    text1: "Die systemische Beratung betrachtet den Menschen nicht isoliert, sondern als Teil eines größeren Ganzen – seines \"Systems\" (Familie, Team, Organisation).",
    text2: "Wir gehen davon aus, dass Probleme oft Lösungsversuche in einem bestimmten Kontext sind. Durch gezielte Fragetechniken und Perspektivwechsel aktivieren wir Ihre Ressourcen und Selbstorganisationskräfte.",
    imageUrl: "https://picsum.photos/800/600",
    bullets: [
      "Ressourcenorientiert statt defizitorientiert",
      "Lösungsorientiert statt problemfixiert",
      "Wertschätzend und auf Augenhöhe"
    ]
  },
  about: {
    title: "Über Mich",
    name: "Anna Müller",
    role: "Systemische Beraterin (DGSF)",
    description: "Seit über 10 Jahren begleite ich Menschen und Organisationen in Veränderungsprozessen. Mein Ansatz ist geprägt von Neugier, Empathie und einer Prise Humor. Ich glaube fest daran, dass jeder Mensch die Lösung für seine Herausforderungen bereits in sich trägt.",
    quote: "\"Wege entstehen dadurch, dass man sie geht.\" – Franz Kafka",
    imageUrl: "https://picsum.photos/400/400?people"
  },
  footer: {
    companyName: "SystemFlow Beratung",
    address: "Musterstraße 12, 10115 Berlin",
    email: "kontakt@systemflow-beratung.de",
    copyright: "Alle Rechte vorbehalten."
  },
  settings: {
    notificationEmail: "admin@systemflow-beratung.de"
  }
};

export const storage = {
  // --- Auth Services ---
  login: async (email: string, password: string): Promise<User> => {
    try {
      const userCredential = await firebaseAuth.signInWithEmailAndPassword(auth, email, password);
      return {
        id: userCredential.user?.uid || '',
        name: userCredential.user?.email?.split('@')[0] || 'Admin',
        role: UserRole.ADMIN
      };
    } catch (error: any) {
      console.error("Login Error:", error);
      throw new Error(error.message);
    }
  },

  logout: async () => {
    await firebaseAuth.signOut(auth);
  },

  onAuthStateChanged: (callback: (user: User | null) => void) => {
    return firebaseAuth.onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        callback({
          id: firebaseUser.uid,
          name: firebaseUser.email?.split('@')[0] || 'Admin',
          role: UserRole.ADMIN
        });
      } else {
        callback(null);
      }
    });
  },

  // --- Data Services (Firestore) ---

  getSlots: async (): Promise<BookingSlot[]> => {
    try {
      const snap = await getDoc(SLOTS_REF);
      if (snap.exists()) {
        return snap.data()?.items as BookingSlot[];
      } else {
        // Initial Seed if empty
        const initial = [] as BookingSlot[];
        await setDoc(SLOTS_REF, { items: initial });
        return initial;
      }
    } catch (e) {
      console.error("Error fetching slots:", e);
      return [];
    }
  },

  saveSlots: async (slots: BookingSlot[]): Promise<void> => {
    try {
      await setDoc(SLOTS_REF, { items: slots });
    } catch (e) {
      console.error("Error saving slots:", e);
      throw e;
    }
  },

  getPosts: async (): Promise<BlogPost[]> => {
    try {
      const snap = await getDoc(POSTS_REF);
      if (snap.exists()) {
        const posts = snap.data()?.items;
        // Migration helper
        return posts.map((p: any) => ({
            ...p,
            likes: p.likes || 0,
            comments: p.comments || [],
            category: p.category || 'Allgemein'
        }));
      } else {
        await setDoc(POSTS_REF, { items: [] });
        return [];
      }
    } catch (e) {
      console.error("Error fetching posts:", e);
      return [];
    }
  },

  savePosts: async (posts: BlogPost[]): Promise<void> => {
    try {
      await setDoc(POSTS_REF, { items: posts });
    } catch (e) {
      console.error("Error saving posts:", e);
      throw e;
    }
  },

  getContent: async (): Promise<SiteContent> => {
    try {
      const snap = await getDoc(CONTENT_REF);
      if (snap.exists()) {
        const stored = snap.data()?.items;
        // Merge with default to ensure all fields exist (migration)
        return {
            ...defaultContent,
            ...stored,
            footer: { ...defaultContent.footer, ...(stored.footer || {}) },
            settings: { ...defaultContent.settings, ...(stored.settings || {}) }
        };
      } else {
        // Initial Seed
        await setDoc(CONTENT_REF, { items: defaultContent });
        return defaultContent;
      }
    } catch (e) {
      console.error("Error fetching content, using default:", e);
      return defaultContent;
    }
  },

  saveContent: async (content: SiteContent): Promise<void> => {
    try {
      await setDoc(CONTENT_REF, { items: content });
    } catch (e) {
      console.error("Error saving content:", e);
      throw e;
    }
  },
  
  // --- Simulation Services (No real backend for emails yet) ---
  
  sendBookingNotification: async (bookingDetails: { name: string, date: string, reason: string }) => {
     // Fetch notification email from stored content
     const snap = await getDoc(CONTENT_REF);
     let adminEmail = 'admin@example.com';
     if (snap.exists()) {
        const data = snap.data()?.items as SiteContent;
        if (data.settings?.notificationEmail) {
            adminEmail = data.settings.notificationEmail;
        }
     }
     console.log(`[MAIL SERVER] To: ${adminEmail} | Subject: New Booking | Body: ${JSON.stringify(bookingDetails)}`);
  },

  sendUserConfirmation: async (email: string, bookingDetails: { name: string, date: string, reason: string }) => {
     console.log(`[MAIL SERVER] To: ${email} | Subject: Booking Confirmation | Body: ${JSON.stringify(bookingDetails)}`);
  }
};