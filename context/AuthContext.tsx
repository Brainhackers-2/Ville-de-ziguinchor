
import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole } from '../types';
import { supabase } from '../lib/supabase';

const DEFAULT_AGENT_CONFIG = {
    EMAIL: 'admin@mairie.sn',
    PASSWORD: 'admin',
    OTP_CODE: '8888',
    NAME: 'Administrateur Principal'
};

export interface AgentConfig {
    EMAIL: string;
    PASSWORD: string;
    OTP_CODE: string;
    NAME: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  agentConfig: AgentConfig;
  updateAgentConfig: (newConfig: AgentConfig) => void;
  resetAgentConfig: () => void;
  registerCitizen: (data: { email: string; password: string; name: string; phone: string }) => Promise<void>;
  loginCitizen: (email: string, password: string) => Promise<void>;
  loginAgentStep1: (email: string, password?: string) => Promise<boolean>;
  loginAgentStep2: (otp: string) => Promise<void>;
  logout: () => Promise<void>;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [agentConfig, setAgentConfig] = useState<AgentConfig>(DEFAULT_AGENT_CONFIG);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initSession = async () => {
      try {
        const { data: { session }, error } = await supabase.auth.getSession();
        if (error) throw error;
        
        if (session?.user) {
          await fetchProfile(session.user.id);
        }
      } catch (err) {
        console.error("Erreur session initiale:", err);
      } finally {
        const storedConfig = localStorage.getItem('zig_agent_config');
        if (storedConfig) setAgentConfig(JSON.parse(storedConfig));
        setIsLoading(false);
      }
    };

    initSession();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      console.log("Auth Event:", event);
      if (event === 'SIGNED_IN' && session?.user) {
        await fetchProfile(session.user.id);
      } else if (event === 'SIGNED_OUT') {
        setUser(null);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchProfile = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();

      if (error) {
        console.warn("Profil introuvable ou table manquante:", error.message);
        // Si le profil n'existe pas encore (juste après inscription), on attend la fin de l'inscription
        return;
      }

      if (data) {
        setUser({
          id: data.id,
          email: data.email,
          name: data.full_name,
          role: data.role as UserRole,
          phone: data.phone
        });
      }
    } catch (err) {
      console.error("Erreur fetchProfile:", err);
    }
  };

  const registerCitizen = async (data: { email: string; password: string; name: string; phone: string }) => {
    setIsLoading(true);
    try {
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: data.email,
        password: data.password,
      });

      if (authError) throw authError;
      if (!authData.user) throw new Error("Erreur lors de la création du compte.");

      // Créer le profil associé
      const { error: profileError } = await supabase
        .from('profiles')
        .insert([{
          id: authData.user.id,
          email: data.email,
          full_name: data.name,
          phone: data.phone,
          role: 'citizen'
        }]);

      if (profileError) {
        console.error("Erreur création profil:", profileError.message);
        throw new Error("Compte créé mais profil indisponible. Vérifiez vos tables Supabase.");
      }
      
      // On rafraîchit manuellement l'utilisateur pour le dashboard
      await fetchProfile(authData.user.id);
    } catch (err: any) {
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const loginCitizen = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      if (data.user) {
        await fetchProfile(data.user.id);
      }
    } catch (err: any) {
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const loginAgentStep1 = async (email: string, password?: string) => {
    if (email === agentConfig.EMAIL) {
       return true;
    }
    throw new Error("Identifiant agent non reconnu.");
  };

  const loginAgentStep2 = async (otp: string) => {
    if (otp.trim() === agentConfig.OTP_CODE.trim()) {
      const agentUser: User = {
        id: 'agent-static-01',
        email: agentConfig.EMAIL,
        name: agentConfig.NAME,
        role: 'agent'
      };
      setUser(agentUser);
    } else {
      throw new Error("Code de sécurité invalide.");
    }
  };

  const logout = async () => {
    setIsLoading(true);
    try {
      await supabase.auth.signOut();
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  const updateAgentConfig = (newConfig: AgentConfig) => {
      setAgentConfig(newConfig);
      localStorage.setItem('zig_agent_config', JSON.stringify(newConfig));
  };

  const resetAgentConfig = () => {
      setAgentConfig(DEFAULT_AGENT_CONFIG);
      localStorage.removeItem('zig_agent_config');
  };

  return (
    <AuthContext.Provider value={{ 
      user, isAuthenticated: !!user, agentConfig, updateAgentConfig, resetAgentConfig,
      registerCitizen, loginCitizen, loginAgentStep1, loginAgentStep2, logout, isLoading 
    }}>
      {children}
    </AuthContext.Provider>
  );
};
