
import React, { useState, useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import ImageMarquee from '../components/ImageMarquee';
import HeroSlideshow from '../components/HeroSlideshow';

const DESTINATION_EMAIL = "contact@mairiedeziguinchor.sn";

const POINTS_OF_INTEREST = [
  {
    name: "Hôtel de Ville (Mairie)",
    lat: 12.5833,
    lng: -16.2719,
    category: "admin",
    icon: "fa-landmark",
    color: "#006a4e",
    desc: "Rue de la Paix X Avenue du Tirailleur Africain. Siège des services municipaux."
  },
  {
    name: "Hôpital Régional de Ziguinchor",
    lat: 12.5785,
    lng: -16.2735,
    category: "health",
    icon: "fa-hospital",
    color: "#ce1126",
    desc: "Centre hospitalier principal de la région."
  },
  {
    name: "Place de Gao",
    lat: 12.5855,
    lng: -16.2725,
    category: "tourist",
    icon: "fa-tree",
    color: "#fce100",
    desc: "Lieu historique et carrefour culturel majeur."
  },
  {
    name: "Cathédrale Saint-Antoine",
    lat: 12.5842,
    lng: -16.2695,
    category: "tourist",
    icon: "fa-church",
    color: "#fce100",
    desc: "Patrimoine architectural remarquable."
  },
  {
    name: "Port de Ziguinchor",
    lat: 12.5880,
    lng: -16.2710,
    category: "tourist",
    icon: "fa-ship",
    color: "#fce100",
    desc: "Point de départ du ferry Aline Sitoé Diatta."
  }
];

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Renseignement général',
    message: ''
  });

  const mapRef = useRef<any>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert("Veuillez remplir tous les champs obligatoires.");
      return;
    }
    const emailSubject = encodeURIComponent(`[Site Mairie] ${formData.subject} - de ${formData.name}`);
    const emailBody = encodeURIComponent(
      `Nom: ${formData.name}\n` +
      `Email de l'expéditeur: ${formData.email}\n` +
      `Sujet: ${formData.subject}\n\n` +
      `Message:\n${formData.message}`
    );
    window.location.href = `mailto:${DESTINATION_EMAIL}?subject=${emailSubject}&body=${emailBody}`;
  };

  useEffect(() => {
    if (mapContainerRef.current && !mapRef.current) {
      const initialCoords: [number, number] = [12.5833, -16.2719];
      mapRef.current = L.map(mapContainerRef.current).setView(initialCoords, 15);

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      }).addTo(mapRef.current);

      POINTS_OF_INTEREST.forEach(poi => {
        const markerIcon = L.divIcon({
          className: 'custom-div-icon',
          html: `<div style="background-color: ${poi.color}; width: 32px; height: 32px; border-radius: 50%; border: 3px solid white; display: flex; align-items: center; justify-content: center; color: white; box-shadow: 0 2px 10px rgba(0,0,0,0.3);">
                   <i class="fas ${poi.icon}" style="font-size: 14px;"></i>
                 </div>`,
          iconSize: [32, 32],
          iconAnchor: [16, 32],
          popupAnchor: [0, -32]
        });

        const popupContent = `
          <div style="font-family: 'Montserrat', sans-serif; min-width: 180px;">
            <h4 style="margin: 0 0 5px 0; font-weight: bold; color: #111; font-size: 14px;">${poi.name}</h4>
            <p style="margin: 0; color: #666; font-size: 11px; line-height: 1.4;">${poi.desc}</p>
          </div>
        `;

        L.marker([poi.lat, poi.lng], { icon: markerIcon })
          .addTo(mapRef.current)
          .bindPopup(popupContent);
      });
    }

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  return (
    <div className="bg-white dark:bg-surface-950 transition-colors duration-300">
      {/* Header Centralisé - DYNAMIQUE */}
      <section className="relative bg-zig-green dark:bg-surface-900 py-24 md:py-32 text-center overflow-hidden min-h-[50vh] flex items-center justify-center transition-colors">
        <HeroSlideshow overlayClassName="bg-black/50" />
        
        <div className="max-w-7xl mx-auto px-4 relative z-10">
            <h1 className="text-4xl md:text-7xl font-black text-white font-heading uppercase tracking-tighter italic leading-none animate-fade-in-up drop-shadow-2xl">
              Contact & <span className="text-zig-gold">Localisation</span>
            </h1>
        </div>
      </section>

      {/* Scrolling Marquee */}
      <ImageMarquee />

      <div className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white font-heading uppercase tracking-tighter italic transition-colors">Contactez la Mairie</h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 transition-colors">
            Votre message sera transmis directement à <span className="font-bold text-zig-green dark:text-zig-gold">{DESTINATION_EMAIL}</span>
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-zig-green dark:bg-surface-900 text-white p-6 rounded-xl shadow-lg border-b-4 border-zig-gold transition-colors">
              <h3 className="text-xl font-bold mb-4 flex items-center text-zig-gold">
                <i className="fas fa-paper-plane mr-3"></i>
                Envoi sécurisé
              </h3>
              <div className="space-y-4">
                <p className="text-sm leading-relaxed opacity-90">
                  En cliquant sur le bouton vert, votre application de messagerie habituelle s'ouvrira avec votre message prêt à être envoyé.
                </p>
              </div>
            </div>
            <div className="bg-gray-100 dark:bg-surface-900 p-6 rounded-xl border border-gray-200 dark:border-surface-800 transition-colors">
              <h4 className="font-bold text-gray-800 dark:text-white mb-2 transition-colors">Autres contacts</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 transition-colors">Pour une urgence, privilégiez le téléphone.</p>
              <div className="space-y-3">
                <a href="tel:+221339912090" className="flex items-center text-zig-green dark:text-zig-gold font-bold hover:underline transition-colors">
                  <i className="fas fa-phone-alt mr-3"></i> +221 33 991 20 90
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 bg-gray-50 dark:bg-surface-900 p-8 rounded-2xl border border-gray-100 dark:border-surface-800 shadow-sm transition-colors">
            <form onSubmit={handleSendEmail} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1 transition-colors">Votre Nom Complet</label>
                  <input 
                    type="text" name="name" required 
                    value={formData.name} onChange={handleChange}
                    className="w-full p-4 border border-gray-300 dark:border-surface-700 rounded-lg focus:ring-2 focus:ring-zig-green dark:focus:ring-zig-gold outline-none bg-white dark:bg-surface-800 text-gray-900 dark:text-white shadow-sm transition-colors"
                    placeholder="Mamadou Ndiaye"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1 transition-colors">Votre Email</label>
                  <input 
                    type="email" name="email" required 
                    value={formData.email} onChange={handleChange}
                    className="w-full p-4 border border-gray-300 dark:border-surface-700 rounded-lg focus:ring-2 focus:ring-zig-green dark:focus:ring-zig-gold outline-none bg-white dark:bg-surface-800 text-gray-900 dark:text-white shadow-sm transition-colors"
                    placeholder="votre@email.com"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1 transition-colors">Objet de votre demande</label>
                <select 
                  name="subject" 
                  value={formData.subject} 
                  onChange={handleChange}
                  className="w-full p-4 border border-gray-300 dark:border-surface-700 rounded-lg focus:ring-2 focus:ring-zig-green dark:focus:ring-zig-gold outline-none bg-white dark:bg-surface-800 text-gray-900 dark:text-white shadow-sm appearance-none transition-colors"
                >
                  <option className="dark:bg-surface-800">Renseignement général</option>
                  <option className="dark:bg-surface-800">État Civil (Naissance, Mariage...)</option>
                  <option className="dark:bg-surface-800">Urbanisme & Construction</option>
                  <option className="dark:bg-surface-800">Signalement (Voirie, Éclairage...)</option>
                  <option className="dark:bg-surface-800">Autre demande</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1 transition-colors">Votre Message</label>
                <textarea 
                  name="message" rows={6} required
                  value={formData.message} onChange={handleChange}
                  className="w-full p-4 border border-gray-300 dark:border-surface-700 rounded-lg focus:ring-2 focus:ring-zig-green dark:focus:ring-zig-gold outline-none bg-white dark:bg-surface-800 text-gray-900 dark:text-white shadow-sm transition-colors"
                  placeholder="Écrivez votre message ici..."
                ></textarea>
              </div>
              <div className="pt-4">
                <button 
                  type="submit" 
                  className="w-full py-4 bg-zig-green dark:bg-surface-700 text-white dark:text-zig-gold font-bold text-lg rounded-xl hover:bg-green-800 dark:hover:bg-surface-600 transition-all shadow-lg flex items-center justify-center border-b-4 border-green-950 dark:border-surface-950 transform active:scale-95"
                >
                  <i className="fas fa-envelope mr-3"></i>
                  Envoyer mon message (via mon Email)
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Map Section */}
      <section className="mt-16 border-t-8 border-zig-gold relative group">
        <div className="absolute top-0 left-0 w-full bg-white/90 dark:bg-surface-900/90 backdrop-blur-sm p-4 z-10 shadow-md flex justify-center items-center gap-8 text-xs md:text-sm overflow-x-auto whitespace-nowrap transition-colors">
           <div className="flex items-center gap-2 font-bold dark:text-white"><span className="w-3 h-3 rounded-full bg-zig-green"></span> Mairie</div>
           <div className="flex items-center gap-2 font-bold dark:text-white"><span className="w-3 h-3 rounded-full bg-zig-red"></span> Santé</div>
           <div className="flex items-center gap-2 font-bold dark:text-white"><span className="w-3 h-3 rounded-full bg-zig-gold"></span> Points d'intérêt</div>
        </div>
        <div ref={mapContainerRef} className="w-full h-[500px] z-0 grayscale-[0.2] hover:grayscale-0 dark:grayscale-[0.5] dark:hover:grayscale-0 transition-all duration-700" id="city-map"></div>
      </section>
    </div>
  );
};

export default Contact;
