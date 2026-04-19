
import React from 'react';
import { Link } from 'react-router-dom';
import { TEAM } from '../constants';
import { useSiteImages } from '../context/ImageContext';
import ImageMarquee from '../components/ImageMarquee';
import HeroSlideshow from '../components/HeroSlideshow';
import SafeImage from '../components/SafeImage';

const Commune: React.FC = () => {
  const { getImage } = useSiteImages();

  const handleAvatarError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
      e.currentTarget.src = "https://ui-avatars.com/api/?background=random&color=fff&name=Member";
      e.currentTarget.onerror = null;
  };

  const STATS = [
    { label: "Population Officielle", value: "218 145", icon: "fa-users", color: "text-blue-600" },
    { label: "Superficie Communale", value: "4 533 ha", icon: "fa-map-marked", color: "text-zig-green" },
    { label: "Quartiers", value: "35", icon: "fa-city", color: "text-zig-gold" },
    { label: "Indice Pluviométrique", value: "1500mm+", icon: "fa-cloud-rain", color: "text-blue-400" },
  ];

  return (
    <div className="bg-gray-50 dark:bg-surface-950 pb-24 transition-colors duration-300">
      {/* Header Institutionnel */}
      <section className="relative bg-zig-green py-24 md:py-36 overflow-hidden min-h-[70vh] flex items-center justify-center text-center">
        <HeroSlideshow overlayClassName="bg-black/40" />

        <div className="relative z-10 max-w-5xl px-4 animate-fade-in-up text-white">
           <span className="text-zig-gold font-black text-xs md:text-sm uppercase tracking-[0.6em] mb-6 block drop-shadow-lg">
             République du Sénégal • Région de Ziguinchor
           </span>
           <h1 className="text-5xl md:text-7xl lg:text-8xl font-black font-heading uppercase tracking-tighter italic leading-none mb-8 drop-shadow-2xl">
             Capitale de la <span className="text-zig-gold block md:inline">Casamance</span>
           </h1>
           <div className="h-1.5 w-32 bg-zig-gold mx-auto mb-10 rounded-full shadow-lg"></div>
           <p className="text-xl md:text-2xl font-medium leading-relaxed italic max-w-3xl mx-auto drop-shadow-md">
             "Un carrefour historique de cultures, terre d'accueil et pôle de développement durable au cœur du Sénégal."
           </p>
        </div>
      </section>

      {/* Scrolling Marquee */}
      <ImageMarquee />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 relative z-20 space-y-24">
        
        {/* Quick Stats Grid */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {STATS.map((stat, idx) => (
                <div key={idx} className="bg-white dark:bg-surface-900 p-8 rounded-[2rem] shadow-xl border border-gray-100 dark:border-surface-800 flex flex-col items-center text-center hover:shadow-2xl transition-all transform hover:-translate-y-2">
                    <div className={`w-14 h-14 rounded-2xl bg-gray-50 dark:bg-surface-800 flex items-center justify-center mb-5 ${stat.color} text-2xl shadow-inner transition-colors`}>
                        <i className={`fas ${stat.icon}`}></i>
                    </div>
                    <div className="text-3xl font-black text-gray-900 dark:text-white tracking-tighter transition-colors">{stat.value}</div>
                    <div className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-[0.2em] mt-2">{stat.label}</div>
                </div>
            ))}
        </section>

        {/* SECTION : MOT DU MAIRE (Restaurée et Magnifiée) */}
        <section className="relative overflow-hidden">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-zig-green/5 dark:bg-zig-green/10 -skew-x-12 translate-x-32 z-0 transition-colors"></div>
            <div className="relative z-10 flex flex-col lg:flex-row items-center gap-16">
                {/* Portrait Officiel */}
                <div className="lg:w-2/5">
                    <div className="relative group">
                        <div className="absolute -inset-4 bg-zig-gold rounded-[4rem] rotate-3 group-hover:rotate-1 transition-transform duration-700"></div>
                        <div className="relative h-[600px] w-full rounded-[3.5rem] overflow-hidden shadow-2xl border-8 border-white dark:border-surface-900 transition-colors">
                            <SafeImage 
                                src={getImage('commune_mayor')} 
                                alt="M. Djibril Sonko - Maire de Ziguinchor" 
                                containerClassName="w-full h-full"
                                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                            />
                            <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black via-black/20 to-transparent">
                                <h3 className="text-white text-3xl font-black uppercase tracking-tighter italic">Djibril Sonko</h3>
                                <p className="text-zig-gold text-xs font-black uppercase tracking-widest mt-1">Maire de la Commune de Ziguinchor</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Discours */}
                <div className="lg:w-3/5 space-y-8">
                    <div className="inline-flex items-center gap-4">
                        <div className="h-px w-12 bg-zig-gold"></div>
                        <span className="text-zig-green dark:text-zig-gold font-black text-xs uppercase tracking-[0.4em]">Le Message de l'Exécutif</span>
                    </div>
                    <h2 className="text-4xl md:text-6xl font-black text-gray-900 dark:text-white font-heading uppercase tracking-tighter italic leading-tight transition-colors">
                        Engagé pour un <span className="text-zig-green dark:text-zig-gold">Ziguinchor Nouveau</span>
                    </h2>
                    
                    <div className="relative">
                        <i className="fas fa-quote-left text-8xl text-zig-gold/20 dark:text-zig-gold/10 absolute -top-10 -left-10 transition-colors"></i>
                        <div className="prose prose-xl text-gray-600 dark:text-gray-300 font-medium italic leading-relaxed space-y-6 relative z-10 transition-colors">
                            <p>
                                "Chères concitoyennes, chers concitoyens, Ziguinchor est à l'aube d'une transformation profonde. Notre ambition est claire : faire de notre commune un pôle d'excellence, de paix et de prosperité durable."
                            </p>
                            <p>
                                "À travers ce portail numérique, nous renforçons la proximité entre l'administration municipale et chaque habitant. La transparence, la rigueur dans la gestion des deniers publics et l'écoute active sont les piliers de notre action quotidienne."
                            </p>
                            <p>
                                "Ensemble, bâtissons une ville moderne qui honore son histoire tout en embrassant les défis du futur. Vive Ziguinchor, vive le Sénégal !"
                            </p>
                        </div>
                    </div>

                    <div className="pt-8 border-t border-gray-100 dark:border-surface-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 transition-colors">
                        <div className="flex items-center gap-4">
                            <div className="w-16 h-16 bg-zig-green rounded-2xl flex items-center justify-center text-white text-2xl shadow-lg shadow-zig-green/20">
                                <i className="fas fa-pen-nib"></i>
                            </div>
                            <div>
                                <p className="font-black text-gray-900 dark:text-white uppercase tracking-tighter transition-colors">M. Djibril Sonko</p>
                                <p className="text-[10px] text-zig-green dark:text-zig-gold font-black uppercase tracking-widest transition-colors">Premier Magistrat de la Ville</p>
                            </div>
                        </div>
                        <Link to="/actualites" className="px-8 py-4 bg-gray-900 dark:bg-surface-800 text-white rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-zig-gold hover:text-gray-900 dark:hover:text-surface-950 transition-all shadow-xl">
                            Consulter l'agenda du Maire
                        </Link>
                    </div>
                </div>
            </div>
        </section>

        {/* Vision Section - TIRÉE DU PDF PAGE 54 */}
        <section className="bg-white dark:bg-surface-900 rounded-[3.5rem] p-10 md:p-16 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] border border-gray-100 dark:border-surface-800 relative overflow-hidden group transition-colors">
            <div className="absolute top-0 right-0 w-96 h-96 bg-zig-green/5 dark:bg-zig-green/10 rounded-full -translate-y-48 translate-x-48 transition-colors"></div>
            <div className="relative z-10">
                <span className="px-5 py-1.5 bg-zig-gold/20 text-zig-green dark:text-zig-gold rounded-full text-[10px] font-black uppercase tracking-widest mb-6 inline-block">Vision Stratégique 2024-2025</span>
                <h2 className="text-4xl md:text-6xl font-black text-gray-900 dark:text-white uppercase tracking-tighter italic mb-8 transition-colors">
                    Un hub <span className="text-zig-green dark:text-zig-gold">attractif & durable</span>
                </h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                    <div className="space-y-6">
                        <p className="text-gray-600 dark:text-gray-300 font-medium text-xl leading-relaxed italic border-l-4 border-zig-gold pl-6 transition-colors">
                            "Faire de Ziguinchor un pôle de développement socioéconomique harmonieux, soutenu par des investissements massifs structurants dans la paix et la concorde."
                        </p>
                        <div className="flex flex-wrap gap-3">
                            {['Économie Verte', 'Numérique', 'Équité Sociale', 'Gestion GFIL'].map(tag => (
                                <span key={tag} className="px-4 py-2 bg-gray-50 dark:bg-surface-800 border border-gray-100 dark:border-surface-700 rounded-xl text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase transition-colors">{tag}</span>
                            ))}
                        </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="p-6 bg-zig-green text-white rounded-3xl shadow-lg transform rotate-1 transition-colors">
                            <h4 className="font-black text-xs uppercase mb-2 text-zig-gold">Investissement 2025</h4>
                            <p className="text-sm font-medium">3,2 Milliards FCFA dédiés aux projets</p>
                        </div>
                        <div className="p-6 bg-zig-gold text-zig-green rounded-3xl shadow-lg transform -rotate-1 transition-colors">
                            <h4 className="font-black text-xs uppercase mb-2">Transparence</h4>
                            <p className="text-sm font-black">Comptabilité certifiée Trésor Public (GFIL)</p>
                        </div>
                        <div className="p-6 bg-gray-900 dark:bg-surface-800 text-white dark:text-gray-100 rounded-3xl shadow-lg transform -rotate-2 transition-colors">
                            <h4 className="font-black text-xs uppercase mb-2 text-zig-gold">Axe Social</h4>
                            <p className="text-sm font-medium">Santé & Éducation prioritaires</p>
                        </div>
                        <div className="p-6 bg-white dark:bg-surface-900 border-2 border-zig-green text-zig-green dark:text-zig-gold rounded-3xl shadow-lg transform rotate-2 transition-colors">
                            <h4 className="font-black text-xs uppercase mb-2">Citoyenneté</h4>
                            <p className="text-sm font-black">218 145 habitants au cœur de l'action</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* History - TIRÉE DU PDF PAGE 10 */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="animate-fade-in order-2 md:order-1">
                <span className="text-zig-gold font-black text-xs uppercase tracking-[0.3em] mb-3 block">Origines & Fondations</span>
                <h2 className="text-4xl font-black text-zig-green dark:text-zig-gold mb-8 font-heading uppercase tracking-tighter italic transition-colors">L'héritage "Izguicho"</h2>
                <div className="prose text-gray-600 dark:text-gray-300 space-y-6 leading-relaxed font-medium text-lg transition-colors">
                    <p>
                        La localité de Ziguinchor a été fondée par les **« Izguicho »**, un sous-groupe de l’ethnie **Baïnounk**, bien avant l’arrivée des premiers européens en 1645.
                    </p>
                    <p>
                        Le nom « Ziguinchor » proviendrait de la déformation de « Izguichor » (la terre des Izguicho). Une autre version suggère l'origine portugaise « chiga bouchora » (à ma descente, tu pleurais), témoignant de la richesse des échanges historiques sur les berges du fleuve Casamance.
                    </p>
                    <div className="bg-gray-100 dark:bg-surface-800 p-6 rounded-2xl border-l-8 border-zig-green italic text-sm transition-colors">
                        "En 1886, Ziguinchor intègre la colonie française et s'impose comme chef-lieu administratif de la Casamance en 1904."
                    </div>
                </div>
            </div>
            <div className="relative h-[400px] md:h-[600px] rounded-[3rem] overflow-hidden shadow-2xl group border-[12px] border-white dark:border-surface-900 order-1 md:order-2 transition-colors">
                <SafeImage 
                    src={getImage('commune_history')} 
                    alt="Patrimoine historique de Ziguinchor" 
                    containerClassName="w-full h-full"
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zig-green/90 via-transparent to-transparent flex items-end p-10">
                    <div>
                        <span className="text-zig-gold font-black text-xs uppercase tracking-[0.4em]">Chronologie Municipale</span>
                        <h3 className="text-white font-black text-3xl mt-2 uppercase tracking-tighter italic">Plus de 350 ans d'Histoire</h3>
                    </div>
                </div>
            </div>
        </section>

        {/* Geography - TIRÉE DU PDF PAGE 9 */}
        <section className="bg-zig-green text-white rounded-[4rem] p-10 md:p-20 shadow-2xl relative overflow-hidden border-b-[12px] border-zig-gold transition-colors">
            <div className="absolute top-0 right-0 p-12 opacity-5">
                <i className="fas fa-map-location-dot text-[15rem]"></i>
            </div>
            <div className="relative z-10 flex flex-col md:flex-row items-center gap-16">
                <div className="md:w-1/2 order-2 md:order-1">
                    <SafeImage 
                        src={getImage('geography_nature')} 
                        alt="Mangroves et fleuve Casamance" 
                        containerClassName="rounded-[2.5rem] shadow-2xl w-full h-[400px] border-4 border-white/20 transform -rotate-2 hover:rotate-0 transition-transform duration-700"
                        className="w-full h-full object-cover"
                    />
                </div>
                <div className="md:w-1/2 order-1 md:order-2">
                    <span className="text-zig-gold font-black text-xs uppercase tracking-[0.4em] mb-4 block">Situation Géographique</span>
                    <h2 className="text-4xl font-black mb-8 font-heading uppercase tracking-tighter italic">Position Stratégique</h2>
                    <div className="space-y-6 text-xl opacity-90 leading-relaxed font-medium italic transition-opacity">
                        <p>Ziguinchor se situe sur la rive gauche du fleuve Casamance, à 65 km de l'embouchure sur l'Océan Atlantique et à seulement 15 km de la frontière avec la Guinée Bissau.</p>
                        <ul className="text-sm font-black uppercase tracking-widest space-y-3">
                            <li className="flex items-center gap-4"><i className="fas fa-location-crosshairs text-zig-gold"></i> Longitude : 16° 16’ ouest</li>
                            <li className="flex items-center gap-4"><i className="fas fa-location-crosshairs text-zig-gold"></i> Latitude : 12° 36’ nord</li>
                            <li className="flex items-center gap-4"><i className="fas fa-location-crosshairs text-zig-gold"></i> Limites : Tobor (Nord), Niaguis (Sud/Est/Ouest)</li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>

        {/* Équipe Municipale */}
        <section className="pb-12">
            <div className="text-center mb-20">
                <span className="text-zig-gold font-black text-xs uppercase tracking-[0.4em] mb-4 block">Le Conseil Municipal</span>
                <h2 className="text-4xl md:text-6xl font-black text-gray-900 dark:text-white font-heading uppercase tracking-tighter italic transition-colors">Exécutif <span className="text-zig-green dark:text-zig-gold">Local</span></h2>
                <div className="h-1.5 w-24 bg-zig-gold mx-auto mt-6 rounded-full transition-colors"></div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 transition-colors">
                {TEAM.map((member, idx) => (
                    <div key={idx} className="bg-white dark:bg-surface-900 rounded-[2.5rem] shadow-lg p-10 text-center border-b-[10px] border-transparent hover:border-zig-green dark:hover:border-zig-gold transition-all duration-500 group hover:shadow-2xl hover:-translate-y-3">
                        <div className="w-36 h-36 bg-gray-50 dark:bg-surface-800 rounded-full mx-auto mb-8 overflow-hidden border-4 border-white dark:border-surface-900 shadow-2xl ring-4 ring-gray-50 dark:ring-surface-800 group-hover:ring-zig-gold transition-all duration-500">
                             <SafeImage 
                                src={getImage(`team_${idx}`)} 
                                alt={member.name} 
                                containerClassName="w-full h-full"
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                             />
                        </div>
                        <h3 className="text-xl font-black text-gray-900 dark:text-white uppercase tracking-tight mb-3 leading-tight group-hover:text-zig-green dark:group-hover:text-zig-gold transition-colors">{member.name}</h3>
                        <div className="h-1 w-10 bg-zig-gold mx-auto mb-6 rounded-full transition-colors"></div>
                        <p className="text-[10px] text-zig-green dark:text-zig-gold font-black uppercase tracking-[0.2em] transition-colors">{member.role}</p>
                    </div>
                ))}
            </div>
        </section>
      </div>
    </div>
  );
};

export default Commune;
