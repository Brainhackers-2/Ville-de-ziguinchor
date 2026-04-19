
import React, { useState, useMemo } from 'react';
import { jsPDF } from "jspdf";
import { DocumentItem } from '../types';
import { useDocuments } from '../context/DocumentContext';
import { useSiteImages } from '../context/ImageContext';
import ImageMarquee from '../components/ImageMarquee';
import HeroSlideshow from '../components/HeroSlideshow';

const Documents: React.FC = () => {
  const { documents } = useDocuments();
  const { getImage } = useSiteImages();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState<'Tous' | 'PDF' | 'DOCX'>('Tous');
  
  const filteredDocs = useMemo(() => {
    return documents.filter(doc => {
      const matchesSearch = doc.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = activeFilter === 'Tous' || doc.type === activeFilter;
      return matchesSearch && matchesType;
    });
  }, [documents, searchTerm, activeFilter]);

  const handleDownload = (e: React.MouseEvent, doc: DocumentItem) => {
    e.preventDefault();
    if (doc.fileData) {
        const link = document.createElement('a');
        link.href = doc.fileData;
        link.download = doc.title + (doc.type === 'PDF' ? '.pdf' : `.${doc.type.toLowerCase()}`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        return;
    }

    // PDF Fallback
    const pdf = new jsPDF();
    pdf.setFillColor(0, 106, 78);
    pdf.rect(0, 0, 210, 30, 'F');
    pdf.setTextColor(255, 255, 255);
    pdf.setFontSize(18);
    pdf.text("COMMUNE DE ZIGUINCHOR", 105, 18, { align: "center" });
    pdf.setTextColor(0, 0, 0);
    pdf.text(`Document : ${doc.title}`, 20, 60);
    pdf.save(`${doc.title.replace(/ /g, "_")}.pdf`);
  };

  return (
    <div className="bg-gray-50 dark:bg-surface-950 min-h-screen pb-24 transition-colors duration-300">
        {/* Hero Section Immersive - Optimisée pour la clarté */}
        <section className="relative min-h-[50vh] md:min-h-[70vh] flex items-center justify-center overflow-hidden bg-zig-green py-20">
            <HeroSlideshow overlayClassName="bg-black/40" />

            <div className="relative z-10 max-w-5xl px-4 text-center animate-fade-in-up">
                <span className="px-6 py-2 bg-zig-gold text-zig-green rounded-full text-[9px] md:text-[10px] font-black uppercase tracking-[0.3em] md:tracking-[0.5em] shadow-2xl mb-6 md:mb-8 inline-block">
                    Centre de Ressources • Ziguinchor
                </span>
                
                <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black text-white font-heading uppercase tracking-tighter italic leading-none mb-6 drop-shadow-[0_15px_30px_rgba(0,0,0,0.6)] transition-colors">
                    Archives <span className="text-zig-gold">Municipales</span>
                </h1>
                
                <div className="h-1.5 w-24 md:w-32 bg-zig-gold mx-auto mb-6 md:mb-8 rounded-full shadow-lg"></div>
                
                <p className="text-lg md:text-2xl text-white font-bold leading-relaxed italic max-w-3xl mx-auto drop-shadow-md mb-8 transition-opacity">
                    "La transparence au service du citoyen. Accédez à tous les rapports officiels et formulaires de la commune."
                </p>
            </div>

            {/* Décoration liaison */}
            <div className="absolute bottom-0 left-0 w-full translate-y-1">
                <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
                    <path d="M0 120H1440V40C1440 40 1080 120 720 120C360 120 0 40 0 40V120Z" className="fill-[#f9fafb] dark:fill-surface-950 transition-colors"/>
                </svg>
            </div>
        </section>

        {/* Scrolling Marquee */}
        <ImageMarquee />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 mt-12 relative z-30 transition-all">
            {/* Search & Filter */}
            <div className="flex flex-col md:flex-row gap-4 md:gap-6 bg-white dark:bg-surface-900 p-4 md:p-6 rounded-[2rem] md:rounded-[3rem] shadow-2xl border border-gray-100 dark:border-surface-800 mb-8 md:mb-12 transform hover:-translate-y-1 transition-all">
                <div className="flex-1 relative group">
                    <i className="fas fa-search absolute left-6 top-1/2 -translate-y-1/2 text-zig-green dark:text-zig-gold transition-colors"></i>
                    <input 
                        type="text" 
                        className="w-full pl-14 pr-6 py-4 md:py-5 bg-gray-50 dark:bg-surface-800 rounded-[1.5rem] md:rounded-[2rem] border-2 border-transparent text-[13px] md:text-sm font-black outline-none focus:bg-white dark:focus:bg-surface-800 transition-all placeholder:text-gray-400 dark:placeholder:text-gray-500 text-gray-900 dark:text-white"
                        placeholder="Rechercher par titre..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="flex gap-2 justify-center">
                    {(['Tous', 'PDF', 'DOCX'] as const).map(type => (
                        <button
                            key={type}
                            onClick={() => setActiveFilter(type)}
                            className={`flex-1 md:flex-none px-6 md:px-8 py-4 md:py-5 rounded-[1.5rem] md:rounded-[2rem] text-[9px] md:text-[10px] font-black uppercase tracking-widest transition-all ${activeFilter === type ? 'bg-zig-green dark:bg-zig-gold text-white dark:text-surface-950 shadow-xl scale-105' : 'bg-gray-50 dark:bg-surface-800 text-gray-400 dark:text-gray-500 hover:text-zig-green dark:hover:text-zig-gold hover:bg-white dark:hover:bg-surface-800 border border-transparent hover:border-zig-green/20'}`}
                        >
                            {type}
                        </button>
                    ))}
                </div>
            </div>

            {/* Grille de Documents */}
            <div className="bg-white dark:bg-surface-900 shadow-2xl rounded-[3.5rem] overflow-hidden border border-gray-100 dark:border-surface-800 mb-16 animate-fade-in transition-colors">
                {filteredDocs.length === 0 ? (
                    <div className="p-24 text-center text-gray-400 dark:text-gray-500 bg-gray-50/50 dark:bg-surface-800/50 transition-colors">
                        <div className="w-24 h-24 bg-white dark:bg-surface-900 rounded-[2rem] flex items-center justify-center mx-auto mb-8 shadow-inner border border-gray-100 dark:border-surface-800 transition-colors">
                            <i className="fas fa-file-invoice text-4xl opacity-10"></i>
                        </div>
                        <p className="font-black text-[12px] uppercase tracking-[0.4em]">Aucune archive disponible</p>
                        <button onClick={() => setSearchTerm('')} className="mt-6 text-zig-green dark:text-zig-gold font-black text-[10px] uppercase underline">Voir tous les documents</button>
                    </div>
                ) : (
                    <div className="divide-y divide-gray-50 dark:divide-surface-800">
                        {filteredDocs.map((doc, idx) => (
                            <div key={doc.id} className="group relative">
                                <a 
                                    href="#" 
                                    onClick={(e) => handleDownload(e, doc)} 
                                    className="block p-8 md:p-12 hover:bg-gray-50/50 dark:hover:bg-surface-800/50 transition-all duration-300 border-l-[15px] border-transparent hover:border-zig-green dark:hover:border-zig-gold"
                                >
                                    <div className="flex flex-col md:flex-row items-center gap-10">
                                        <div className={`w-20 h-20 shrink-0 rounded-[1.5rem] flex items-center justify-center text-3xl shadow-inner transition-all duration-700 group-hover:rotate-12 ${doc.type === 'PDF' ? 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400' : 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'}`}>
                                            <i className={`fas ${doc.type === 'PDF' ? 'fa-file-pdf' : 'fa-file-word'}`}></i>
                                        </div>
                                        
                                        <div className="flex-1 text-center md:text-left transition-colors">
                                            <h3 className="text-2xl font-black text-gray-900 dark:text-white uppercase tracking-tighter truncate group-hover:text-zig-green dark:group-hover:text-zig-gold transition-colors leading-tight italic">
                                                {doc.title}
                                            </h3>
                                            <div className="flex flex-wrap justify-center md:justify-start items-center gap-5 mt-3 transition-colors">
                                                <span className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest flex items-center gap-2">
                                                    <i className="far fa-calendar-alt text-zig-gold transition-colors"></i> Publié le {doc.date}
                                                </span>
                                                <span className="h-1.5 w-1.5 bg-gray-200 dark:bg-surface-800 rounded-full transition-colors"></span>
                                                <span className="text-[10px] font-black text-gray-300 dark:text-gray-600 uppercase tracking-widest">
                                                    {doc.type} • {doc.size}
                                                </span>
                                            </div>
                                        </div>
                                        
                                        <div className="shrink-0 transition-all">
                                            <div className="px-10 py-5 bg-gray-900 dark:bg-surface-800 text-white dark:text-gray-100 text-[10px] font-black uppercase tracking-[0.2em] rounded-[1.5rem] shadow-xl group-hover:bg-zig-green dark:group-hover:bg-zig-gold dark:group-hover:text-surface-950 transition-all transform group-hover:scale-105 flex items-center gap-4">
                                                <i className="fas fa-download text-zig-gold dark:text-surface-950 transition-colors"></i> Télécharger
                                            </div>
                                        </div>
                                    </div>
                                </a>
                                {idx < filteredDocs.length - 1 && <div className="absolute bottom-0 left-20 right-20 h-px bg-gray-100 dark:bg-surface-800 transition-colors"></div>}
                            </div>
                        ))}
                    </div>
                )}
            </div>
            
            {/* Info Box Protection */}
            <div className="bg-zig-green dark:bg-surface-900 rounded-[3rem] p-12 text-white shadow-2xl relative overflow-hidden border-b-[10px] border-zig-gold transition-all duration-300">
                <div className="absolute top-0 right-0 p-10 opacity-10">
                    <i className="fas fa-shield-halved text-9xl"></i>
                </div>
                <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
                    <div className="h-16 w-16 bg-zig-gold rounded-full flex items-center justify-center text-gray-900 text-2xl shadow-xl shrink-0 transition-colors"><i className="fas fa-lock"></i></div>
                    <div>
                        <h4 className="text-2xl font-black uppercase tracking-tighter italic mb-2 transition-colors">Documents Certifiés</h4>
                        <p className="text-gray-300 dark:text-gray-400 font-medium leading-relaxed italic transition-colors">
                            Tous les documents présents dans cette archive sont des originaux numérisés et certifiés par le Secrétariat Municipal. Leur authenticité peut être vérifiée en Mairie.
                        </p>
                    </div>
                </div>
            </div>

            <div className="mt-16 text-center">
                <p className="text-[10px] font-bold text-gray-300 dark:text-gray-600 uppercase tracking-[0.6em] transition-colors">Fin des archives • Mairie de Ziguinchor</p>
            </div>
        </div>
    </div>
  );
};

export default Documents;
