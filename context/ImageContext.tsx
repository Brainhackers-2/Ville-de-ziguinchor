
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { SiteImage } from '../types';
import { useNotification } from '../components/NotificationSystem';

const IMAGE_CONTEXT_VERSION = '17.0';
const STORAGE_KEY = 'ziguinchor_portal_images_v17';
const VERSION_KEY = 'ziguinchor_portal_version_v17';

const DEFAULT_IMAGES: SiteImage[] = [
  // --- HERO & ENTÊTES ---
  { id: 'h1', key: 'home_hero', label: 'Accueil : Grande Vue de Ziguinchor', url: 'https://s.rfi.fr/media/display/f746746a-cfbe-11ee-9911-005056a90284/w:980/p:16x9/IMG_8375.jpg', category: 'hero', type: 'image' },
  { id: 'h2', key: 'procedures_hero', label: 'Démarches : Illustration Administrative', url: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=1920&auto=format&fit=crop', category: 'hero', type: 'image' },
  { id: 'h3', key: 'documents_hero', label: 'Documents : Bibliothèque Archives', url: 'https://images.unsplash.com/photo-1568667256549-094345857637?q=80&w=1920&auto=format&fit=crop', category: 'hero', type: 'image' },
  { id: 'h4', key: 'actualites_hero', label: 'Actualités : Journalisme de ville', url: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=1920&auto=format&fit=crop', category: 'hero', type: 'image' },
  { id: 'h5', key: 'contact_hero', label: 'Contact : Communication & Accueil', url: 'https://images.unsplash.com/photo-1423666639041-f56000c27a9a?q=80&w=1920&auto=format&fit=crop', category: 'hero', type: 'image' },
  { id: 'h6', key: 'galerie_hero', label: 'Galerie : Culture & Art', url: 'https://i.ytimg.com/vi/LVKxd0LRGQQ/maxresdefault.jpg', category: 'hero', type: 'image' },
  { id: 'l1', key: 'site_logo', label: 'Logo Officiel de la Ville', url: 'https://tse2.mm.bing.net/th/id/OIP.nDA9JIVqnnNXj19juUFOuwHaHa?rs=1&pid=ImgDetMain&o=7&rm=3', category: 'content', type: 'image' },

  // --- CONTENU ÉDITORIAL ---
  { id: 'c1', key: 'commune_history', label: 'Commune : Histoire & Patrimoine', url: 'https://explorelemonde.com/wp-content/uploads/2019/02/ziguinchor-se%CC%81ne%CC%81gal-casamance-visite-2000x1333.jpg', category: 'content', type: 'image' },
  { id: 'c2', key: 'geography_nature', label: 'Commune : Nature & Mangroves', url: 'https://www.guidesulysse.com/images/destinations/iStock-694213096.jpg', category: 'content', type: 'image' },
  
  // --- ÉQUIPE MUNICIPALE ---
  { id: 't0', key: 'team_0', label: 'Maire : Djibril Sonko', url: 'https://image.seneweb.com/content/news/2025-39-24/thumb_1260x800_68d443b0a4bcd_ANBuckWfHm.jpg', category: 'profile', type: 'image' },
  { id: 't1', key: 'team_1', label: '1ere Adj : Aida Bodian', url: 'https://cmsphoto.ww-cdn.com/superstatic/334227/art/grande/62262879-45180499.jpg?v=1644540181', category: 'profile', type: 'image' },
  { id: 't2', key: 'team_2', label: '3e Adj : Oulimata Sidibé', url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZfbQF6EzMPUlRU_NkjaOfCQytSCxUOqgfOA&s', category: 'profile', type: 'image' },
  { id: 't3', key: 'team_3', label: '4e Adj : Alassane DIEDHIOU', url: 'https://www.exclusif.net/photo/art/grande/81190850-58520250.jpg?v=1719314146', category: 'profile', type: 'image' },
  { id: 'tm', key: 'commune_mayor', label: 'Portrait Message du Maire', url: 'https://image.seneweb.com/content/news/2025-39-24/thumb_1260x800_68d443b0a4bcd_ANBuckWfHm.jpg', category: 'profile', type: 'image' },

  // --- PARTENAIRES ---
  { id: 'p4', key: 'partner_eu', label: 'Partenaire : Commission Européenne', url: 'https://thumbs.dreamstime.com/b/europ%C3%A9en-de-commission-41969352.jpg', category: 'content', type: 'image' },
  { id: 'p5', key: 'partner_uasz', label: 'Partenaire : UASZ', url: 'https://tse2.mm.bing.net/th/id/OIP.tXQkhrALYk2VA9ugza8w9gHaHa?rs=1&pid=ImgDetMain&o=7&rm=3', category: 'content', type: 'image' },
  { id: 'p6', key: 'partner_bouake', label: 'Partenaire : Ville de Bouaké', url: 'https://tse3.mm.bing.net/th/id/OIP.t57FxpyiwaluYy-s1DWUxgHaI_?rs=1&pid=ImgDetMain&o=7&rm=3', category: 'content', type: 'image' },
  { id: 'p7', key: 'partner_dimbaya', label: 'Partenaire : Federation Dimbaya', url: 'https://tse3.mm.bing.net/th/id/OIP.vuhX9U8iSI2LCWPFMN0oRwHaEm?rs=1&pid=ImgDetMain&o=7&rm=3', category: 'content', type: 'image' },
  { id: 'p8', key: 'partner_saint_maur', label: 'Partenaire : Ville de Saint Maur', url: 'https://th.bing.com/th/id/R.c1fc6f47b723718bb022ec68e2872f5b?rik=3mAwafyFYP5fOQ&pid=ImgRaw&r=0', category: 'content', type: 'image' },

  // --- ACTUALITÉS ---
  { id: 'n4', key: 'news_4', label: 'Inauguration Tilène', url: 'https://www.dakaractu.com/photo/art/grande/91477341-64300626.jpg?v=1759407524', category: 'news', type: 'image' },
  { id: 'n6', key: 'news_6', label: 'Jakartamans', url: 'https://www.autre-avenir.com/media/4225/big/jakartaman-senegal.jpg', category: 'news', type: 'image' },
  { id: 'n7', key: 'news_7', label: 'Coopération Kanifing', url: 'https://optipork.com/wp-content/uploads/2016/01/ol.jpg', category: 'news', type: 'image' },
  { id: 'n9', key: 'news_9', label: 'Hommage Soldats', url: 'https://i.ytimg.com/vi/V1nomQXgA0A/maxresdefault.jpg', category: 'news', type: 'image' },
  { id: 'n5', key: 'news_5', label: 'Homme Plastique', url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLMUdocoK1WKJX12VK-ZUBg6e-aQcmIHrlpA&s', category: 'news', type: 'image' },
  { id: 'n8', key: 'news_8', label: 'Commémoration Joola', url: 'https://lequotidien.sn/wp-content/uploads/2024/08/Memorial-musee-Le-Joola.jpg', category: 'news', type: 'image' },
  { id: 'n10', key: 'news_10', label: 'Formation Agents', url: 'https://cnfplf.gouv.sn/wp-content/uploads/2025/08/14.jpg', category: 'news', type: 'image' },
  { id: 'n11', key: 'news_11', label: 'Promovilles', url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUmeZIypA2pp8Mcpz9nEvBthMmMLwTWig74Q&s', category: 'news', type: 'image' },
  { id: 'n12', key: 'news_12', label: 'Bourses Nanu Yaatal', url: 'https://i.ytimg.com/vi/la_5JsxUj_c/hq720.jpg?sqp=-oaymwE7CK4FEIIDSFryq4qpAy0IARUAAAAAGAElAADIQj0AgKJD8AEB-AH-CYAC0AWKAgwIABABGGUgUihMMA8=&rs=AOn4CLDBUg8eclOIf8NAUp01AHuLwaEUdg', category: 'news', type: 'image' },
  { id: 'n13', key: 'news_13', label: 'Visite Chantier', url: 'https://uasz.sn/wp-content/uploads/2025/11/IMG_0034-scaled.jpg', category: 'news', type: 'image' },
  { id: 'n14', key: 'news_14', label: 'Éclairage Public', url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQfcxNzJhPK1wS2ZF3WtUW2NUjdVZKLHDi2-w&s', category: 'news', type: 'image' },
  { id: 'n15', key: 'news_15', label: 'Projet Déplacés', url: 'https://aps.sn/wp-content/uploads/2025/03/mortallatinedeux.webp', category: 'news', type: 'image' },
  { id: 'n16', key: 'news_16', label: 'Ordination Mgr Manga', url: 'https://fidespost.org/wp-content/uploads/2024/11/IMG-20241124-WA0024.jpg', category: 'news', type: 'image' },
  { id: 'n17', key: 'news_17', label: 'Matériels EPS', url: 'https://aps.sn/wp-content/uploads/2025/06/bbb-2.webp', category: 'news', type: 'image' },
  { id: 'n18', key: 'news_18', label: 'Visite Imam Ratib', url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTisyH0Q6UMXQBxXTECL97RH2-PVKf3eUJxSA&s', category: 'news', type: 'image' },
  
  // --- VIDÉOS ---
  { id: 'v2', key: 'video_cultural_2', label: 'Ville de Ziguinchor', url: 'https://tse3.mm.bing.net/th/id/OIP.ZBXPUYeh7i2pnflQsZqc-QHaFj?rs=1&pid=ImgDetMain&o=7&rm=3', category: 'video', type: 'video', videoUrl: 'https://youtu.be/HhQ99agXA0E' },
  { id: 'v1', key: 'video_cultural_1', label: 'Patrimoine', url: 'https://i.ytimg.com/vi/pTOo1QWU43E/maxresdefault.jpg', category: 'video', type: 'video', videoUrl: 'https://youtu.be/pTOo1QWU43E' },
  { id: 'v3', key: 'video_cultural_3', label: 'Projet kansahoudy', url: 'https://aps.sn/wp-content/uploads/2025/02/reji-quartier-hom.webp', category: 'video', type: 'video', videoUrl: 'https://youtu.be/YHfJJCcyjBc' },
  { id: 'v4', key: 'video_cultural_4', label: 'Pêche Artisanale', url: 'https://laviesenegalaise.com/wp-content/uploads/2022/12/Peche-artisanale-au-Senegal.jpg', category: 'video', type: 'video', videoUrl: 'https://youtu.be/JnqRCU_3flg' },
];

interface ImageContextType {
  siteImages: SiteImage[];
  getImage: (key: string) => string | null;
  updateImage: (key: string, newUrl: string, type?: 'image' | 'video', videoUrl?: string) => void;
  addImage: (image: Omit<SiteImage, 'id'>) => void;
  deleteImage: (id: string) => void;
}

const ImageContext = createContext<ImageContextType | undefined>(undefined);

export const useSiteImages = () => {
  const context = useContext(ImageContext);
  if (!context) throw new Error('useSiteImages must be used within an ImageProvider');
  return context;
};

export const ImageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [siteImages, setSiteImages] = useState<SiteImage[]>([]);
  const { addNotification } = useNotification();

  useEffect(() => {
    // Nettoyage des anciennes clés pour éviter les conflits
    localStorage.removeItem('zig_site_images');
    localStorage.removeItem('zig_site_images_version');
    localStorage.removeItem('ziguinchor_portal_images_v3');
    localStorage.removeItem('ziguinchor_portal_version_v3');
    localStorage.removeItem('ziguinchor_portal_images_v4');
    localStorage.removeItem('ziguinchor_portal_version_v4');
    localStorage.removeItem('ziguinchor_portal_images_v5');
    localStorage.removeItem('ziguinchor_portal_version_v5');
    localStorage.removeItem('ziguinchor_portal_images_v6');
    localStorage.removeItem('ziguinchor_portal_version_v6');
    localStorage.removeItem('ziguinchor_portal_images_v7');
    localStorage.removeItem('ziguinchor_portal_version_v7');
    localStorage.removeItem('ziguinchor_portal_images_v8');
    localStorage.removeItem('ziguinchor_portal_version_v8');
    localStorage.removeItem('ziguinchor_portal_images_v9');
    localStorage.removeItem('ziguinchor_portal_version_v9');
    localStorage.removeItem('ziguinchor_portal_images_v10');
    localStorage.removeItem('ziguinchor_portal_version_v10');
    localStorage.removeItem('ziguinchor_portal_images_v11');
    localStorage.removeItem('ziguinchor_portal_version_v11');
    localStorage.removeItem('ziguinchor_portal_images_v12');
    localStorage.removeItem('ziguinchor_portal_version_v12');
    localStorage.removeItem('ziguinchor_portal_images_v13');
    localStorage.removeItem('ziguinchor_portal_version_v13');
    localStorage.removeItem('ziguinchor_portal_images_v14');
    localStorage.removeItem('ziguinchor_portal_version_v14');
    localStorage.removeItem('ziguinchor_portal_images_v15');
    localStorage.removeItem('ziguinchor_portal_version_v15');
    localStorage.removeItem('ziguinchor_portal_images_v16');
    localStorage.removeItem('ziguinchor_portal_version_v16');
    
    const stored = localStorage.getItem(STORAGE_KEY);
    const version = localStorage.getItem(VERSION_KEY);
    
    if (stored && version === IMAGE_CONTEXT_VERSION) {
      setSiteImages(JSON.parse(stored));
    } else {
      setSiteImages(DEFAULT_IMAGES);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_IMAGES));
      localStorage.setItem(VERSION_KEY, IMAGE_CONTEXT_VERSION);
    }
  }, []);

  const getImage = (key: string) => {
    return siteImages.find(img => img.key === key)?.url || null;
  };

  const updateImage = useCallback((key: string, newUrl: string, type: 'image' | 'video' = 'image', videoUrl?: string) => {
    setSiteImages(prev => {
      const updated = prev.map(img => img.key === key ? { ...img, url: newUrl, type, videoUrl } : img);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
    addNotification("Média mis à jour", "Le contenu visuel a été actualisé.", "success");
  }, [addNotification]);

  const addImage = useCallback((image: Omit<SiteImage, 'id'>) => {
    const newImage: SiteImage = { ...image, id: 'dyn-' + Date.now() };
    setSiteImages(prev => {
      const updated = [...prev, newImage];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
    addNotification("Média ajouté", "Le nouveau contenu est disponible dans la galerie.", "success");
  }, [addNotification]);

  const deleteImage = useCallback((id: string) => {
    setSiteImages(prev => {
      const updated = prev.filter(img => img.id !== id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
    addNotification("Média supprimé", "Le contenu a été retiré du site.", "info");
  }, [addNotification]);

  return (
    <ImageContext.Provider value={{ siteImages, getImage, updateImage, addImage, deleteImage }}>
      {children}
    </ImageContext.Provider>
  );
};

