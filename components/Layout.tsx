
import React, { useState, useEffect } from 'react';
import { NavLink, Outlet, useLocation, Link, useNavigate } from 'react-router-dom';
import { NAVIGATION } from '../constants';
import { useAuth } from '../context/AuthContext';
import { useSiteImages } from '../context/ImageContext';
import { useTheme } from '../context/ThemeContext';
import ChatAssistant from './ChatAssistant';
import SafeImage from './SafeImage';

const Layout: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { user, logout } = useAuth();
  const { getImage } = useSiteImages();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [qrCodeUrl, setQrCodeUrl] = useState('');

  const siteLogo = getImage('site_logo') || '';

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
    setIsMobileMenuOpen(false);
  }, [location]);

  // Set URL for QR Code properly
  useEffect(() => {
      if (typeof window !== 'undefined') {
          const url = "https://mairie-de-ziguinchor.vercel.app/";
          setQrCodeUrl(`https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=${encodeURIComponent(url)}&bgcolor=ffffff`);
      }
  }, []);

  const handleAuthClick = () => {
    setIsMobileMenuOpen(false);
    if (user) {
      if (user.role === 'citizen') navigate('/dashboard');
      else navigate('/admin-dashboard');
    } else {
      navigate('/login');
    }
  };

  const handleLogout = async () => {
    setIsMobileMenuOpen(false);
    try {
      await logout();
      // On force la redirection vers la page de login pour permettre de changer de rôle
      navigate('/login', { replace: true });
    } catch (error) {
      console.error("Erreur lors de la déconnexion", error);
      // Fallback au cas où
      navigate('/login');
    }
  };

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-surface-950 font-sans selection:bg-zig-gold selection:text-zig-green transition-colors duration-300">
      {/* Top Bar (Institutional) */}
      <div className="bg-zig-green text-white py-2 px-4 transition-all duration-300 hidden sm:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex gap-6 overflow-x-auto no-scrollbar">
            <a href="tel:+221339912090" className="flex items-center group whitespace-nowrap text-xs md:text-sm hover:text-zig-gold transition-colors duration-300">
              <i className="fas fa-phone-alt mr-2 group-hover:rotate-12 transition-transform duration-300"></i>
              +221 33 991 20 90
            </a>
            <a href="mailto:contact@mairiedeziguinchor.sn" className="flex items-center group whitespace-nowrap text-xs md:text-sm hover:text-zig-gold transition-colors duration-300">
              <i className="fas fa-envelope mr-2 group-hover:scale-110 transition-transform duration-300"></i>
              contact@mairiedeziguinchor.sn
            </a>
          </div>
          <div className="flex gap-4">
            <a href="https://www.facebook.com/mairieziguinchorofficiel" target="_blank" rel="noopener noreferrer" className="hover:text-zig-gold transition-colors duration-300 transform hover:scale-110"><i className="fab fa-facebook-f"></i></a>
            <a href="https://x.com/villeziguinchor" target="_blank" rel="noopener noreferrer" className="hover:text-zig-gold transition-colors duration-300 transform hover:scale-110"><i className="fab fa-twitter"></i></a>
            <a href="https://www.instagram.com/ville_de_ziguinchor" target="_blank" rel="noopener noreferrer" className="hover:text-zig-gold transition-colors duration-300 transform hover:scale-110"><i className="fab fa-instagram"></i></a>
            <a href="https://youtube.com/@voixdusudtv" target="_blank" rel="noopener noreferrer" className="hover:text-zig-gold transition-colors duration-300 transform hover:scale-110"><i className="fab fa-youtube"></i></a>
          </div>
        </div>
      </div>

      {/* Navbar */}
      <header className="bg-white/95 dark:bg-surface-900/95 backdrop-blur-md shadow-lg sticky top-0 z-[60] border-b-4 border-zig-gold transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 md:h-24 items-center">
            {/* Logo Section */}
            <div className="flex-shrink-0 flex items-center">
              <NavLink to="/" className="flex items-center gap-3 group" onClick={closeMobileMenu}>
                <div className="h-14 w-14 md:h-20 md:w-20 bg-white dark:bg-white rounded-full flex items-center justify-center border-2 border-zig-gold group-hover:scale-110 transition-transform duration-500 shadow-sm shrink-0 overflow-hidden">
                  <SafeImage 
                    src={siteLogo} 
                    alt="Logo Ziguinchor" 
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="flex flex-col group-hover:opacity-80 transition-opacity duration-300 min-w-0">
                  <span className="text-zig-green font-bold text-sm md:text-base leading-tight uppercase font-heading truncate">Commune de</span>
                  <span className="text-gray-900 dark:text-white font-black text-lg md:text-2xl lg:text-3xl leading-tight uppercase font-heading truncate">Ziguinchor</span>
                </div>
              </NavLink>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-0.5 lg:space-x-1 items-center">
              {NAVIGATION.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `relative px-2 lg:px-3 py-2 rounded-md text-[11px] lg:text-sm font-bold transition-all duration-300 group overflow-hidden ${
                      isActive
                        ? 'text-zig-green dark:text-zig-gold bg-green-50/50 dark:bg-green-900/20 shadow-inner'
                        : 'text-gray-600 dark:text-gray-300 hover:text-zig-green dark:hover:text-zig-gold hover:bg-gray-50 dark:hover:bg-surface-800'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span className="relative z-10">{item.label}</span>
                      <span className={`absolute bottom-0 left-0 h-0.5 w-full bg-zig-green dark:bg-zig-gold transform transition-transform duration-300 origin-left ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}></span>
                    </>
                  )}
                </NavLink>
              ))}
              
              <div className="ml-2 lg:ml-4 flex items-center space-x-2">
                {/* Theme Toggle Desktop */}
                <button
                  onClick={toggleTheme}
                  className="w-10 h-10 rounded-full flex items-center justify-center bg-gray-100 dark:bg-surface-800 text-gray-600 dark:text-zig-gold hover:bg-zig-gold hover:text-zig-green dark:hover:bg-zig-gold dark:hover:text-zig-green transition-all duration-300 shadow-sm"
                  aria-label="Changer de thème"
                >
                  {theme === 'light' ? <i className="fas fa-moon"></i> : <i className="fas fa-sun"></i>}
                </button>

                <button
                   onClick={handleAuthClick}
                   className={`px-3 lg:px-4 py-2 rounded-full text-[11px] lg:text-sm font-black shadow-md transition-all duration-300 transform hover:-translate-y-0.5 active:scale-95 ${
                       user 
                       ? 'bg-white border-2 border-zig-green text-zig-green hover:bg-green-50' 
                       : 'bg-zig-green text-white hover:bg-green-800'
                   }`}
                >
                  {user ? (
                    <span><i className="fas fa-user-circle mr-1 lg:mr-2"></i>Espace</span>
                  ) : (
                    <span><i className="fas fa-sign-in-alt mr-1 lg:mr-2"></i>Login</span>
                  )}
                </button>
                {user && (
                    <button 
                        onClick={handleLogout}
                        className="flex items-center justify-center w-8 h-8 lg:w-10 lg:h-10 rounded-full bg-red-50 text-red-600 hover:bg-red-600 hover:text-white transition-all shadow-sm"
                        title="Se déconnecter"
                    >
                        <i className="fas fa-power-off text-xs lg:text-sm"></i>
                    </button>
                )}
              </div>
            </nav>

        {/* Mobile Menu Button */}
            <div className="flex items-center md:hidden gap-3">
              <button
                onClick={toggleTheme}
                className="w-10 h-10 rounded-xl flex items-center justify-center bg-gray-100 dark:bg-surface-800 text-gray-600 dark:text-zig-gold shadow-inner transition-colors"
                aria-label="Thème"
              >
                {theme === 'light' ? <i className="fas fa-moon"></i> : <i className="fas fa-sun"></i>}
              </button>
              {!user && (
                <button
                  onClick={handleAuthClick}
                  className="w-10 h-10 rounded-full bg-zig-green text-white flex items-center justify-center shadow-md active:scale-95 transition-transform"
                >
                  <i className="fas fa-user"></i>
                </button>
              )}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={`w-12 h-12 flex items-center justify-center rounded-xl transition-all duration-300 ${isMobileMenuOpen ? 'bg-zig-red text-white' : 'bg-gray-100 text-gray-900 shadow-inner'}`}
                aria-label="Menu"
              >
                <div className="relative w-6 h-5">
                  <span className={`absolute left-0 w-full h-0.5 bg-current transition-all duration-300 ${isMobileMenuOpen ? 'top-2 rotate-45' : 'top-0'}`}></span>
                  <span className={`absolute left-0 top-2.5 w-full h-0.5 bg-current transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0 scale-0' : 'opacity-100'}`}></span>
                  <span className={`absolute left-0 w-full h-0.5 bg-current transition-all duration-300 ${isMobileMenuOpen ? 'bottom-2.5 -rotate-45' : 'bottom-0'}`}></span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer Overlay - NOW OUTSIDE HEADER */}
      <div 
        className={`md:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] transition-opacity duration-500 ${isMobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={closeMobileMenu}
      ></div>

      {/* Mobile Navigation Drawer - NOW OUTSIDE HEADER */}
      <div className={`md:hidden fixed top-0 right-0 h-full w-[85%] max-w-sm bg-white dark:bg-surface-900 z-[110] shadow-2xl transition-transform duration-500 transform ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full overflow-y-auto">
          <div className="p-6 bg-zig-green dark:bg-surface-950 text-white flex justify-between items-center shrink-0 transition-colors">
             <div className="flex items-center gap-3">
               <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-xl overflow-hidden p-1">
                 <SafeImage src={siteLogo} alt="Logo" className="w-full h-full object-contain" />
               </div>
               <span className="font-heading font-black uppercase tracking-tight text-lg">Menu Principal</span>
             </div>
             <button onClick={closeMobileMenu} className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center transition-colors">
               <i className="fas fa-times text-xl"></i>
             </button>
          </div>
          
          <div className="flex-grow py-6 px-4 space-y-1">
            {NAVIGATION.map((item, idx) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={closeMobileMenu}
                style={{ transitionDelay: `${idx * 40}ms` }}
                className={({ isActive }) =>
                  `flex items-center p-4 rounded-xl text-base font-bold transition-all duration-300 transform ${
                    isActive
                      ? 'text-zig-green dark:text-zig-gold bg-green-50 dark:bg-green-900/20 shadow-inner translate-x-1'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-surface-800 hover:translate-x-1'
                  } ${isMobileMenuOpen ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`
                }
              >
                <span className="mr-3 w-8 h-8 rounded-lg bg-gray-50 dark:bg-surface-800 flex items-center justify-center text-zig-green dark:text-zig-gold group-hover:bg-zig-gold transition-colors">
                  {idx === 0 && <i className="fas fa-home"></i>}
                  {idx === 1 && <i className="fas fa-landmark"></i>}
                  {idx === 2 && <i className="fas fa-concierge-bell"></i>}
                  {idx === 3 && <i className="fas fa-file-signature"></i>}
                  {idx === 4 && <i className="fas fa-project-diagram"></i>}
                  {idx === 5 && <i className="fas fa-newspaper"></i>}
                  {idx === 6 && <i className="fas fa-folder-open"></i>}
                  {idx === 7 && <i className="fas fa-paper-plane"></i>}
                </span>
                {item.label}
              </NavLink>
            ))}
          </div>

          <div className="p-6 bg-gray-50 dark:bg-surface-800 border-t border-gray-100 dark:border-surface-700 shrink-0 transition-colors">
             {user ? (
                 <div className="space-y-3">
                   <div className="flex items-center gap-3 px-2 mb-2">
                     <div className="w-10 h-10 rounded-full bg-zig-green dark:bg-surface-700 flex items-center justify-center text-white dark:text-zig-gold transition-colors">
                       <i className="fas fa-user-check"></i>
                     </div>
                     <div>
                       <p className="text-[10px] font-black uppercase text-gray-400 dark:text-gray-500 tracking-widest">Connecté en tant que</p>
                       <p className="text-sm font-bold text-gray-800 dark:text-white uppercase tracking-tighter">Citoyen</p>
                     </div>
                   </div>
                   <button onClick={handleAuthClick} className="w-full h-14 bg-zig-green dark:bg-zig-gold text-white dark:text-surface-950 rounded-2xl font-black flex items-center justify-center gap-3 shadow-lg active:scale-95 transition-all">
                       <i className="fas fa-th-large text-xl"></i> Accéder au Dashboard
                   </button>
                   <button 
                      onClick={handleLogout} 
                      className="w-full h-14 bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-2xl font-black flex items-center justify-center gap-3 active:scale-95 transition-all border border-red-200 dark:border-red-900/40"
                   >
                       <i className="fas fa-sign-out-alt"></i> Déconnexion
                   </button>
                 </div>
             ) : (
                  <button onClick={handleAuthClick} className="w-full h-16 bg-gradient-to-r from-zig-green to-green-800 text-white rounded-2xl font-black flex items-center justify-center gap-3 shadow-lg active:scale-95 transition-all">
                       <i className="fas fa-lock text-xl"></i> Espace Adhérent
                   </button>
             )}
             <p className="text-center text-[10px] text-gray-400 dark:text-gray-500 mt-6 font-bold uppercase tracking-widest">&copy; 2026 Mairie de Ziguinchor</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className={`flex-grow animate-fade-in transition-all duration-500 ${isMobileMenuOpen ? 'blur-sm scale-[0.98]' : 'blur-0 scale-100'}`}>
        <Outlet />
      </main>

      <ChatAssistant />

      <footer className="bg-gray-900 dark:bg-black text-gray-300 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            <div className="col-span-1 border-l-4 border-zig-green pl-6 py-2">
              <div className="flex flex-col gap-1 mb-8">
                 <span className="text-white font-black text-2xl uppercase font-heading tracking-tighter">Ziguinchor</span>
                 <p className="text-sm text-gray-400 font-medium">Bâtissons ensemble la capitale de la Casamance.</p>
              </div>
              <div className="mt-4 p-4 bg-white/5 dark:bg-surface-900/40 rounded-3xl backdrop-blur-md inline-block text-center w-full border border-white/10 shadow-2xl">
                 <p className="text-[10px] text-zig-gold font-black uppercase tracking-widest mb-3">Accès Mobile Rapide</p>
                 {qrCodeUrl && (
                   <div className="bg-white p-2 rounded-xl inline-block mx-auto mb-3 shadow-inner">
                    <SafeImage 
                      src={qrCodeUrl} 
                      alt="QR Code" 
                      containerClassName="w-24 h-24"
                      className="w-full h-full" 
                    />
                   </div>
                 )}
                 <p className="text-[9px] text-gray-400 font-bold max-w-[150px] mx-auto leading-tight">Scannez pour emporter la mairie dans votre poche</p>
              </div>
            </div>

            <div className="border-l-4 border-zig-gold pl-6 py-2">
              <h3 className="text-white text-xs font-black uppercase tracking-[0.3em] mb-8 border-b border-white/5 pb-4">Navigation</h3>
              <ul className="grid grid-cols-2 sm:grid-cols-1 gap-y-3 gap-x-4">
                <li><NavLink to="/commune" className="text-sm hover:text-zig-gold transition-all flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-zig-gold"></div>Le Maire</NavLink></li>
                <li><NavLink to="/services" className="text-sm hover:text-zig-gold transition-all flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-zig-gold"></div>Services</NavLink></li>
                <li><NavLink to="/demarches" className="text-sm hover:text-zig-gold transition-all flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-zig-gold"></div>État Civil</NavLink></li>
                <li><NavLink to="/projets" className="text-sm hover:text-zig-gold transition-all flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-zig-gold"></div>Projets</NavLink></li>
                <li><NavLink to="/actualites" className="text-sm hover:text-zig-gold transition-all flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-zig-gold"></div>Actualités</NavLink></li>
                <li><NavLink to="/contact" className="text-sm hover:text-zig-gold transition-all flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-zig-gold"></div>Contact</NavLink></li>
              </ul>
            </div>

            <div className="border-l-4 border-zig-red pl-6 py-2">
              <h3 className="text-white text-xs font-black uppercase tracking-[0.3em] mb-8 border-b border-white/5 pb-4">Contact</h3>
              <ul className="space-y-6 text-sm">
                <li className="flex items-start">
                  <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center shrink-0 mr-4 text-zig-gold">
                    <i className="fas fa-map-marker-alt"></i>
                  </div>
                  <span className="text-gray-400 leading-relaxed font-medium">B.P. 174, Ziguinchor<br/>Commune de Ziguinchor, Sénégal</span>
                </li>
                <li>
                  <a href="tel:+221339912090" className="flex items-center group">
                    <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center shrink-0 mr-4 text-zig-gold group-hover:bg-zig-gold group-hover:text-zig-green transition-all">
                      <i className="fas fa-phone-alt"></i>
                    </div>
                    <span className="font-bold group-hover:text-white transition-colors">+221 33 991 20 90</span>
                  </a>
                </li>
              </ul>
              <div className="mt-8 flex gap-4">
                <a href="https://www.facebook.com/mairieziguinchorofficiel" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-zig-gold hover:text-zig-green transition-all"><i className="fab fa-facebook-f"></i></a>
                <a href="https://x.com/villeziguinchor" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-zig-gold hover:text-zig-green transition-all"><i className="fab fa-twitter"></i></a>
                <a href="https://www.instagram.com/ville_de_ziguinchor" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-zig-gold hover:text-zig-green transition-all"><i className="fab fa-instagram"></i></a>
                <a href="https://youtube.com/@voixdusudtv" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-zig-gold hover:text-zig-green transition-all"><i className="fab fa-youtube"></i></a>
              </div>
            </div>

            <div className="border-l-4 border-white pl-6 py-2">
              <h3 className="text-white text-xs font-black uppercase tracking-[0.3em] mb-8 border-b border-white/5 pb-4">Disponibilité</h3>
              <ul className="space-y-4 text-sm">
                <li className="bg-white/5 p-4 rounded-2xl border border-white/5">
                    <p className="text-[10px] uppercase font-black text-gray-500 mb-1">Guichets Ouverts</p>
                    <p className="text-white font-black text-lg">08:00 — 17:00</p>
                    <p className="text-[9px] text-zig-gold font-bold uppercase mt-2 italic">Pause Déjeuner : 13h — 14h30</p>
                </li>
                <li className="flex items-center gap-3 text-red-400/80 font-bold px-2">
                  <div className="w-2 h-2 rounded-full bg-red-400 animate-pulse"></div>
                  Fermé le week-end
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-20 border-t border-white/5 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">&copy; {new Date().getFullYear()} — Maire de Ziguinchor — Service Numérique</p>
            <div className="flex gap-6 text-[10px] font-black uppercase tracking-[0.2em]">
              <a href="#" className="hover:text-zig-gold">Mentions Légales</a>
              <a href="#" className="hover:text-zig-gold">Confidentialité</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
