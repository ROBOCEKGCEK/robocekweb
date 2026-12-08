import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";
import { auth, db } from "./client";

export async function signInWithGoogle() {
  if (!auth || !db) {
    throw new Error("Firebase authentication is not configured. Please check environment variables.");
  }

  const credential = await signInWithPopup(auth, new GoogleAuthProvider());
  const userRef = doc(db, "users", credential.user.uid);
  const profileSnap = await getDoc(userRef);

  if (!profileSnap.exists()) {
    await setDoc(userRef, {
      uid: credential.user.uid,
      fullName: credential.user.displayName || "",
      email: credential.user.email || "",
      phoneNumber: "",
      phone: "",
      branch: "",
      yearSemester: "",
      year: "",
      interests: [],
      comments: "",
      status: "Pending Approval",
      membershipId: null,
      createdAt: serverTimestamp(),
    });
  }

  return credential.user;
}
