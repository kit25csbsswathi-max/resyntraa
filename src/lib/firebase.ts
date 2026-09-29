import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  User,
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  collection,
  setDoc,
  getDocs,
  deleteDoc,
  query,
  orderBy,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);

// Google Auth Provider
const googleProvider = new GoogleAuthProvider();

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Local Storage Fallback Key for offline resilience
const LOCAL_STORAGE_SAVED_KEY = 'resyntra_saved_analyses_cache';

function getLocalSavedAnalyses(): SavedAnalysisRecord[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_SAVED_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveLocalAnalysis(record: SavedAnalysisRecord) {
  try {
    const existing = getLocalSavedAnalyses().filter((r) => r.id !== record.id);
    localStorage.setItem(LOCAL_STORAGE_SAVED_KEY, JSON.stringify([record, ...existing]));
  } catch (e) {
    console.warn('Local storage write warning:', e);
  }
}

function deleteLocalAnalysis(id: string) {
  try {
    const remaining = getLocalSavedAnalyses().filter((r) => r.id !== id);
    localStorage.setItem(LOCAL_STORAGE_SAVED_KEY, JSON.stringify(remaining));
  } catch (e) {
    console.warn('Local storage delete warning:', e);
  }
}

// Authentication helpers
export async function signInWithGoogle(): Promise<User | null> {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;
    if (user) {
      // Sync user profile document
      const userRef = doc(db, 'users', user.uid);
      await setDoc(
        userRef,
        {
          userId: user.uid,
          displayName: user.displayName || 'Materials Researcher',
          email: user.email,
          photoURL: user.photoURL || '',
          updatedAt: new Date().toISOString(),
        },
        { merge: true }
      );
    }
    return user;
  } catch (err) {
    console.error('Sign in error:', err);
    throw err;
  }
}

export async function signOutUser(): Promise<void> {
  await signOut(auth);
}

// User Saved Analyses in Firestore
export interface SavedAnalysisRecord {
  id: string;
  userId: string;
  residueName: string;
  applicationTitle: string;
  productName: string;
  tensileMpa: number;
  elasticModulusGpa: number;
  densityGcm3: number;
  factorOfSafety: number;
  createdAt: string;
}

export async function saveAnalysisToFirestore(
  record: Omit<SavedAnalysisRecord, 'userId'>
): Promise<void> {
  const user = auth.currentUser;
  if (!user) throw new Error('User must be authenticated to save analysis.');

  const fullRecord: SavedAnalysisRecord = {
    ...record,
    userId: user.uid,
  };

  // Always persist to local cache first so offline operation is instant
  saveLocalAnalysis(fullRecord);

  const path = `users/${user.uid}/analyses/${record.id}`;
  try {
    const docRef = doc(db, 'users', user.uid, 'analyses', record.id);
    await setDoc(docRef, fullRecord);
  } catch (error) {
    console.warn('Firestore write delayed or offline, stored locally in session cache:', error);
  }
}

export async function getSavedAnalysesFromFirestore(): Promise<SavedAnalysisRecord[]> {
  const user = auth.currentUser;
  const localList = getLocalSavedAnalyses();
  if (!user) return localList;

  const path = `users/${user.uid}/analyses`;
  try {
    const colRef = collection(db, 'users', user.uid, 'analyses');
    const q = query(colRef, orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    const serverDocs = snapshot.docs.map((d) => d.data() as SavedAnalysisRecord);

    // Merge server docs with any unsynced local records
    const combinedMap = new Map<string, SavedAnalysisRecord>();
    serverDocs.forEach(r => combinedMap.set(r.id, r));
    localList.forEach(r => {
      if (!combinedMap.has(r.id)) combinedMap.set(r.id, r);
    });

    const merged = Array.from(combinedMap.values()).sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
    return merged;
  } catch (error) {
    console.warn('Cloud Firestore offline or delayed; serving cached local records:', error);
    return localList;
  }
}

export async function deleteSavedAnalysisFromFirestore(id: string): Promise<void> {
  deleteLocalAnalysis(id);
  const user = auth.currentUser;
  if (!user) return;

  const path = `users/${user.uid}/analyses/${id}`;
  try {
    const docRef = doc(db, 'users', user.uid, 'analyses', id);
    await deleteDoc(docRef);
  } catch (error) {
    console.warn('Firestore delete offline or delayed:', error);
  }
}
