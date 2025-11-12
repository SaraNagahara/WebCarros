
import { initializeApp } from "firebase/app";
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage'

const firebaseConfig = {
  apiKey: "AIzaSyChgufmkLiitkaGG_1yF4IlUoOKoJyIBXE",
  authDomain: "webcarros-db0c0.firebaseapp.com",
  projectId: "webcarros-db0c0",
  storageBucket: "webcarros-db0c0.firebasestorage.app",
  messagingSenderId: "639378332701",
  appId: "1:639378332701:web:2bc0ceb4ea737f30b23af4"
};


const app = initializeApp(firebaseConfig);

const db= getFirestore(app)
const auth = getAuth(app)
const storage = getStorage(app)

export { db, auth, storage };