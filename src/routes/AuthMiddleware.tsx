import { useState, useEffect } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { onIdTokenChanged, User } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useUnleashContext } from "@unleash/proxy-client-react";
import { jwtDecode } from "jwt-decode";

import { PageLoader } from "@/components/layout/PageLoader";

const AuthMiddleware = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const updateContext = useUnleashContext();

  useEffect(() => {
    const unsubscribe = onIdTokenChanged(auth, async (currentUser) => {
      if (currentUser) {
        try {
          const token = await currentUser.getIdToken();
          const decodedToken: { group?: string } = jwtDecode(token);
          updateContext({ group: decodedToken.group });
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
  }, [updateContext]);

  if (isLoading) {
    return <PageLoader />;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default AuthMiddleware;