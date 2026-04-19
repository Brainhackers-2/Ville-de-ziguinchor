
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { DocumentItem } from '../types';
import { DOCUMENTS as INITIAL_DOCUMENTS } from '../constants';
import { useNotification } from '../components/NotificationSystem';

interface DocumentContextType {
  documents: DocumentItem[];
  addDocument: (doc: Omit<DocumentItem, 'id'>) => void;
  updateDocument: (doc: DocumentItem) => void;
  deleteDocument: (id: number) => void;
}

const DocumentContext = createContext<DocumentContextType | undefined>(undefined);

export const useDocuments = () => {
  const context = useContext(DocumentContext);
  if (!context) {
    throw new Error('useDocuments must be used within a DocumentProvider');
  }
  return context;
};

export const DocumentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [documents, setDocuments] = useState<DocumentItem[]>([]);
  const { addNotification } = useNotification();

  useEffect(() => {
    const stored = localStorage.getItem('zig_public_documents');
    if (stored) {
      setDocuments(JSON.parse(stored));
    } else {
      setDocuments(INITIAL_DOCUMENTS);
      localStorage.setItem('zig_public_documents', JSON.stringify(INITIAL_DOCUMENTS));
    }
  }, []);

  const addDocument = useCallback((doc: Omit<DocumentItem, 'id'>) => {
    const newDoc = { ...doc, id: Date.now() };
    setDocuments(prev => {
      const updated = [newDoc, ...prev];
      localStorage.setItem('zig_public_documents', JSON.stringify(updated));
      return updated;
    });
    addNotification("Document ajouté", `Le document "${doc.title}" est maintenant public.`, "success");
  }, [addNotification]);

  const updateDocument = useCallback((updatedDoc: DocumentItem) => {
    setDocuments(prev => {
      const updated = prev.map(d => d.id === updatedDoc.id ? updatedDoc : d);
      localStorage.setItem('zig_public_documents', JSON.stringify(updated));
      return updated;
    });
    addNotification("Document mis à jour", `Les modifications ont été enregistrées.`, "success");
  }, [addNotification]);

  const deleteDocument = useCallback((id: number) => {
    setDocuments(prev => {
      const docToDelete = prev.find(d => d.id === id);
      const updated = prev.filter(d => d.id !== id);
      localStorage.setItem('zig_public_documents', JSON.stringify(updated));
      if (docToDelete) {
        addNotification("Document supprimé", `Le document "${docToDelete.title}" a été retiré.`, "info");
      }
      return updated;
    });
  }, [addNotification]);

  return (
    <DocumentContext.Provider value={{ documents, addDocument, updateDocument, deleteDocument }}>
      {children}
    </DocumentContext.Provider>
  );
};
