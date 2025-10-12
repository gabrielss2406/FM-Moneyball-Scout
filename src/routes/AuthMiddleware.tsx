import { useState, useEffect } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { onIdTokenChanged, User } from "firebase/auth";
import { auth } from "@/lib/firebase";

import { PageLoader } from "@/components/layout/PageLoader";

const AuthMiddleware = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onIdTokenChanged(auth, async (currentUser) => {
      if (currentUser) {
        try {
          const token = await currentUser.getIdToken();
          localStorage.setItem("firebase_id_token", token);
          setUser(currentUser);
        } catch (error) {
          console.error("Erro ao obter token:", error);
          localStorage.removeItem("firebase_id_token");
          setUser(null);
        }
      } else {
        localStorage.removeItem("firebase_id_token");
        setUser(null);
      }
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (isLoading) {
    return <PageLoader />;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default AuthMiddleware;