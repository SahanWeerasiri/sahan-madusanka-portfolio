import { getApps, initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || process.env.apiKey || '',
  authDomain: 'gen-lang-client-0056984403.firebaseapp.com',
  databaseURL: 'https://gen-lang-client-0056984403-default-rtdb.firebaseio.com',
  projectId: 'gen-lang-client-0056984403',
  storageBucket: 'gen-lang-client-0056984403.firebasestorage.app',
  messagingSenderId: '995232229730',
  appId: '1:995232229730:web:05acbefc6cafad73de243b',
}

const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig)
export const db = getFirestore(app)
