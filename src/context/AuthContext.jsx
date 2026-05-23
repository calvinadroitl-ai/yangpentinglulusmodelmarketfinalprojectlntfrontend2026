import { createContext, useContext, useEffect, useState } from "react";

import { signInWithPopup, signOut } from "firebase/auth";

import { auth, googleProvider } from "../firebase";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null,
  );

  useEffect(() => {
    localStorage.setItem(
      "user",

      JSON.stringify(user),
    );
  }, [user]);

  /* SIGNUP */

  const signup = (name, email, password) => {
    const newUser = {
      name,
      email,
      password,

      avatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500",
    };

    setUser(newUser);
  };

  /* LOGIN */

  const login = (email, password) => {
    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (savedUser?.email === email && savedUser?.password === password) {
      setUser(savedUser);

      return true;
    }

    return false;
  };

  /* GOOGLE LOGIN */

  const loginWithGoogle = async () => {
    const result = await signInWithPopup(auth, googleProvider);

    const firebaseUser = result.user;

    const newUser = {
      name: firebaseUser.displayName,

      email: firebaseUser.email,

      avatar: firebaseUser.photoURL,
    };

    setUser(newUser);
  };

  /* LOGOUT */

  const logout = async () => {
    await signOut(auth);

    setUser(null);

    localStorage.removeItem("user");
  };

  /* UPDATE PROFILE */

  const updateProfile = (updatedData) => {
    const updatedUser = {
      ...user,
      ...updatedData,
    };

    setUser(updatedUser);
  };

  return (
    <AuthContext.Provider
      value={{
        user,

        signup,
        login,

        loginWithGoogle,

        logout,

        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
