// src/hooks/useAuth.ts
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { login as apiLogin, register as apiRegister } from '../api/auth';
import { AuthUser, LoginRequest, RegisterRequest, AuthResponse } from '../type';

export const useAuth = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Charger l'état de l'utilisateur au démarrage de l'application (si token existe)
  useEffect(() => {
    const storedToken = localStorage.getItem('jwtToken');
    const storedUsername = localStorage.getItem('username');
    const storedEmail = localStorage.getItem('email');
    const storedRoles = localStorage.getItem('roles');

    if (storedToken && storedUsername && storedRoles) {
      try {
        const rolesArray: string[] = JSON.parse(storedRoles);
        setUser({ username: storedUsername, email: storedEmail || '', roles: rolesArray });
      } catch (e) {
        console.error('Failed to parse roles or user data from localStorage', e);
        logout(); // Déconnexion si les données sont corrompues
      }
    }
    setIsLoading(false);
  }, []);

  // Fonction de connexion
  const login = async (credentials: LoginRequest): Promise<boolean> => {
    setIsLoading(true);
    setError(null);
    try {
      const response: AuthResponse = await apiLogin(credentials);
      
      // Stocker les infos dans le localStorage
      localStorage.setItem('jwtToken', response.accessToken);
      localStorage.setItem('username', response.username);
      localStorage.setItem('email', response.email);
      localStorage.setItem('roles', JSON.stringify(response.roles));

      // Mettre à jour l'état de l'utilisateur
      setUser({
        username: response.username,
        email: response.email,
        roles: response.roles
      });
      return true; // Connexion réussie
    } catch (e: any) {
      console.error('Login failed:', e.response?.data || e.message);
      setError(e.response?.data?.message || 'Identifiants invalides ou erreur de serveur.');
      return false; // Connexion échouée
    } finally {
      setIsLoading(false);
    }
  };

  // Fonction d'inscription
  const register = async (userData: RegisterRequest): Promise<boolean> => {
    setIsLoading(true);
    setError(null);
    try {
      await apiRegister(userData);
      return true; // Inscription réussie
    } catch (e: any) {
      console.error('Registration failed:', e.response?.data || e.message);
      setError(e.response?.data?.message || 'Erreur lors de l\'inscription. L\'utilisateur ou l\'email existe peut-être déjà.');
      return false; // Inscription échouée
    } finally {
      setIsLoading(false);
    }
  };

  // Fonction de déconnexion
  const logout = () => {
    localStorage.removeItem('jwtToken');
    localStorage.removeItem('username');
    localStorage.removeItem('email');
    localStorage.removeItem('roles');
    setUser(null);
    navigate('/login'); // Rediriger vers la page de connexion
  };

  const isAuthenticated = !!user; // Vérifie si un utilisateur est connecté

  return {
    user,
    isLoading,
    error,
    isAuthenticated,
    login,
    register,
    logout,
    setError // Permet de vider les erreurs depuis le composant
  };
};