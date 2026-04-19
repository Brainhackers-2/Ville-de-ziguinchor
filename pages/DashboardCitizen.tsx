
import React, { useState, useRef, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useRequests } from '../context/RequestContext';
import { RequestType, Attachment, AdminRequest } from '../types';
import { jsPDF } from "jspdf";

const REQUEST_OPTIONS: {id: RequestType, label: string, icon: string, desc: string, color: string}[] = [
    { id: 'naissance', label: 'Extrait de Naissance', icon: 'fa-baby', desc: 'Copie littérale ou extrait', color: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400' },
    { id: 'mariage', label: 'Extrait de Mariage', icon: 'fa-heart', desc: 'Preuve d\'union civile', color: 'bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400' },
    { id: 'deces', label: 'Extrait de Décès', icon: 'fa-ribbon', desc: 'Acte de décès officiel', color: 'bg-gray-100 dark:bg-surface-800 text-gray-600 dark:text-gray-400' },
    { id: 'residence', label: 'Certificat de Résidence', icon: 'fa-home', desc: 'Preuve de résidence locale', color: 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400' },
    { id: 'construction', label: 'Permis de Construire', icon: 'fa-city', desc: 'Autorisation (Urbanisme)', color: 'bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400' },
    { id: 'certificat_urbanisme', label: 'Certificat d\'Urbanisme', icon: 'fa-map-marked-alt', desc: 'Règles applicables au terrain', color: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400' },
    { id: 'domaine_public', label: 'Occupation Domaine Public', icon: 'fa-road', desc: 'Travaux, Terrasse, Échafaudage', color: 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400' },
    { id: 'domicile', label: 'Certificat de Domicile', icon: 'fa-map-marker-alt', desc: 'Attestation pour démarches', color: 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400' },
];

const REQUEST_DETAILS: Record<RequestType, { cost: string; delay: string; requirements: string[] }> = {
    naissance: { 
        cost: "200 FCFA", 
        delay: "Immédiat", 
        requirements: ["Numéro de registre (Acte)", "Année de l'acte", "Prénoms & Nom de l'intéressé", "Timbre fiscal de 200 FCFA"] 
    },
    mariage: { 
        cost: "200 FCFA", 
        delay: "Immédiat", 
        requirements: ["Numéro du registre de mariage", "Année de célébration", "Nom des deux époux", "Timbre fiscal"] 
    },
    deces: { 
        cost: "200 FCFA", 
        delay: "Immédiat", 
        requirements: ["Numéro de registre de décès", "Année du décès", "Nom du défunt", "Certificat de genre de mort"] 
    },
    residence: { 
        cost: "500 FCFA", 
        delay: "24 Heures", 
        requirements: ["Numéro de CNI / Passeport", "Adresse de résidence exacte", "Justificatif de domicile (Eau/Elec)", "Timbre fiscal de 500 FCFA"] 
    },
    domicile: { 
        cost: "500 FCFA", 
        delay: "24 Heures", 
        requirements: ["Numéro de CNI", "Adresse du domicile actuel", "Quittance de loyer ou titre de propriété"] 
    },
    construction: { 
        cost: "Variable (selon surface)", 
        delay: "15 à 30 jours", 
        requirements: ["Numéro du Titre Foncier", "Plan de masse & situation", "Devis descriptif des travaux", "Surface totale en m²"] 
    },
    certificat_urbanisme: { 
        cost: "Gratuit", 
        delay: "15 jours", 
        requirements: ["Numéro de parcelle", "Localisation précise", "Plan de situation", "Usage prévu (Habitation/Commerce)"] 
    },
    domaine_public: { 
        cost: "Selon tarif municipal", 
        delay: "7 jours", 
        requirements: ["Nature de l'occupation", "Surface sollicitée (m²)", "Durée souhaitée (en jours)", "Plan de situation"] 
    }
};

const FORM_FIELDS: Record<RequestType, { label: string; name: string; type: string; placeholder?: string; required?: boolean }[]> = {
  naissance: [
    { label: "Numéro de registre de l'acte", name: "numero_registre", type: "text", placeholder: "Ex: 1245/2010", required: true },
    { label: "Année de l'acte", name: "annee_acte", type: "number", placeholder: "Ex: 2010", required: true },
    { label: "Prénom de l'intéressé", name: "prenom", type: "text", required: true },
    { label: "Nom de l'intéressé", name: "nom", type: "text", required: true },
  ],
  mariage: [
    { label: "Numéro du registre de mariage", name: "numero_mariage", type: "text", required: true },
    { label: "Année du mariage", name: "annee_mariage", type: "number", required: true },
    { label: "Nom complet de l'Époux", name: "nom_epoux", type: "text", required: true },
    { label: "Nom complet de l'Épouse", name: "nom_epouse", type: "text", required: true },
  ],
  deces: [
    { label: "Numéro de registre de décès", name: "numero_deces", type: "text", required: true },
    { label: "Date exacte du décès", name: "date_deces", type: "date", required: true },
    { label: "Nom complet du défunt", name: "nom_defunt", type: "text", required: true },
    { label: "Nom du déclarant", name: "nom_declarant", type: "text", required: true },
  ],
  residence: [
    { label: "Numéro de CNI / Passeport", name: "cni", type: "text", required: true },
    { label: "Adresse complète (Quartier/Rue)", name: "adresse", type: "text", required: true },
    { label: "Type de justificatif joint", name: "type_justificatif", type: "text", placeholder: "Ex: Facture SENELEC", required: true },
  ],
  domicile: [
    { label: "Numéro de CNI", name: "cni", type: "text", required: true },
    { label: "Adresse du domicile", name: "adresse", type: "text", required: true },
    { label: "Ancienneté à cette adresse", name: "anciennete", type: "text", placeholder: "Ex: 5 ans", required: true },
  ],
  construction: [
    { label: "Numéro du Titre Foncier ou Bail", name: "titre_foncier", type: "text", required: true },
    { label: "Localisation du terrain", name: "localisation", type: "text", required: true },
    { label: "Surface totale au sol (m²)", name: "surface", type: "number", required: true },
    { label: "Type de construction", name: "type_construction", type: "text", placeholder: "Ex: R+1 à usage d'habitation", required: true },
  ],
  certificat_urbanisme: [
    { label: "Numéro de parcelle (Lotissement)", name: "parcelle", type: "text", required: true },
    { label: "Nature du projet", name: "projet", type: "text", placeholder: "Ex: Construction Villa", required: true },
  ],
  domaine_public: [
    { label: "Nature de l'occupation", name: "nature", type: "text", placeholder: "Ex: Pose d'échafaudage", required: true },
    { label: "Surface à occuper (m²)", name: "surface", type: "number", required: true },
    { label: "Durée souhaitée (en jours)", name: "duree", type: "number", required: true },
  ]
};

const RequestStatusStepper: React.FC<{ status: 'pending' | 'approved' | 'rejected' }> = ({ status }) => {
    const steps = [
        { id: 1, label: 'Enregistré' },
        { id: 2, label: 'Analyse' },
        { id: 3, label: status === 'approved' ? 'Validé' : (status === 'rejected' ? 'Refusé' : 'Décision') }
    ];
    let currentStep = status === 'pending' ? 2 : 3;
    return (
        <div className="w-full py-4 transition-colors">
            <div className="flex items-center justify-between relative">
                <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-full h-1 bg-gray-200 dark:bg-surface-700 -z-10"></div>
                {steps.map((step) => {
                    const isCompleted = currentStep >= step.id;
                    const isLast = step.id === 3;
                    let color = isCompleted ? (isLast && status === 'rejected' ? 'bg-red-600' : 'bg-zig-green') : 'bg-gray-200 dark:bg-surface-700';
                    return (
                        <div key={step.id} className="flex flex-col items-center bg-white dark:bg-surface-900 px-2 transition-colors">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs text-white ${color} shadow-sm transition-colors`}>
                                {isCompleted ? <i className="fas fa-check"></i> : step.id}
                            </div>
                            <span className="text-[10px] font-bold mt-1 text-gray-500 dark:text-gray-500 uppercase">{step.label}</span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

const DashboardCitizen: React.FC = () => {
  const { user } = useAuth();
  const { getUserRequests, createRequest } = useRequests();
  const location = useLocation();
  
  const [showNewRequestModal, setShowNewRequestModal] = useState(false);
  const [modalStep, setModalStep] = useState<1 | 2>(1);
  const [requestType, setRequestType] = useState<RequestType>('naissance');
  
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [contactEmail, setContactEmail] = useState(user?.email || "");
  const [files, setFiles] = useState<Attachment[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [activeHistoryTab, setActiveHistoryTab] = useState<'current' | 'all'>('current');

  const myRequests = getUserRequests();
  const filteredRequests = activeHistoryTab === 'current' 
    ? myRequests.filter(r => r.status === 'pending')
    : myRequests;

  useEffect(() => {
    if (user && !contactEmail) setContactEmail(user.email);
  }, [user, contactEmail]);

  useEffect(() => {
    if (location.state?.openProcedure) {
      const title = location.state.openProcedure as string;
      const option = REQUEST_OPTIONS.find(o => 
        o.label.toLowerCase().includes(title.toLowerCase()) ||
        title.toLowerCase().includes(o.label.toLowerCase())
      );
      
      if (option) {
        setRequestType(option.id as RequestType);
        setModalStep(2);
        setShowNewRequestModal(true);
      }
    }
  }, [location.state]);

  const handleTypeSelection = (type: RequestType) => {
    setRequestType(type);
    setModalStep(2);
    setSubmitError(null);
  };

  const formatDateTime = (isoString: string) => {
    const d = new Date(isoString);
    return {
        date: d.toLocaleDateString('fr-FR'),
        time: d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
    };
  };

  const generatePDF = (req: AdminRequest) => {
    const doc = new jsPDF();
    const typeLabel = REQUEST_OPTIONS.find(o => o.id === req.type)?.label;
    
    doc.setFillColor(0, 106, 78);
    doc.rect(0, 0, 210, 40, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(20);
    doc.text("COMMUNE DE ZIGUINCHOR", 105, 15, { align: 'center' });
    doc.setFontSize(10);
    doc.text("Avenue du Capitaine Javelier - BP 123", 105, 25, { align: 'center' });
    doc.text("Portail Numérique - Document Officiel", 105, 32, { align: 'center' });

    doc.setTextColor(0, 0, 0);
    doc.setFontSize(16);
    doc.text(`${typeLabel?.toUpperCase()}`, 105, 60, { align: 'center' });
    doc.setLineWidth(0.5);
    doc.line(60, 62, 150, 62);

    doc.setFontSize(12);
    doc.text(`Destinataire : ${req.userName}`, 20, 80);
    doc.text(`ID Unique Citoyen : ${req.userId}`, 20, 90);
    doc.text(`Date de délivrance : ${new Date().toLocaleDateString('fr-FR')}`, 20, 100);
    
    doc.text("Détails du document :", 20, 120);
    let y = 130;
    Object.entries(req.data).forEach(([key, value]) => {
        doc.text(`• ${key} : ${value}`, 25, y);
        y += 10;
    });

    doc.setDrawColor(0, 106, 78);
    doc.setLineWidth(1);
    doc.circle(160, 200, 25, 'S');
    doc.setFontSize(8);
    doc.text("MAIRIE DE ZIGUINCHOR", 160, 195, { align: 'center' });
    doc.text("VALIDE", 160, 205, { align: 'center' });
    doc.text("NUMERIQUEMENT", 160, 210, { align: 'center' });

    doc.save(`${req.type}_${req.userId}.pdf`);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setIsSubmitting(true);
    try {
        const formatted: Record<string, string> = {};
        FORM_FIELDS[requestType].forEach(f => formatted[f.label] = formData[f.name] || '');
        await createRequest(requestType, formatted, files, contactEmail);
        setShowNewRequestModal(false);
        setFormData({});
        setFiles([]);
        setModalStep(1);
    } catch (error: any) {
        setSubmitError(error.message || "Une erreur inconnue est survenue.");
    } finally {
        setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-surface-950 py-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-6 animate-fade-in-up">
            <div className="w-full text-center md:text-left">
                <h1 className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white font-heading uppercase tracking-tighter italic">Mon Espace Citoyen</h1>
                <p className="text-gray-500 dark:text-gray-400 flex items-center justify-center md:justify-start gap-2 mt-1">
                    Services Connectés <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.5)]"></span>
                </p>
            </div>
            <div className="w-full md:w-auto">
                <button onClick={() => { setSubmitError(null); setModalStep(1); setShowNewRequestModal(true); }} className="w-full md:w-auto px-10 py-4 bg-zig-green text-white font-black rounded-full shadow-2xl hover:bg-green-800 transition-all transform hover:-translate-y-1 active:scale-95 text-xs uppercase tracking-widest border-b-4 border-green-950">
                    <i className="fas fa-plus mr-3 text-zig-gold"></i> Nouvelle Demande
                </button>
            </div>
        </div>

        {/* User Card */}
        <div className="bg-gradient-to-r from-zig-green to-green-800 rounded-xl shadow-xl p-6 mb-8 text-white relative border-2 border-zig-gold overflow-hidden">
            <div className="absolute right-0 top-0 opacity-10 pointer-events-none">
                <i className="fas fa-landmark text-[10rem] translate-x-10 translate-y-10"></i>
            </div>
            <div className="relative z-10 flex flex-col md:flex-row items-center gap-6">
                <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center text-zig-green text-3xl font-bold border-2 border-zig-gold uppercase shadow-inner">
                    {user?.name?.charAt(0)}
                </div>
                <div className="flex-1 text-center md:text-left">
                    <h2 className="text-2xl font-black uppercase tracking-tight">{user?.name}</h2>
                    <p className="opacity-80 font-medium">{user?.email}</p>
                    <div className="mt-3 flex flex-wrap gap-2 justify-center md:justify-start">
                        <div className="text-[10px] font-black bg-black/30 p-2 rounded uppercase tracking-widest border border-white/10">ID UNIK: {user?.id}</div>
                        <div className="text-[10px] font-black bg-white/10 p-2 rounded uppercase tracking-widest border border-white/10">Citoyen Actif</div>
                    </div>
                </div>
            </div>
        </div>

        {/* History Tabs */}
        <div className="flex border-b border-gray-200 dark:border-surface-800 mb-8 overflow-x-auto">
            <button 
                onClick={() => setActiveHistoryTab('current')}
                className={`px-6 py-3 font-bold text-sm uppercase tracking-widest transition-all ${activeHistoryTab === 'current' ? 'text-zig-green dark:text-zig-gold border-b-4 border-zig-green dark:border-zig-gold bg-green-50/50 dark:bg-green-900/10' : 'text-gray-400 dark:text-gray-600 hover:text-gray-600 dark:hover:text-gray-400'}`}
            >
                Dossiers en cours ({myRequests.filter(r => r.status === 'pending').length})
            </button>
            <button 
                onClick={() => setActiveHistoryTab('all')}
                className={`px-6 py-3 font-bold text-sm uppercase tracking-widest transition-all ${activeHistoryTab === 'all' ? 'text-zig-green dark:text-zig-gold border-b-4 border-zig-green dark:border-zig-gold bg-green-50/50 dark:bg-green-900/10' : 'text-gray-400 dark:text-gray-600 hover:text-gray-600 dark:hover:text-gray-400'}`}
            >
                Historique Complet ({myRequests.length})
            </button>
        </div>

        <div className="space-y-6">
            {filteredRequests.length === 0 ? (
                <div className="bg-white dark:bg-surface-900 p-20 text-center rounded-2xl shadow-sm border border-gray-100 dark:border-surface-800 text-gray-400 animate-fade-in transition-colors">
                    <div className="w-20 h-20 bg-gray-50 dark:bg-surface-800 rounded-full flex items-center justify-center mx-auto mb-6">
                        <i className="fas fa-folder-open text-3xl opacity-20"></i>
                    </div>
                    <p className="font-bold uppercase tracking-widest text-xs">Aucun dossier à afficher dans cette section</p>
                    {activeHistoryTab === 'current' && (
                        <button onClick={() => setShowNewRequestModal(true)} className="mt-4 text-zig-green dark:text-zig-gold text-sm font-bold hover:underline font-heading">Initier ma première démarche &rarr;</button>
                    )}
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {filteredRequests.map(req => {
                        const details = REQUEST_DETAILS[req.type];
                        const submission = formatDateTime(req.createdAt);
                        const processing = req.processedAt ? formatDateTime(req.processedAt) : null;
                        
                        return (
                            <div key={req.id} className="bg-white dark:bg-surface-900 shadow-lg rounded-2xl overflow-hidden border border-gray-100 dark:border-surface-800 hover:shadow-2xl transition-all flex flex-col group animate-fade-in-up">
                                <div className="p-6 border-b border-gray-50 dark:border-surface-800 bg-gray-50/50 dark:bg-surface-800/50 transition-colors">
                                    <div className="flex justify-between items-start mb-4">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 bg-white dark:bg-surface-800 rounded-xl shadow-sm flex items-center justify-center text-zig-green dark:text-zig-gold border border-gray-100 dark:border-surface-700">
                                                <i className={`fas ${REQUEST_OPTIONS.find(o => o.id === req.type)?.icon}`}></i>
                                            </div>
                                            <div>
                                                <div className="font-black text-gray-900 dark:text-white uppercase tracking-tight">{REQUEST_OPTIONS.find(o => o.id === req.type)?.label}</div>
                                                <div className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase flex items-center gap-1">
                                                    <i className="far fa-calendar-alt"></i> Envoyé le {submission.date} à {submission.time}
                                                </div>
                                            </div>
                                        </div>
                                        <span className={`px-3 py-1 rounded-md text-[9px] font-black uppercase tracking-widest ${req.status === 'approved' ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' : (req.status === 'rejected' ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400' : 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400')}`}>
                                            {req.status === 'pending' ? 'À L\'ÉTUDE' : (req.status === 'approved' ? 'VALIDÉ' : 'REJETÉ')}
                                        </span>
                                    </div>
                                    <RequestStatusStepper status={req.status} />
                                </div>

                                <div className="p-6 flex-grow">
                                    <div className="grid grid-cols-2 gap-4 mb-6">
                                        <div className="bg-gray-50/80 dark:bg-surface-800 p-3 rounded-xl border border-gray-100 dark:border-surface-700 transition-colors">
                                            <div className="text-[8px] text-gray-400 dark:text-gray-500 uppercase font-black tracking-widest mb-1">Frais Municipaux</div>
                                            <div className="text-sm font-black text-zig-green dark:text-zig-gold">{details?.cost}</div>
                                        </div>
                                        <div className="bg-gray-50/80 dark:bg-surface-800 p-3 rounded-xl border border-gray-100 dark:border-surface-700 transition-colors">
                                            <div className="text-[8px] text-gray-400 dark:text-gray-500 uppercase font-black tracking-widest mb-1">Délai Légal</div>
                                            <div className="text-sm font-black text-gray-700 dark:text-gray-300">{details?.delay}</div>
                                        </div>
                                    </div>
                                    
                                    {req.adminComment && (
                                        <div className="mb-4 p-4 bg-blue-50/50 dark:bg-blue-900/20 rounded-xl border border-blue-100 dark:border-blue-900/40 text-xs text-blue-800 dark:text-blue-200 relative overflow-hidden transition-colors">
                                            <div className="absolute top-0 right-0 p-2 opacity-10 dark:opacity-20"><i className="fas fa-quote-right text-2xl"></i></div>
                                            <span className="font-black block mb-2 uppercase tracking-tighter text-[10px] text-blue-400">Note de l'administration :</span>
                                            <p className="font-medium leading-relaxed italic">"{req.adminComment}"</p>
                                        </div>
                                    )}

                                    {processing && (
                                        <div className="mt-2 text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase italic flex items-center gap-2">
                                            <i className="fas fa-history text-zig-gold"></i>
                                            Dossier traité le {processing.date} à {processing.time}
                                        </div>
                                    )}
                                </div>

                                <div className="p-4 bg-gray-50/30 dark:bg-surface-900/30 border-t border-gray-50 dark:border-surface-800 flex flex-wrap gap-3 transition-colors">
                                    {req.status === 'approved' && (
                                        <button 
                                            onClick={() => generatePDF(req)}
                                            className="flex-1 py-3 bg-zig-green text-white rounded-xl font-black text-xs shadow-lg hover:bg-green-800 flex items-center justify-center gap-2 transition-all transform hover:-translate-y-1 active:scale-95"
                                        >
                                            <i className="fas fa-file-pdf"></i> TÉLÉCHARGER L'ACTE
                                        </button>
                                    )}
                                    {req.status === 'rejected' && (
                                        <button 
                                            onClick={() => { setRequestType(req.type); setModalStep(2); setShowNewRequestModal(true); }}
                                            className="flex-1 py-3 bg-zig-gold text-gray-900 rounded-xl font-black text-xs shadow-lg hover:bg-yellow-500 flex items-center justify-center gap-2 transition-all transform hover:-translate-y-1 active:scale-95"
                                        >
                                            <i className="fas fa-redo"></i> RÉESSAYER LA DEMANDE
                                        </button>
                                    )}
                                    {req.status === 'pending' && (
                                        <div className="w-full text-center py-2 text-[10px] font-black text-gray-400 dark:text-gray-600 uppercase tracking-[0.2em]">
                                            <i className="fas fa-spinner fa-spin mr-2"></i> Dossier en cours d'instruction
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
      </div>

      {/* MODAL NEW REQUEST */}
      {showNewRequestModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md overflow-y-auto animate-fade-in transition-all">
            <div className="bg-white dark:bg-surface-900 rounded-3xl shadow-2xl max-w-5xl w-full my-8 overflow-hidden animate-fade-in-up border-b-8 border-zig-green transition-colors">
                <div className="px-8 py-6 bg-zig-green text-white flex justify-between items-center rounded-t-xl shadow-lg">
                    <div className="flex items-center gap-3">
                        <i className="fas fa-file-signature text-xl text-zig-gold"></i>
                        <h3 className="font-black uppercase tracking-widest text-sm">{modalStep === 1 ? 'Choisir une démarche' : 'Formulaire Officiel'}</h3>
                    </div>
                    <button onClick={() => setShowNewRequestModal(false)} className="h-8 w-8 flex items-center justify-center rounded-full hover:bg-white/20 transition-all"><i className="fas fa-times"></i></button>
                </div>
                <div className="p-8">
                    {modalStep === 1 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {REQUEST_OPTIONS.map(opt => (
                                <button key={opt.id} onClick={() => handleTypeSelection(opt.id)} className="p-8 bg-white dark:bg-surface-800 border-2 border-gray-50 dark:border-surface-700 rounded-2xl hover:bg-green-50/50 dark:hover:bg-green-900/20 hover:border-zig-green/20 dark:hover:border-zig-gold/30 transition-all text-center group shadow-sm hover:shadow-xl">
                                    <div className={`w-14 h-14 rounded-2xl mx-auto flex items-center justify-center mb-4 ${opt.color} dark:opacity-90 group-hover:scale-110 group-hover:rotate-3 transition-transform shadow-sm`}><i className={`fas ${opt.icon} text-xl`}></i></div>
                                    <div className="font-black text-xs uppercase tracking-tight text-gray-800 dark:text-white leading-tight">{opt.label}</div>
                                </button>
                            ))}
                        </div>
                    ) : (
                        <div className="flex flex-col lg:flex-row gap-12">
                            <div className="lg:w-1/3 order-2 lg:order-1">
                                <div className="bg-gray-50 dark:bg-surface-800 p-8 rounded-3xl border border-gray-100 dark:border-surface-700 sticky top-4 shadow-inner">
                                    <h4 className="font-black text-gray-900 dark:text-white mb-6 border-b dark:border-surface-700 pb-4 flex items-center uppercase tracking-widest text-xs"><i className="fas fa-info-circle text-zig-green dark:text-zig-gold mr-2"></i> Rappel Légal</h4>
                                    <ul className="space-y-4 mb-8">
                                        {REQUEST_DETAILS[requestType].requirements.map((req, i) => (
                                            <li key={i} className="text-[11px] font-bold text-gray-600 dark:text-gray-400 flex items-start leading-relaxed"><i className="fas fa-check-circle text-zig-gold mt-1 mr-3 shrink-0"></i> {req}</li>
                                        ))}
                                    </ul>
                                    <div className="pt-6 border-t border-gray-200 dark:border-surface-700 flex flex-col gap-3">
                                        <div className="flex justify-between items-center">
                                            <span className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest">Coût Fixe :</span>
                                            <span className="text-sm font-black text-zig-green dark:text-zig-gold">{REQUEST_DETAILS[requestType].cost}</span>
                                        </div>
                                        <div className="flex justify-between items-center">
                                            <span className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest">Délai Max :</span>
                                            <span className="text-sm font-black text-gray-800 dark:text-white">{REQUEST_DETAILS[requestType].delay}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <form onSubmit={handleSubmit} className="lg:w-2/3 space-y-8 order-1 lg:order-2">
                                {submitError && (
                                    <div className="bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 p-4 rounded-r-xl transition-colors">
                                        <div className="flex">
                                            <i className="fas fa-exclamation-triangle text-red-500 mr-3 mt-1"></i>
                                            <div>
                                                <p className="text-xs font-black text-red-700 dark:text-red-400 uppercase mb-1">Erreur de transmission</p>
                                                <p className="text-xs text-red-600 dark:text-red-300 font-bold">{submitError}</p>
                                                <p className="text-[10px] text-red-400 mt-2 italic font-medium">Vérifiez que vous avez bien lancé le script SQL dans Supabase.</p>
                                            </div>
                                        </div>
                                    </div>
                                )}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-gray-50/50 dark:bg-surface-800/50 p-8 rounded-3xl border border-gray-100 dark:border-surface-700 transition-colors">
                                    {FORM_FIELDS[requestType].map(field => (
                                        <div key={field.name}>
                                            <label className="block text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-2">{field.label}</label>
                                            <input required={field.required} type={field.type} placeholder={field.placeholder} className="w-full border border-gray-100 dark:border-surface-700 rounded-xl p-4 text-sm font-bold text-gray-800 dark:text-white focus:ring-4 focus:ring-zig-green/5 outline-none bg-white dark:bg-surface-900 transition-all" onChange={e => setFormData({...formData, [field.name]: e.target.value})} />
                                        </div>
                                    ))}
                                </div>
                                <div className="pt-4 flex gap-4">
                                    <button type="button" onClick={() => { setSubmitError(null); setModalStep(1); }} className="flex-1 py-5 bg-gray-100 dark:bg-surface-800 rounded-2xl font-black text-[10px] uppercase tracking-widest text-gray-400 dark:text-gray-500 hover:bg-gray-200 dark:hover:bg-surface-700 transition-all">Retour aux types</button>
                                    <button type="submit" disabled={isSubmitting} className="flex-2 py-5 bg-zig-green text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl hover:bg-green-800 flex items-center justify-center gap-3 transition-all transform hover:-translate-y-1 active:scale-95 disabled:opacity-50">
                                        {isSubmitting ? (
                                            <>
                                                <i className="fas fa-circle-notch fa-spin"></i>
                                                Envoi en cours...
                                            </>
                                        ) : (
                                            <>
                                                <i className="fas fa-cloud-upload-alt"></i>
                                                Transmettre le dossier
                                            </>
                                        )}
                                    </button>
                                </div>
                            </form>
                        </div>
                    )}
                </div>
            </div>
        </div>
      )}
    </div>
  );
};

export default DashboardCitizen;
