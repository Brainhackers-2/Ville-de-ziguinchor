import React, { useState, useEffect } from 'react';
import { useAuth, AgentConfig } from '../context/AuthContext';
import { useRequests } from '../context/RequestContext';
import { useDocuments } from '../context/DocumentContext';
import { useSiteImages } from '../context/ImageContext';
import { RequestType, DocumentItem, SiteImage, RequestStatus } from '../types';
import SafeImage from '../components/SafeImage';

interface ActionModalState {
    isOpen: boolean;
    requestId: string | null;
    actionType: 'approved' | 'rejected' | null;
}

const DashboardAgent: React.FC = () => {
  const { user, agentConfig, updateAgentConfig } = useAuth();
  const { getPendingRequests, updateRequestStatus, toggleReadStatus, clearHistory } = useRequests();
  const { documents, addDocument, updateDocument, deleteDocument } = useDocuments();
  const { siteImages, updateImage, addImage, deleteImage } = useSiteImages();
  
  const [activeTab, setActiveTab] = useState<'requests' | 'documents' | 'images'>('requests');
  const [statusFilter, setStatusFilter] = useState<RequestStatus | 'all'>('pending');
  const [typeFilter, setTypeFilter] = useState<RequestType | 'all'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  
  const [imageCategoryFilter, setImageCategoryFilter] = useState<SiteImage['category'] | 'all'>('all');
  
  const [modalState, setModalState] = useState<ActionModalState>({ isOpen: false, requestId: null, actionType: null });
  const [comment, setComment] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  
  const [showSettings, setShowSettings] = useState(false);
  const [settingsForm, setSettingsForm] = useState<AgentConfig>(agentConfig);

  useEffect(() => {
    if (showSettings) setSettingsForm(agentConfig);
  }, [showSettings, agentConfig]);

  const [showDocModal, setShowDocModal] = useState(false);
  const [editingDoc, setEditingDoc] = useState<DocumentItem | null>(null);
  const [docForm, setDocForm] = useState({ title: '', type: 'PDF', size: '0 MB', fileData: '' });

  const [editingImage, setEditingImage] = useState<SiteImage | null>(null);
  const [showImageModal, setShowImageModal] = useState(false);
  const [imageForm, setImageForm] = useState({ 
    key: '', 
    label: '', 
    url: '', 
    category: 'content' as SiteImage['category'], 
    type: 'image' as 'image' | 'video', 
    videoUrl: '' 
  });

  const filteredRequests = getPendingRequests().filter(r => {
      const matchesStatus = statusFilter === 'all' || r.status === statusFilter;
      const matchesType = typeFilter === 'all' || r.type === typeFilter;
      const matchesSearch = r.userName.toLowerCase().includes(searchTerm.toLowerCase()) || r.userId.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesStatus && matchesType && matchesSearch;
  });

  const filteredImages = siteImages.filter(img => {
      if (imageCategoryFilter === 'all') return true;
      return img.category === imageCategoryFilter;
  }).sort((a, b) => a.category.localeCompare(b.category));

  const handleToggleRead = (id: string, currentRead?: boolean) => toggleReadStatus(id, !currentRead);
  const handleClearHistory = () => { if (window.confirm("Purger l'historique complet des dossiers traités ?")) clearHistory(); };
  const handleSaveSettings = (e: React.FormEvent) => { e.preventDefault(); updateAgentConfig(settingsForm); setShowSettings(false); };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'doc' | 'img') => {
      const file = e.target.files?.[0];
      if (file) {
          const reader = new FileReader();
          reader.onloadend = () => {
              if (type === 'doc') {
                  setDocForm({ ...docForm, fileData: reader.result as string, size: (file.size / (1024 * 1024)).toFixed(1) + " MB" });
              } else {
                  setImageForm({ ...imageForm, url: reader.result as string });
              }
          };
          reader.readAsDataURL(file);
      }
  };

  const handleSaveDocument = (e: React.FormEvent) => {
      e.preventDefault();
      if (editingDoc) updateDocument({ ...editingDoc, ...docForm, date: new Date().toLocaleDateString('fr-FR') });
      else addDocument({ ...docForm, date: new Date().toLocaleDateString('fr-FR') });
      setShowDocModal(false); setEditingDoc(null);
  };

  const handleSaveSiteImage = (e: React.FormEvent) => {
      e.preventDefault();
      if (editingImage) {
          updateImage(editingImage.key, imageForm.url, imageForm.type, imageForm.videoUrl);
      } else {
          addImage({ ...imageForm });
      }
      setShowImageModal(false);
      setEditingImage(null);
  };

  const handleDeleteDoc = (id: number) => {
      if (window.confirm("Confirmer la suppression de ce document ?")) deleteDocument(id);
  };

  const handleDeleteImage = (id: string) => {
      if (window.confirm("Confirmer la suppression de ce média ?")) deleteImage(id);
  };

  const formatDateTime = (isoString: string) => {
    const date = new Date(isoString);
    return {
        date: date.toLocaleDateString('fr-FR'),
        time: date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
    };
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-surface-950 py-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
             <div>
                <h1 className="text-3xl font-black text-gray-900 dark:text-white font-heading uppercase tracking-tighter">Console Municipale</h1>
                <p className="text-gray-500 dark:text-gray-400 flex items-center gap-2">
                   <span className="w-2 h-2 bg-zig-green rounded-full animate-pulse"></span>
                   Agent de service : <span className="font-bold text-gray-800 dark:text-gray-200 underline decoration-zig-gold underline-offset-4">{user?.name}</span>
                </p>
            </div>
            
            <div className="flex gap-2 bg-white dark:bg-surface-900 p-1.5 rounded-2xl shadow-sm border border-gray-200 dark:border-surface-800 transition-colors">
                <button onClick={() => setActiveTab('requests')} className={`px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'requests' ? 'bg-zig-green text-white shadow-lg' : 'text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300'}`}>Dossiers</button>
                <button onClick={() => setActiveTab('documents')} className={`px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'documents' ? 'bg-zig-green text-white shadow-lg' : 'text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300'}`}>Public</button>
                <button onClick={() => setActiveTab('images')} className={`px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'images' ? 'bg-zig-green text-white shadow-lg' : 'text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300'}`}>Médias</button>
            </div>

            <div className="flex gap-2">
                <button onClick={handleClearHistory} title="Vider l'historique" className="h-11 w-11 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-full flex items-center justify-center border border-red-100 dark:border-red-900/40 hover:bg-red-600 hover:text-white transition-all shadow-sm"><i className="fas fa-eraser"></i></button>
                <button onClick={() => setShowSettings(true)} className="h-11 w-11 bg-white dark:bg-surface-800 border border-gray-200 dark:border-surface-700 rounded-full text-gray-500 dark:text-gray-400 shadow-sm hover:text-zig-green hover:border-zig-green transition-all"><i className="fas fa-user-lock"></i></button>
            </div>
        </div>
        
        {activeTab === 'requests' && (
            <div className="animate-fade-in space-y-6">
                <div className="bg-white dark:bg-surface-900 rounded-2xl shadow-sm p-4 md:p-5 flex flex-col md:flex-row items-center gap-4 border border-gray-200 dark:border-surface-800 transition-colors">
                    <div className="flex-grow relative w-full">
                        <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500"></i>
                        <input type="text" className="w-full pl-12 pr-4 py-3 border border-gray-100 dark:border-surface-800 rounded-xl text-sm outline-none focus:ring-2 focus:ring-zig-green/10 bg-white dark:bg-surface-800 dark:text-white transition-colors" placeholder="Chercher citoyen ou ID..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
                    </div>
                    <div className="grid grid-cols-2 gap-2 w-full md:w-auto">
                        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as any)} className="w-full md:w-40 border border-gray-100 dark:border-surface-800 rounded-xl px-4 py-3 text-xs md:text-sm bg-white dark:bg-surface-800 outline-none font-bold text-gray-600 dark:text-gray-300 transition-colors">
                            <option value="pending">En attente</option>
                            <option value="approved">Validés</option>
                            <option value="rejected">Rejetés</option>
                            <option value="all">Tout l'historique</option>
                        </select>
                        <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value as any)} className="w-full md:w-40 border border-gray-100 dark:border-surface-800 rounded-xl px-4 py-3 text-xs md:text-sm bg-white dark:bg-surface-800 outline-none font-bold text-gray-600 dark:text-gray-300 transition-colors">
                            <option value="all">Tous types</option>
                            <option value="naissance">Naissance</option>
                            <option value="mariage">Mariage</option>
                            <option value="deces">Décès</option>
                            <option value="residence">Résidence</option>
                            <option value="construction">Urbanisme</option>
                        </select>
                    </div>
                </div>

                <div className="bg-white dark:bg-surface-900 shadow-xl rounded-2xl overflow-hidden border border-gray-100 dark:border-surface-800 transition-colors">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-100 dark:divide-surface-800">
                            <thead className="bg-gray-50 dark:bg-surface-800 text-[10px] uppercase font-black text-gray-400 dark:text-gray-500 tracking-widest transition-colors">
                                <tr>
                                    <th className="px-6 py-5 text-left">Dépôt</th>
                                    <th className="px-6 py-5 text-left">Citoyen</th>
                                    <th className="px-6 py-5 text-left">Demande</th>
                                    <th className="px-6 py-5 text-left">État</th>
                                    <th className="px-6 py-5 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white dark:bg-surface-900 divide-y divide-gray-50 dark:divide-surface-800 transition-colors">
                                {filteredRequests.length === 0 ? (
                                    <tr>
                                        <td colSpan={5} className="px-6 py-12 text-center text-gray-400 dark:text-gray-600">
                                            <i className="fas fa-inbox text-4xl mb-3 opacity-20 dark:opacity-10"></i>
                                            <p className="text-sm font-bold uppercase tracking-widest">Aucun dossier trouvé</p>
                                        </td>
                                    </tr>
                                ) : (
                                    filteredRequests.map(req => {
                                        const { date, time } = formatDateTime(req.createdAt);
                                        const processing = req.processedAt ? formatDateTime(req.processedAt) : null;
                                        return (
                                            <tr key={req.id} className={`transition-all ${!req.isRead && req.status === 'pending' ? 'bg-blue-50/30 dark:bg-blue-900/10 font-bold' : 'hover:bg-gray-50 dark:hover:bg-surface-800'}`}>
                                                <td className="px-6 py-5 whitespace-nowrap">
                                                    <div className="flex items-center gap-3">
                                                        <button onClick={() => handleToggleRead(req.id, req.isRead)} className={`p-2 rounded-lg transition-all ${req.isRead ? 'text-gray-300 dark:text-gray-600' : 'text-blue-500 hover:scale-110 shadow-sm bg-white dark:bg-surface-700'}`}>
                                                            <i className={`fas ${req.isRead ? 'fa-eye' : 'fa-eye-slash animate-pulse'}`}></i>
                                                        </button>
                                                        <div>
                                                            <div className="text-xs text-gray-900 dark:text-white font-bold">{date}</div>
                                                            <div className="inline-flex items-center gap-1 text-[10px] font-black bg-gray-100 dark:bg-surface-800 px-1.5 py-0.5 rounded text-gray-500 dark:text-gray-400 uppercase">
                                                                <i className="far fa-clock"></i> {time}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-5 whitespace-nowrap">
                                                    <div className="font-bold text-sm text-gray-900 dark:text-white">{req.userName}</div>
                                                    <div className="text-[10px] font-mono text-gray-400 dark:text-gray-500 tracking-tighter">{req.userId}</div>
                                                </td>
                                                <td className="px-6 py-5 whitespace-nowrap">
                                                    <span className="text-[11px] font-black text-gray-700 dark:text-gray-300 uppercase tracking-wide transition-colors">{req.type.replace('_', ' ')}</span>
                                                    <div className="text-[10px] text-gray-400 dark:text-gray-500 truncate w-32 font-medium transition-colors">{Object.values(req.data)[0]}</div>
                                                </td>
                                                <td className="px-6 py-5 whitespace-nowrap">
                                                    <div className="flex flex-col gap-1 items-start">
                                                        <span className={`px-2.5 py-1 rounded-md text-[9px] font-black uppercase tracking-widest ${req.status === 'approved' ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' : (req.status === 'rejected' ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400' : 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400')}`}>
                                                            {req.status === 'pending' ? 'EN ATTENTE' : (req.status === 'approved' ? 'VALIDÉ' : 'REJETÉ')}
                                                        </span>
                                                        {processing && (
                                                            <div className="flex flex-col">
                                                                <span className="text-[8px] text-gray-400 dark:text-gray-500 font-bold uppercase italic">Fini le {processing.date}</span>
                                                                <span className="text-[8px] text-gray-400 dark:text-gray-500 font-bold uppercase italic">à {processing.time}</span>
                                                            </div>
                                                        )}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-5 text-right whitespace-nowrap">
                                                    {req.status === 'pending' ? (
                                                        <div className="flex justify-end gap-2">
                                                            <button onClick={() => setModalState({ isOpen: true, requestId: req.id, actionType: 'approved' })} className="h-9 w-9 flex items-center justify-center bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400 hover:bg-green-600 hover:text-white rounded-xl transition-all shadow-sm" title="Valider le dossier"><i className="fas fa-check"></i></button>
                                                            <button onClick={() => setModalState({ isOpen: true, requestId: req.id, actionType: 'rejected' })} className="h-9 w-9 flex items-center justify-center bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 hover:bg-red-600 hover:text-white rounded-xl transition-all shadow-sm" title="Rejeter le dossier"><i className="fas fa-times"></i></button>
                                                        </div>
                                                    ) : (
                                                        <div className="text-[10px] text-gray-400 dark:text-gray-500 italic">Traitement clos</div>
                                                    )}
                                                </td>
                                            </tr>
                                        );
                                    })
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        )}

        {activeTab === 'documents' && (
            <div className="animate-fade-in space-y-6">
                <div className="flex justify-between items-center bg-white dark:bg-surface-900 p-6 rounded-2xl border border-gray-100 dark:border-surface-800 shadow-sm transition-colors">
                    <div>
                        <h2 className="font-black text-gray-800 dark:text-white uppercase tracking-wide">Documents Publics</h2>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Gérez les fichiers téléchargeables par les citoyens.</p>
                    </div>
                    <button onClick={() => { setEditingDoc(null); setDocForm({ title: '', type: 'PDF', size: '0 MB', fileData: '' }); setShowDocModal(true); }} className="px-5 py-3 bg-zig-green text-white rounded-xl text-xs font-black uppercase tracking-widest shadow-xl hover:bg-green-800 transition-all transform hover:-translate-y-1">
                        <i className="fas fa-plus mr-2"></i> Publier Document
                    </button>
                </div>
                <div className="bg-white dark:bg-surface-900 shadow-xl rounded-2xl border border-gray-100 dark:border-surface-800 overflow-hidden transition-colors">
                    <table className="min-w-full divide-y divide-gray-100 dark:divide-surface-800">
                        <thead className="bg-gray-50 dark:bg-surface-800 text-[10px] uppercase font-black text-gray-400 dark:text-gray-500 tracking-widest transition-colors">
                            <tr><th className="px-6 py-5 text-left">Nom du Fichier</th><th className="px-6 py-5 text-left">Date Mise en Ligne</th><th className="px-6 py-5 text-right">Actions</th></tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50 dark:divide-surface-800 transition-colors">
                            {documents.map(doc => (
                                <tr key={doc.id} className="hover:bg-gray-50 dark:hover:bg-surface-800 transition-colors">
                                    <td className="px-6 py-5">
                                        <div className="font-bold text-sm text-gray-800 dark:text-white flex items-center gap-3">
                                            <i className={`fas ${doc.type === 'PDF' ? 'fa-file-pdf text-red-500' : 'fa-file-word text-blue-500'} text-lg`}></i>
                                            {doc.title}
                                        </div>
                                    </td>
                                    <td className="px-6 py-5 text-xs font-bold text-gray-400 dark:text-gray-500">{doc.date} <span className="ml-2 font-mono opacity-50">{doc.size}</span></td>
                                    <td className="px-6 py-5 text-right">
                                        <div className="flex justify-end gap-3">
                                            <button onClick={() => { setEditingDoc(doc); setDocForm({ title: doc.title, type: doc.type, size: doc.size, fileData: doc.fileData || '' }); setShowDocModal(true); }} className="h-8 w-8 flex items-center justify-center bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-lg hover:bg-blue-600 hover:text-white transition-all"><i className="fas fa-edit text-xs"></i></button>
                                            <button onClick={() => handleDeleteDoc(doc.id)} className="h-8 w-8 flex items-center justify-center bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg hover:bg-red-600 hover:text-white transition-all"><i className="fas fa-trash-alt text-xs"></i></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        )}

        {activeTab === 'images' && (
            <div className="animate-fade-in space-y-6">
                <div className="bg-white dark:bg-surface-900 p-6 rounded-2xl border border-gray-100 dark:border-surface-800 shadow-sm flex flex-col md:flex-row justify-between items-center gap-4 transition-colors">
                    <div>
                        <h2 className="font-black text-gray-800 dark:text-white uppercase tracking-wide">Médiathèque Intégrale</h2>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Visualisez et modifiez absolument tous les visuels du site.</p>
                    </div>
                    <div className="flex gap-4">
                        <div className="flex gap-2 p-1 bg-gray-50 dark:bg-surface-800 rounded-xl border border-gray-100 dark:border-surface-700 transition-colors">
                            {(['all', 'hero', 'video', 'profile', 'news', 'content'] as const).map(cat => (
                                <button 
                                    key={cat} 
                                    onClick={() => setImageCategoryFilter(cat)}
                                    className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${imageCategoryFilter === cat ? 'bg-white dark:bg-surface-700 text-zig-green dark:text-white shadow-sm ring-1 ring-gray-100 dark:ring-surface-600' : 'text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300'}`}
                                >
                                    {cat === 'all' ? 'TOUT' : cat.toUpperCase()}
                                </button>
                            ))}
                        </div>
                        <button 
                            onClick={() => { setEditingImage(null); setImageForm({ key: '', label: '', url: '', category: 'content', type: 'image', videoUrl: '' }); setShowImageModal(true); }}
                            className="px-5 py-3 bg-zig-gold text-gray-900 rounded-xl text-xs font-black uppercase tracking-widest shadow-xl hover:bg-yellow-500 transition-all"
                        >
                            <i className="fas fa-plus mr-2"></i> Nouveau Média
                        </button>
                    </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-12">
                    {filteredImages.map(img => (
                        <div key={img.id} className="bg-white dark:bg-surface-900 rounded-2xl shadow-lg overflow-hidden border border-gray-100 dark:border-surface-800 group flex flex-col animate-fade-in transition-all hover:shadow-xl">
                            <div className="h-48 overflow-hidden relative bg-gray-200 dark:bg-surface-800">
                                <SafeImage 
                                    src={img.url} 
                                    alt={img.label} 
                                    containerClassName="w-full h-full"
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                                />
                                <div className="absolute top-3 right-3 px-2 py-1 bg-black/70 text-white text-[8px] rounded-md font-black uppercase tracking-widest border border-white/20">
                                    {img.category} {img.type === 'video' ? '• VIDEO' : ''}
                                </div>
                            </div>
                            <div className="p-5 flex-grow flex flex-col justify-between gap-4 border-t border-gray-50 dark:border-surface-800 transition-colors">
                                <h3 className="font-black text-xs text-gray-800 dark:text-white leading-snug h-8 overflow-hidden line-clamp-2">{img.label}</h3>
                                <div className="flex gap-2">
                                    <button 
                                      /* Corrected type mapping from SiteImage to imageForm state to avoid missing optional fields and extra fields like 'id' */
                                      onClick={() => { 
                                          setEditingImage(img); 
                                          setImageForm({ 
                                            key: img.key,
                                            label: img.label,
                                            url: img.url,
                                            category: img.category,
                                            type: img.type || 'image',
                                            videoUrl: img.videoUrl || ''
                                          }); 
                                          setShowImageModal(true); 
                                      }} 
                                      className="flex-1 py-3 bg-gray-50 dark:bg-surface-800 hover:bg-zig-green hover:text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border border-gray-100 dark:border-surface-700 shadow-sm"
                                    >
                                        <i className="fas fa-sync-alt mr-2"></i> Modifier
                                    </button>
                                    <button 
                                      onClick={() => handleDeleteImage(img.id)}
                                      className="h-10 w-10 flex items-center justify-center bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 hover:bg-red-600 hover:text-white rounded-xl transition-all border border-red-100 dark:border-red-900/40"
                                    >
                                        <i className="fas fa-trash-alt"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        )}

        {/* MODAL IMAGE / MEDIA */}
        {showImageModal && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in transition-all">
                <div className="bg-white dark:bg-surface-900 rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden border-b-8 border-zig-green transition-colors">
                    <div className="px-8 py-6 bg-zig-green text-white flex justify-between items-center">
                        <div className="flex items-center gap-3">
                            <i className="fas fa-photo-video text-xl text-zig-gold"></i>
                            <h3 className="font-black uppercase tracking-widest text-sm">{editingImage ? 'Modification' : 'Ajout'} de Média</h3>
                        </div>
                        <button onClick={() => setShowImageModal(false)} className="h-8 w-8 flex items-center justify-center rounded-full hover:bg-white/20 transition-all"><i className="fas fa-times"></i></button>
                    </div>
                    <form onSubmit={handleSaveSiteImage} className="p-8 space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-[9px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-1">Clé Unique (ID)</label>
                                <input disabled={!!editingImage} type="text" value={imageForm.key} onChange={e => setImageForm({...imageForm, key: e.target.value})} className="w-full border border-gray-100 dark:border-surface-800 p-3 rounded-xl text-xs outline-none focus:ring-2 focus:ring-zig-green/10 transition-all font-mono disabled:bg-gray-100 dark:disabled:bg-surface-800 dark:bg-surface-800 dark:text-white" placeholder="ex: news_10" required />
                            </div>
                            <div>
                                <label className="block text-[9px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-1">Catégorie</label>
                                <select value={imageForm.category} onChange={e => setImageForm({...imageForm, category: e.target.value as any})} className="w-full border border-gray-100 dark:border-surface-800 p-3 rounded-xl text-xs outline-none focus:ring-2 focus:ring-zig-green/10 font-bold bg-white dark:bg-surface-800 dark:text-white transition-colors">
                                    <option value="hero">Hero / Entête</option>
                                    <option value="content">Contenu Site</option>
                                    <option value="profile">Portrait Équipe</option>
                                    <option value="news">Actualités</option>
                                    <option value="video">Vidéos Galerie</option>
                                </select>
                            </div>
                        </div>
                        <div>
                            <label className="block text-[9px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-1">Libellé descriptif</label>
                            <input type="text" value={imageForm.label} onChange={e => setImageForm({...imageForm, label: e.target.value})} className="w-full border border-gray-100 dark:border-surface-800 p-3 rounded-xl text-xs outline-none focus:ring-2 focus:ring-zig-green/10 font-bold bg-white dark:bg-surface-800 dark:text-white transition-colors" placeholder="Nom pour la gestion..." required />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-[9px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-1">Type de Média</label>
                                <select value={imageForm.type} onChange={e => setImageForm({...imageForm, type: e.target.value as any})} className="w-full border border-gray-100 dark:border-surface-800 p-3 rounded-xl text-xs outline-none focus:ring-2 focus:ring-zig-green/10 font-bold bg-white dark:bg-surface-800 dark:text-white transition-colors">
                                    <option value="image">Image Statique</option>
                                    <option value="video">Vidéo Embed</option>
                                </select>
                            </div>
                            <div className="relative overflow-hidden cursor-pointer bg-zig-gold/5 dark:bg-zig-gold/10 border-2 border-dashed border-zig-gold/30 rounded-xl p-3 flex flex-col items-center justify-center group transition-colors">
                                <i className="fas fa-upload text-zig-gold text-sm"></i>
                                <span className="text-[8px] font-black uppercase text-zig-gold mt-1">Télécharger</span>
                                <input type="file" accept="image/*" onChange={e => handleFileChange(e, 'img')} className="absolute inset-0 opacity-0 cursor-pointer" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-[9px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-1">URL de l'image (Preview)</label>
                            <input type="text" value={imageForm.url} onChange={e => setImageForm({ ...imageForm, url: e.target.value })} className="w-full border border-gray-100 dark:border-surface-800 p-3 rounded-xl text-[10px] outline-none font-mono bg-white dark:bg-surface-800 dark:text-white transition-colors" placeholder="Lien direct..." required />
                        </div>
                        {imageForm.type === 'video' && (
                            <div className="animate-fade-in-up">
                                <label className="block text-[9px] font-black text-zig-green dark:text-zig-gold uppercase tracking-widest mb-1">Lien Vidéo (YouTube / MP4)</label>
                                <input type="text" value={imageForm.videoUrl} onChange={e => setImageForm({ ...imageForm, videoUrl: e.target.value })} className="w-full border-2 border-zig-green/20 dark:border-zig-gold/20 bg-zig-green/5 dark:bg-zig-gold/10 p-3 rounded-xl text-[10px] outline-none font-mono dark:text-white transition-colors" placeholder="https://youtu.be/..." />
                            </div>
                        )}
                        <div className="flex gap-4 pt-4">
                            <button type="button" onClick={() => setShowImageModal(false)} className="flex-1 py-4 bg-gray-100 dark:bg-surface-800 rounded-2xl font-black text-[10px] uppercase tracking-widest text-gray-500 dark:text-gray-400 transition-colors">Annuler</button>
                            <button type="submit" className="flex-1 py-4 bg-zig-green text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl hover:bg-green-800 transition-all">Enregistrer</button>
                        </div>
                    </form>
                </div>
            </div>
        )}

        {/* Action Modal (Approve/Reject) */}
        {modalState.isOpen && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in transition-all">
                <div className="bg-white dark:bg-surface-950 rounded-3xl shadow-2xl max-w-md w-full overflow-hidden border-b-8 border-white/20 dark:border-surface-800 transition-colors">
                    <div className={`px-8 py-6 ${modalState.actionType === 'approved' ? 'bg-green-600' : 'bg-red-600'} text-white flex justify-between items-center shadow-lg`}>
                        <h3 className="font-black uppercase tracking-widest text-sm">{modalState.actionType === 'approved' ? 'Validation Dossier' : 'Refus Dossier'}</h3>
                        <button onClick={() => setModalState({ ...modalState, isOpen: false })} className="h-8 w-8 flex items-center justify-center rounded-full hover:bg-white/20 transition-all"><i className="fas fa-times"></i></button>
                    </div>
                    <form onSubmit={async (e) => {
                        e.preventDefault();
                        setIsProcessing(true);
                        await updateRequestStatus(modalState.requestId!, modalState.actionType!, comment);
                        setIsProcessing(false);
                        setModalState({ ...modalState, isOpen: false });
                    }} className="p-8 space-y-6">
                        <div className="space-y-4">
                            <label className="block text-[9px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest">Note d'instruction destinée au citoyen</label>
                            <textarea required={modalState.actionType === 'rejected'} value={comment} onChange={(e) => setComment(e.target.value)} className="w-full border border-gray-100 dark:border-surface-800 bg-white dark:bg-surface-900 text-gray-900 dark:text-white p-5 rounded-2xl text-sm outline-none focus:ring-2 focus:ring-zig-green/10 min-h-[140px] font-medium leading-relaxed transition-colors" placeholder="Saisissez ici les détails pour le demandeur (lieu de retrait, pièces manquantes, etc.)"></textarea>
                        </div>
                        <div className="flex gap-4">
                            <button type="button" onClick={() => setModalState({ ...modalState, isOpen: false })} className="flex-1 py-4 bg-gray-100 dark:bg-surface-800 text-gray-400 dark:text-gray-500 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-colors">Fermer</button>
                            <button type="submit" disabled={isProcessing} className={`flex-1 py-4 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl transition-all transform hover:-translate-y-1 active:scale-95 ${modalState.actionType === 'approved' ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700'}`}>
                                {isProcessing ? <i className="fas fa-spinner fa-spin"></i> : 'Appliquer Décision'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        )}

        {/* SETTINGS (EMAIL/PASS/OTP) */}
        {showSettings && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in transition-all">
                <div className="bg-white dark:bg-surface-900 rounded-3xl shadow-2xl max-w-md w-full overflow-hidden border-b-8 border-zig-gold transition-colors">
                    <div className="px-8 py-6 bg-zig-green text-white dark:bg-zig-gold dark:text-surface-950 flex justify-between items-center rounded-t-3xl shadow-lg transition-colors">
                        <div className="flex items-center gap-3">
                            <i className="fas fa-user-shield text-xl text-zig-gold dark:text-surface-900"></i>
                            <h3 className="font-black uppercase tracking-widest text-sm">Sécurité de l'Agent</h3>
                        </div>
                        <button onClick={() => setShowSettings(false)} className="h-8 w-8 flex items-center justify-center rounded-full hover:bg-white/20 dark:hover:bg-black/10 transition-all"><i className="fas fa-times"></i></button>
                    </div>
                    <form onSubmit={handleSaveSettings} className="p-8 space-y-5">
                        <div className="space-y-4">
                            <div>
                                <label className="block text-[9px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-2">Nom de l'Agent</label>
                                <input type="text" value={settingsForm.NAME} onChange={e => setSettingsForm({...settingsForm, NAME: e.target.value})} className="w-full border border-gray-100 dark:border-surface-800 bg-white dark:bg-surface-800 text-gray-900 dark:text-white p-3.5 rounded-xl text-sm focus:ring-2 focus:ring-zig-green/10 outline-none font-bold transition-colors" required />
                            </div>
                            <div>
                                <label className="block text-[9px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-2">Email Professionnel</label>
                                <input type="email" value={settingsForm.EMAIL} onChange={e => setSettingsForm({...settingsForm, EMAIL: e.target.value})} className="w-full border border-gray-100 dark:border-surface-800 bg-white dark:bg-surface-800 text-gray-900 dark:text-white p-3.5 rounded-xl text-sm focus:ring-2 focus:ring-zig-green/10 outline-none font-bold transition-colors" required />
                            </div>
                            <div>
                                <label className="block text-[9px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-2">Nouveau Mot de Passe</label>
                                <input type="password" value={settingsForm.PASSWORD} onChange={e => setSettingsForm({...settingsForm, PASSWORD: e.target.value})} className="w-full border border-gray-100 dark:border-surface-800 bg-white dark:bg-surface-800 text-gray-900 dark:text-white p-3.5 rounded-xl text-sm focus:ring-2 focus:ring-zig-green/10 outline-none font-bold transition-colors" required />
                            </div>
                            <div>
                                <label className="block text-[9px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-2">Code OTP (Sécurité)</label>
                                <input type="text" maxLength={6} value={settingsForm.OTP_CODE} onChange={e => setSettingsForm({...settingsForm, OTP_CODE: e.target.value})} className="w-full border border-gray-200 dark:border-surface-700 bg-gray-50 dark:bg-surface-800 text-gray-900 dark:text-white p-4 rounded-xl text-center font-black tracking-[0.5em] text-xl focus:ring-4 focus:ring-zig-gold/20 outline-none transition-colors" required />
                            </div>
                        </div>
                        <div className="flex gap-4 pt-4">
                            <button type="button" onClick={() => setShowSettings(false)} className="flex-1 py-4 bg-gray-100 dark:bg-surface-800 text-gray-400 dark:text-gray-500 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-colors">Fermer</button>
                            <button type="submit" className="flex-1 py-4 bg-zig-green dark:bg-zig-gold text-white dark:text-surface-950 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl hover:bg-green-800 dark:hover:bg-yellow-500 transition-all font-black transform hover:-translate-y-1">Mettre à Jour</button>
                        </div>
                    </form>
                </div>
            </div>
        )}
      </div>
    </div>
  );
};

export default DashboardAgent;