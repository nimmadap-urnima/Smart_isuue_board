import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCw_1Jb5uzmqfgSFrbVXytdT5nzIDs2n04",
  authDomain: "smart-issue-board-17a25.firebaseapp.com",
  projectId: "smart-issue-board-17a25",
  storageBucket: "smart-issue-board-17a25.appspot.com",
  messagingSenderId: "604426057508",
  appId: "1:604426057508:web:99cc5606bdcac94ec225b1",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
