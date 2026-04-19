
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { AdminRequest, RequestStatus, RequestType, Attachment } from '../types';
import { useAuth } from './AuthContext';
import { useNotification } from '../components/NotificationSystem';
import { supabase } from '../lib/supabase';

interface RequestContextType {
  requests: AdminRequest[];
  createRequest: (type: RequestType, data: Record<string, string>, attachments: Attachment[], contactEmail: string) => Promise<void>;
  updateRequestStatus: (id: string, status: RequestStatus, comment?: string) => Promise<void>;
  toggleReadStatus: (id: string, isRead: boolean) => Promise<void>;
  clearHistory: () => Promise<void>;
  getUserRequests: () => AdminRequest[];
  getPendingRequests: () => AdminRequest[];
  refreshRequests: () => void;
}

const RequestContext = createContext<RequestContextType | undefined>(undefined);

export const useRequests = () => {
  const context = useContext(RequestContext);
  if (!context) throw new Error('useRequests must be used within a RequestProvider');
  return context;
};

export const RequestProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const { addNotification } = useNotification();
  const [requests, setRequests] = useState<AdminRequest[]>([]);

  const loadRequests = useCallback(async () => {
    if (!user) {
        setRequests([]);
        return;
    }

    try {
        let query = supabase.from('requests').select('*').order('created_at', { ascending: false });

        if (user.role === 'citizen') {
          query = query.eq('user_id', user.id);
        }

        const { data, error } = await query;

        if (error) {
          console.error("Erreur de chargement Supabase:", error.message);
          // Si l'erreur contient "relation does not exist", les tables n'ont pas été créées
          if (error.message.includes("relation") && error.message.includes("does not exist")) {
              addNotification("Configuration requise", "La table 'requests' n'existe pas dans Supabase. Veuillez lancer le script SQL.", "alert");
          }
          return;
        }

        if (data) {
          setRequests(data.map(r => ({
            id: r.id,
            userId: r.user_id,
            userName: r.user_name,
            email: r.email,
            type: r.type as RequestType,
            status: r.status as RequestStatus,
            date: new Date(r.created_at).toLocaleDateString('fr-FR'),
            createdAt: r.created_at,
            processedAt: r.processed_at,
            data: r.data,
            attachments: r.attachments,
            adminComment: r.admin_comment,
            isRead: r.is_read
          })));
        }
    } catch (e) {
        console.error("Exception lors du chargement des demandes:", e);
    }
  }, [user, addNotification]);

  useEffect(() => {
    loadRequests();

    const channel = supabase
      .channel('schema-db-changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'requests' }, () => {
        loadRequests();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [user, loadRequests]);

  const createRequest = async (type: RequestType, data: Record<string, string>, attachments: Attachment[], contactEmail: string) => {
    if (!user) {
        addNotification("Session expirée", "Veuillez vous reconnecter pour soumettre une demande.", "alert");
        return;
    }
    
    console.log("Tentative d'envoi de demande pour:", user.id);

    const { error } = await supabase.from('requests').insert([{
      user_id: user.id,
      user_name: user.name,
      email: contactEmail || user.email,
      type,
      data,
      attachments: attachments || [],
      status: 'pending',
      is_read: false
    }]);

    if (error) {
      console.error("Erreur d'insertion Supabase:", error);
      let errorMsg = "Impossible d'envoyer la demande.";
      
      if (error.message.includes("permission denied")) {
          errorMsg = "Accès refusé. Vérifiez les politiques RLS dans Supabase.";
      } else if (error.message.includes("relation")) {
          errorMsg = "La table 'requests' n'existe pas. Veuillez l'ajouter via l'éditeur SQL de Supabase.";
      } else {
          errorMsg += " " + error.message;
      }
      
      addNotification("Erreur", errorMsg, "alert");
      throw error;
    }
    
    addNotification("Demande envoyée", "Votre dossier a été transmis avec succès et est en cours d'étude.", "success");
    await loadRequests(); // Recharger immédiatement
  };

  const updateRequestStatus = async (id: string, status: RequestStatus, comment?: string) => {
    const { error } = await supabase
      .from('requests')
      .update({ 
        status, 
        admin_comment: comment, 
        processed_at: new Date().toISOString() 
      })
      .eq('id', id);

    if (error) {
      addNotification("Erreur", "Mise à jour échouée: " + error.message, "alert");
      throw error;
    }
    
    addNotification("Dossier mis à jour", "La décision a été enregistrée.", "success");
  };

  const toggleReadStatus = async (id: string, isRead: boolean) => {
    await supabase.from('requests').update({ is_read: isRead }).eq('id', id);
  };

  const clearHistory = async () => {
    const { error } = await supabase
      .from('requests')
      .delete()
      .neq('status', 'pending');

    if (error) throw error;
    addNotification("Historique vidé", "Les archives traitées ont été supprimées.", "info");
    await loadRequests();
  };

  const getUserRequests = () => requests;
  const getPendingRequests = () => requests;

  return (
    <RequestContext.Provider value={{ 
      requests, createRequest, updateRequestStatus, toggleReadStatus, clearHistory, getUserRequests, getPendingRequests, refreshRequests: loadRequests
    }}>
      {children}
    </RequestContext.Provider>
  );
};
