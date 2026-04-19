
import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { PROCEDURES } from '../constants';
import { useAuth } from '../context/AuthContext';
import { useSiteImages } from '../context/ImageContext';
import ImageMarquee from '../components/ImageMarquee';
import HeroSlideshow from '../components/HeroSlideshow';

const Procedures: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();
  const { user } = useAuth();
  const { getImage } = useSiteImages();

  const toggleProcedure = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const handleInitiateRequest = (procTitle: string) => {
    if (!user) {
      navigate('/login');
      return;
    }
    
    if (user.role === 'agent') {
      navigate('/admin-dashboard');
      return;
    }

    // Redirige vers le dashboard citoyen en passant l'info de la procédure
    navigate('/dashboard', { state: { openProcedure: procTitle } });
  };

  const filteredProcedures = useMemo(() => {
    return PROCEDURES.filter(p => 
      p.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
      p.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  return (
    <div className="bg-white dark:bg-surface-950 min-h-screen pb-24 transition-colors duration-300">
      {/* Header Institutionnel - Optimisé pour la clarté d'image */}
      <section className="relative min-h-[60vh] md:min-h-[70vh] flex items-center justify-center overflow-hidden bg-zig-green py-20">
        <HeroSlideshow overlayClassName="bg-black/40" />

        {/* Contenu textuel centralisé */}
        <div className="relative z-10 max-w-5xl px-4 text-center animate-fade-in-up">
            <div className="flex justify-center mb-6 md:mb-8">
                <span className="px-6 py-2 md:px-8 md:py-2.5 bg-zig-gold text-zig-green rounded-full text-[9px] md:text-[10px] font-black uppercase tracking-[0.3em] md:tracking-[0.5em] shadow-2xl border-b-4 border-green-900/20">
                    Service Public Numérique
                </span>
            </div>
            
            <h1 className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-black text-white font-heading uppercase tracking-tighter italic leading-none mb-6 drop-shadow-[0_15px_30px_rgba(0,0,0,0.6)]">
                Guichet <span className="text-zig-gold">Unique</span>
            </h1>
            
            <div className="h-1.5 md:h-2 w-24 md:w-40 bg-zig-gold mx-auto mb-8 md:mb-10 rounded-full shadow-xl"></div>
            
            <p className="text-lg md:text-3xl text-white font-bold leading-tight italic max-w-3xl mx-auto drop-shadow-lg mb-10 md:mb-16 px-4">
                "La mairie simplifie votre quotidien : accédez à tous vos actes et documents administratifs en ligne."
            </p>

            {/* Barre de recherche */}
            <div className="max-w-4xl mx-auto relative px-0 transition-transform">
                <div className="relative flex items-center bg-white dark:bg-surface-900 rounded-[2rem] md:rounded-[2.5rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.4)] border-4 border-white dark:border-surface-800 overflow-hidden group transition-all focus-within:ring-8 focus-within:ring-zig-gold/20">
                    <div className="absolute left-6 md:left-8 h-10 w-10 md:h-12 md:w-12 flex items-center justify-center bg-gray-50 dark:bg-surface-800 rounded-xl md:rounded-2xl text-zig-green dark:text-zig-gold shadow-inner transition-colors">
                        <i className="fas fa-search text-lg md:text-xl"></i>
                    </div>
                    <input 
                        type="text" 
                        placeholder={window.innerWidth < 768 ? "Rechercher un acte..." : "Quel document recherchez-vous ? (ex: Mariage, Naissance...)"}
                        className="w-full pl-20 md:pl-24 pr-6 md:pr-8 py-6 md:py-10 bg-white dark:bg-surface-900 text-sm md:text-xl font-black text-gray-900 dark:text-white outline-none placeholder:text-gray-400 dark:placeholder:text-gray-500 placeholder:font-bold placeholder:italic transition-colors"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <div className="absolute right-8 hidden md:block">
                        <button className="bg-zig-green text-white px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-green-800 transition-all shadow-lg active:scale-95">
                            Rechercher
                        </button>
                    </div>
                </div>
            </div>
        </div>

        {/* Décoration de bas de Hero */}
        <div className="absolute bottom-0 left-0 w-full translate-y-1">
            <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
                <path d="M0 120H1440V40C1440 40 1080 120 720 120C360 120 0 40 0 40V120Z" className="fill-white dark:fill-surface-950 transition-colors" />
            </svg>
        </div>
      </section>

      {/* Scrolling Marquee */}
      <ImageMarquee />

      {/* Liste des démarches */}
      <div className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            {/* Sidebar Aide */}
            <div className="lg:col-span-1">
                <div className="space-y-8 sticky top-28">
                    <div className="bg-zig-green rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden group border-b-[10px] border-zig-gold">
                        <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform duration-700">
                            <i className="fas fa-headset text-9xl"></i>
                        </div>
                        <h3 className="text-2xl font-black mb-4 uppercase tracking-tighter italic">Besoin <span className="text-zig-gold">d'aide ?</span></h3>
                        <p className="text-sm opacity-80 mb-10 leading-relaxed font-medium">Nos agents municipaux sont à votre disposition pour vous guider dans vos démarches complexes.</p>
                        <a href="tel:+221339912090" className="flex items-center gap-5 bg-white text-zig-green p-5 rounded-[2rem] hover:bg-zig-gold hover:text-gray-900 transition-all shadow-xl group/btn">
                            <div className="w-12 h-12 bg-zig-green/10 rounded-full flex items-center justify-center text-zig-green group-hover/btn:bg-white transition-colors">
                                <i className="fas fa-phone-alt"></i>
                            </div>
                            <span className="font-black text-sm tracking-[0.2em]">+221 33 991 20 90</span>
                        </a>
                    </div>

                    <div className="bg-gray-50 dark:bg-surface-900 rounded-[3rem] p-10 border border-gray-100 dark:border-surface-800 shadow-inner">
                        <h4 className="font-black text-gray-900 dark:text-white mb-8 uppercase tracking-[0.3em] text-[10px] border-b border-gray-200 dark:border-surface-800 pb-5 flex items-center gap-3">
                           <i className="fas fa-info-circle text-zig-gold"></i> À Savoir
                        </h4>
                        <ul className="space-y-6">
                            <li className="flex items-start gap-4">
                                <div className="w-2 h-2 rounded-full bg-zig-green mt-2"></div>
                                <div>
                                    <p className="text-gray-900 dark:text-white font-black text-[11px] uppercase tracking-tighter mb-1">Délai express</p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400 font-medium italic">Traitement garanti sous 24h à 48h selon l'acte.</p>
                                </div>
                            </li>
                            <li className="flex items-start gap-4">
                                <div className="w-2 h-2 rounded-full bg-zig-green mt-2"></div>
                                <div>
                                    <p className="text-gray-900 dark:text-white font-black text-[11px] uppercase tracking-tighter mb-1">Authenticité</p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400 font-medium italic">Documents avec QR Code sécurisé infalsifiable.</p>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Liste des démarches */}
            <div className="lg:col-span-2 space-y-8">
                {filteredProcedures.length === 0 ? (
                    <div className="py-32 text-center text-gray-400 bg-gray-50 dark:bg-surface-900 rounded-[4rem] border-4 border-dashed border-gray-100 dark:border-surface-800">
                        <i className="fas fa-search-minus text-6xl mb-8 opacity-20"></i>
                        <p className="font-black uppercase tracking-[0.3em] text-sm mb-6">Aucun résultat ne correspond à votre recherche</p>
                        <button onClick={() => setSearchTerm('')} className="px-8 py-3 bg-white dark:bg-surface-800 border-2 border-zig-green text-zig-green dark:text-zig-gold font-black text-[10px] uppercase rounded-full hover:bg-zig-green hover:text-white transition-all">Tout afficher</button>
                    </div>
                ) : (
                    filteredProcedures.map((proc, index) => (
                        <div key={index} className="bg-white dark:bg-surface-900 rounded-[3.5rem] border border-gray-100 dark:border-surface-800 overflow-hidden transition-all duration-500 shadow-sm hover:shadow-2xl group/card">
                            <button
                                onClick={() => toggleProcedure(index)}
                                className={`w-full flex justify-between items-center p-10 md:p-12 bg-white dark:bg-surface-900 focus:outline-none transition-colors duration-200 ${openIndex === index ? 'bg-gray-50/70 dark:bg-surface-800/70' : 'hover:bg-gray-50 dark:hover:bg-surface-800'}`}
                            >
                                <div className="flex items-center gap-8 text-left">
                                    <div className={`w-16 h-16 rounded-[1.5rem] flex items-center justify-center text-2xl transition-all duration-700 shadow-inner ${openIndex === index ? 'bg-zig-green text-white rotate-[15deg] scale-110' : 'bg-gray-50 dark:bg-surface-800 text-gray-400 group-hover/card:bg-zig-gold group-hover/card:text-gray-900'}`}>
                                        <i className="fas fa-file-contract"></i>
                                    </div>
                                    <div>
                                        <span className="text-2xl md:text-3xl font-black text-gray-900 dark:text-white uppercase tracking-tighter italic block leading-none">{proc.title}</span>
                                        <div className="flex items-center gap-4 mt-3">
                                            <span className="text-[10px] text-zig-green dark:text-zig-gold font-black uppercase tracking-[0.3em]">{proc.delay}</span>
                                            <span className="h-1.5 w-1.5 bg-zig-gold rounded-full"></span>
                                            <span className="text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-widest">{proc.cost}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-700 shadow-sm ${openIndex === index ? 'bg-zig-gold text-gray-900 rotate-180' : 'bg-gray-100 dark:bg-surface-800 text-gray-300'}`}>
                                    <i className="fas fa-chevron-down text-sm"></i>
                                </div>
                            </button>
                            
                            <div className={`transition-all duration-700 ease-in-out overflow-hidden ${openIndex === index ? 'max-h-[1200px] opacity-100' : 'max-h-0 opacity-0'}`}>
                                <div className="px-12 pb-14 pt-2 bg-gray-50/40 dark:bg-surface-800/40 transition-colors">
                                    <div className="h-px bg-gray-100 dark:bg-surface-800 w-full mb-12"></div>
                                    <div className="flex items-start gap-8 mb-14">
                                        <div className="h-16 w-2 bg-zig-gold rounded-full shrink-0"></div>
                                        <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 font-medium leading-relaxed italic opacity-80">
                                            "{proc.description}"
                                        </p>
                                    </div>
                                    
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                                        <div className="bg-white dark:bg-surface-900 p-10 md:p-12 rounded-[3rem] border border-gray-100 dark:border-surface-800 shadow-xl relative overflow-hidden group/box">
                                            <div className="absolute -top-6 -right-6 text-gray-50 dark:text-surface-800 text-8xl group-hover/box:text-zig-gold/15 transition-colors">
                                                <i className="fas fa-clipboard-list"></i>
                                            </div>
                                            <h4 className="font-black text-[12px] text-zig-green dark:text-zig-gold uppercase tracking-[0.4em] mb-10 flex items-center gap-5 border-b border-gray-50 dark:border-surface-800 pb-5">
                                                <i className="fas fa-folder-open text-zig-gold text-lg"></i> Dossier Requis
                                            </h4>
                                            <ul className="space-y-6">
                                                {proc.requirements.map((req, rIdx) => (
                                                    <li key={rIdx} className="text-sm font-bold text-gray-600 dark:text-gray-400 flex items-start gap-5 leading-snug">
                                                        <span className="w-6 h-6 rounded-xl bg-zig-green text-white flex items-center justify-center text-[10px] font-black shrink-0 shadow-lg">{rIdx + 1}</span>
                                                        {req}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                        <div className="flex flex-col gap-8">
                                            <div className="bg-white dark:bg-surface-900 p-10 rounded-[2.5rem] border border-gray-100 dark:border-surface-800 shadow-sm flex items-center justify-between group/info transition-colors">
                                                <div>
                                                    <h4 className="font-black text-[10px] text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-2">Droits Municipaux</h4>
                                                    <p className="text-3xl font-black text-zig-green dark:text-zig-gold italic tracking-tighter group-hover/info:text-zig-gold dark:group-hover/info:text-white transition-colors">{proc.cost}</p>
                                                </div>
                                                <div className="h-16 w-16 bg-green-50 dark:bg-green-900/20 rounded-2xl flex items-center justify-center text-zig-green dark:text-zig-gold text-2xl shadow-inner transition-colors"><i className="fas fa-coins"></i></div>
                                            </div>
                                            <div className="bg-gray-900 p-10 rounded-[2.5rem] shadow-2xl flex items-center justify-between text-white group/time transition-colors">
                                                <div>
                                                    <h4 className="font-black text-[10px] text-gray-500 uppercase tracking-widest mb-2">Délai Légaux</h4>
                                                    <p className="text-2xl font-black text-white uppercase tracking-tighter italic group-hover/time:text-zig-gold transition-colors">{proc.delay}</p>
                                                </div>
                                                <div className="h-16 w-16 bg-white/10 rounded-2xl flex items-center justify-center text-white text-2xl animate-pulse"><i className="fas fa-stopwatch"></i></div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="mt-14">
                                        <button 
                                          onClick={() => handleInitiateRequest(proc.title)}
                                          className="group/btn w-full py-7 bg-zig-green text-white rounded-[2.5rem] text-sm font-black uppercase tracking-[0.5em] hover:bg-green-800 transition-all shadow-[0_25px_50px_rgba(0,106,78,0.25)] flex items-center justify-center gap-6 active:scale-95 border-b-[6px] border-green-950"
                                        >
                                            <i className="fas fa-paper-plane text-zig-gold group-hover/btn:translate-x-3 group-hover/btn:-translate-y-3 transition-transform"></i>
                                            Démarrer ma demande en ligne
                                        </button>
                                        <div className="flex items-center justify-center gap-8 mt-10">
                                            <div className="flex items-center gap-3">
                                                <i className="fas fa-shield-halved text-zig-gold"></i>
                                                <span className="text-[10px] text-gray-400 dark:text-gray-500 font-black uppercase tracking-widest">SSL Sécurisé</span>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <i className="fas fa-mobile-screen text-zig-gold"></i>
                                                <span className="text-[10px] text-gray-400 dark:text-gray-500 font-black uppercase tracking-widest">Suivi SMS</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
      </div>
    </div>
  );
};

export default Procedures;
