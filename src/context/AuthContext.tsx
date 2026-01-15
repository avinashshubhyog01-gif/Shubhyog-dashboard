import React, { createContext, useContext, useEffect, useState } from "react";

type AuthContextType = {
  role: "superadmin" | "banquetadmin" | null;
  setRole: (role: "superadmin" | "banquetadmin" | null) => void;
  isAuthReady: boolean;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [role, setRole] = useState<AuthContextType["role"]>(null);
  const [isAuthReady, setIsAuthReady] = useState(false);

  useEffect(() => {
    const storedRole = localStorage.getItem("userRole") as AuthContextType["role"];
    if (storedRole) setRole(storedRole);
    setIsAuthReady(true);
  }, []);

  useEffect(() => {
    if (role) localStorage.setItem("userRole", role);
    else localStorage.removeItem("userRole");
  }, [role]);

  return (
    <AuthContext.Provider value={{ role, setRole, isAuthReady }}>
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
