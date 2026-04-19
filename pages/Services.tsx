
import React from 'react';
import { Link } from 'react-router-dom';
import { SERVICES } from '../constants';
import ImageMarquee from '../components/ImageMarquee';
import HeroSlideshow from '../components/HeroSlideshow';

const Services: React.FC = () => {
  return (
    <div className="bg-gray-50 dark:bg-surface-950 min-h-screen pb-24 transition-colors duration-300">
      {/* Header Institutionnel - DYNAMIQUE */}
      <section className="relative bg-zig-green text-white py-16 md:py-24 min-h-[40vh] md:min-h-[50vh] flex items-center justify-center overflow-hidden">
        <HeroSlideshow overlayClassName="bg-gradient-to-b from-black/80 via-zig-green/60 to-transparent" />
        
        <div className="absolute inset-0 opacity-10 pointer-events-none z-10">
            <i className="fas fa-landmark text-[10rem] md:text-[20rem] absolute -bottom-10 -right-10 md:-bottom-20 md:-right-20 rotate-12"></i>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 text-center">
            <span className="text-zig-gold font-black text-[10px] md:text-xs uppercase tracking-[0.3em] md:tracking-[0.5em] mb-4 md:mb-6 block animate-fade-in">Compétences Communales</span>
            <h1 className="text-4xl md:text-7xl font-black font-heading mb-6 md:mb-8 uppercase tracking-tighter italic animate-fade-in-up">
                Au Service de <span className="text-zig-gold">Tous</span>
            </h1>
            <p className="text-lg md:text-2xl opacity-90 max-w-3xl mx-auto font-medium leading-relaxed italic animate-fade-in-up delay-100 transition-opacity">
                "Une administration moderne, transparente et accessible pour accompagner chaque citoyen dans son quotidien."
            </p>
        </div>
      </section>

      {/* Scrolling Marquee */}
      <ImageMarquee />

      {/* Grid de Services */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {SERVICES.map((service, index) => (
                <div 
                  key={service.id} 
                  className="bg-white dark:bg-surface-900 rounded-[2.5rem] shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-500 ease-out transform hover:-translate-y-3 flex flex-col group border border-gray-100 dark:border-surface-800"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                    <div className="p-10 flex-grow transition-colors">
                        <div className="flex items-center justify-between mb-8">
                            <div className="w-16 h-16 bg-gray-50 dark:bg-surface-800 rounded-2xl flex items-center justify-center text-zig-green dark:text-zig-gold text-3xl group-hover:bg-zig-green group-hover:text-white transition-all duration-500 shadow-inner group-hover:rotate-6">
                                <i className={`fas ${service.icon}`}></i>
                            </div>
                            <span className="text-[10px] font-black text-gray-300 dark:text-gray-600 uppercase tracking-widest group-hover:text-zig-gold transition-colors">Pôle #{index + 1}</span>
                        </div>
                        <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-4 font-heading uppercase tracking-tighter leading-tight group-hover:text-zig-green dark:group-hover:text-zig-gold transition-colors">{service.title}</h3>
                        <p className="text-gray-500 dark:text-gray-400 mb-8 font-medium leading-relaxed text-sm transition-colors">
                            {service.description}
                        </p>
                        
                        <div className="space-y-3">
                            {service.features.map((feature, idx) => (
                                <div key={idx} className="flex items-center text-[11px] font-bold text-gray-700 dark:text-gray-300 uppercase tracking-tight bg-gray-50/50 dark:bg-surface-800/50 p-2 rounded-lg border border-transparent group-hover:border-gray-100 dark:group-hover:border-surface-700 transition-all">
                                    <i className="fas fa-caret-right text-zig-gold mr-3 transition-colors"></i>
                                    {feature}
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="px-10 py-6 bg-gray-50/50 dark:bg-surface-800/50 border-t border-gray-100 dark:border-surface-800 group-hover:bg-zig-green transition-all duration-500">
                        <Link to="/contact" className="text-zig-green dark:text-zig-gold font-black text-[10px] uppercase tracking-[0.2em] group-hover:text-white transition-colors flex items-center justify-between">
                            <span>Solliciter le service</span>
                            <i className="fas fa-arrow-right transform group-hover:translate-x-2 transition-transform"></i>
                        </Link>
                    </div>
                </div>
            ))}
        </div>

        {/* Info Box Bas de page */}
        <div className="mt-20 bg-gray-900 dark:bg-surface-900 rounded-[3rem] p-12 text-white shadow-2xl relative overflow-hidden transition-colors">
            <div className="absolute top-0 right-0 p-8 opacity-10">
                <i className="fas fa-info-circle text-9xl"></i>
            </div>
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
                <div className="max-w-2xl">
                    <h3 className="text-3xl font-black uppercase tracking-tighter mb-4 italic">Vous ne trouvez pas votre service ?</h3>
                    <p className="text-gray-400 dark:text-gray-500 font-medium leading-relaxed transition-colors">
                        L'administration municipale dispose de nombreux autres bureaux d'accueil. N'hésitez pas à nous contacter directement ou à venir nous rencontrer à l'Hôtel de Ville.
                    </p>
                </div>
                <Link to="/contact" className="px-10 py-5 bg-zig-gold text-gray-900 rounded-full font-black text-xs uppercase tracking-[0.2em] hover:scale-105 transition-transform shadow-xl">
                    Contacter l'accueil
                </Link>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
