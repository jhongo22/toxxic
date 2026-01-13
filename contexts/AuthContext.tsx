"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import Cookies from 'js-cookie';

interface Usuario {
  idUsuario: number;
  usuario: string;
  nombres: string;
  apellidos: string;
  idRol: number;
  rolDescripcion: string;
}

interface AuthContextType {
  usuario: Usuario | null;
  login: (usuario: string, clave: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [usuario, setUsuario] = useState<Usuario | null>(null);

  useEffect(() => {
    const userCookie = Cookies.get('usuario');
    if (userCookie) {
      setUsuario(JSON.parse(userCookie));
    }
  }, []);

  const login = async (usuario: string, clave: string): Promise<boolean> => {
    // Login simulado con datos quemados
    if (usuario === 'admin' && clave === 'admin123') {
      const user: Usuario = {
        idUsuario: 1,
        usuario: 'admin',
        nombres: 'Administrador',
        apellidos: 'Sistema',
        idRol: 1,
        rolDescripcion: 'Administrador',
      };
      setUsuario(user);
      Cookies.set('usuario', JSON.stringify(user), { expires: 7 });
      return true;
    }
    return false;
  };

  const logout = () => {
    setUsuario(null);
    Cookies.remove('usuario');
  };

  return (
    <AuthContext.Provider
      value={{
        usuario,
        login,
        logout,
        isAuthenticated: !!usuario,
        isAdmin: usuario?.idRol === 1,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe usarse dentro de un AuthProvider');
  }
  return context;
};
