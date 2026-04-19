
import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useSiteImages } from '../context/ImageContext';
import { useNotification } from '../components/NotificationSystem';
import HeroSlideshow from '../components/HeroSlideshow';
import SafeImage from '../components/SafeImage';

const Login: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'citizen' | 'agent'>('citizen');
  const [isRegistering, setIsRegistering] = useState(false);
  const { getImage } = useSiteImages();
  const { addNotification } = useNotification();
  const siteLogo = getImage('site_logo') || '';
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<1 | 2>(1);
  const [isLocalLoading, setIsLocalLoading] = useState(false);

  const [fieldErrors, setFieldErrors] = useState<{
    email?: string;
    password?: string;
    fullName?: string;
    otp?: string;
    general?: string;
    code?: string;
  }>({});
  
  const { registerCitizen, loginCitizen, loginAgentStep1, loginAgentStep2, isLoading: isGlobalLoading, agentConfig, resetAgentConfig, user } = useAuth();
  const navigate = useNavigate();

  // Détection automatique du mode Agent
  useEffect(() => {
    if (email.toLowerCase() === agentConfig.EMAIL.toLowerCase()) {
        if (activeTab !== 'agent') {
            setActiveTab('agent');
            setIsRegistering(false); // On ne peut pas s'inscrire avec un email admin
            addNotification("Accès Restreint", "Compte administratif identifié. Veuillez entrer vos codes d'accès réservés.", "info");
        }
    } else {
        if (activeTab === 'agent') {
            setActiveTab('citizen');
            setStep(1);
        }
    }
  }, [email, agentConfig.EMAIL]);

  const clearErrors = () => setFieldErrors({});

  const validateForm = () => {
    const errors: typeof fieldErrors = {};
    let isValid = true;

    if (activeTab === 'citizen' && isRegistering) {
        if (!fullName.trim()) { errors.fullName = "Le nom complet est requis."; isValid = false; }
    }

    if (step === 1) {
        if (!email.trim()) {
            errors.email = "L'identifiant est requis.";
            isValid = false;
        } else if (activeTab === 'citizen' && !/\S+@\S+\.\S+/.test(email)) {
            errors.email = "Format d'email invalide.";
            isValid = false;
        }
        if (!password.trim()) {
            errors.password = "Le mot de passe est requis.";
            isValid = false;
        }
    }

    if (activeTab === 'agent' && step === 2) {
        if (!otp.trim()) {
            errors.otp = "Le code OTP est requis.";
            isValid = false;
        }
    }

    setFieldErrors(errors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLocalLoading || isGlobalLoading) return;

    clearErrors();
    if (!validateForm()) return;

    setIsLocalLoading(true);
    try {
      if (activeTab === 'citizen') {
        if (isRegistering) {
            await registerCitizen({ email, password, name: fullName, phone });
            addNotification("Compte créé", "Bienvenue sur le portail citoyen.", "success");
        } else {
            await loginCitizen(email, password);
            addNotification("Connexion réussie", "Ravi de vous revoir.", "success");
        }
        navigate('/dashboard');
      } else {
        if (step === 1) {
          // Vérification mot de passe Agent
          if (password === agentConfig.PASSWORD) {
              setStep(2);
          } else {
              throw new Error("Mot de passe agent incorrect.");
          }
        } else {
          await loginAgentStep2(otp.trim());
          addNotification("Session Agent", "Accès à la console municipale accordé.", "success");
          navigate('/admin-dashboard');
        }
      }
    } catch (error: any) {
      console.error("Login error:", error);
      let msg = error.message || "Erreur lors de la connexion.";
      
      if (msg.includes("Invalid login credentials")) {
          msg = "Email ou mot de passe incorrect.";
      }
      
      setFieldErrors({ general: msg });
      addNotification("Échec", msg, "alert");
    } finally {
      setIsLocalLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <HeroSlideshow overlayClassName="bg-gradient-to-br from-zig-green/70 via-zig-green/50 to-black/80" />
      </div>

      <div className="relative z-10 w-full max-w-md">
        <div className="text-center mb-8">
            <Link to="/" className="inline-block group">
                <div className="h-24 w-24 bg-white rounded-full mx-auto flex items-center justify-center border-4 border-zig-gold shadow-2xl transform transition-transform group-hover:scale-110 duration-500 overflow-hidden">
                    <SafeImage 
                      src={siteLogo} 
                      alt="Logo Ziguinchor" 
                      className="w-full h-full object-contain p-1"
                    />
                </div>
            </Link>
            <h1 className="mt-6 text-3xl font-black text-white font-heading uppercase tracking-tighter">
                Portail Numérique
            </h1>
            <p className="mt-2 text-sm text-green-100 font-medium opacity-80 uppercase tracking-widest text-center">
                Mairie de Ziguinchor
            </p>
        </div>

        <div className="bg-white dark:bg-surface-900 rounded-[2.5rem] shadow-[0_20px_60px_rgba(0,0,0,0.4)] overflow-hidden border border-white/20 dark:border-surface-800 animate-fade-in-up relative transition-colors">
          
          {/* Signal visuel Agent */}
          {activeTab === 'agent' && (
              <div className="bg-zig-gold py-3 px-6 flex items-center justify-center gap-3 animate-fade-in transition-colors">
                  <i className="fas fa-user-shield text-zig-green"></i>
                  <span className="text-[10px] font-black text-zig-green uppercase tracking-[0.2em]">Accès Administration Détecté</span>
              </div>
          )}

          <div className="p-8 sm:p-10 transition-colors">
            <form className="space-y-6" onSubmit={handleSubmit}>
              
              {fieldErrors.general && (
                  <div className={`border-l-4 p-4 rounded-r-xl animate-shake bg-red-50 dark:bg-red-900/20 border-red-500`}>
                      <div className="flex items-start">
                          <i className={`fas fa-exclamation-circle text-red-500 mt-0.5`}></i>
                          <p className={`ml-3 text-xs font-bold text-red-700 dark:text-red-400`}>{fieldErrors.general}</p>
                      </div>
                  </div>
              )}

              {activeTab === 'citizen' && isRegistering && (
                  <div className="space-y-5 animate-fade-in">
                      <div className="group">
                          <label className="block text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-2 transition-colors">Nom Complet</label>
                          <input
                                type="text"
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                                className="w-full px-4 py-4 bg-gray-50 dark:bg-surface-800 border border-gray-100 dark:border-surface-700 rounded-2xl text-sm font-bold text-gray-800 dark:text-white focus:bg-white dark:focus:bg-surface-800 focus:ring-4 focus:ring-zig-green/5 focus:border-zig-green dark:focus:border-zig-gold outline-none transition-all"
                                placeholder="Prénom et Nom"
                                required
                          />
                      </div>
                      <div className="group">
                          <label className="block text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-2 transition-colors">Téléphone</label>
                          <input
                                type="tel"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                className="w-full px-4 py-4 bg-gray-50 dark:bg-surface-800 border border-gray-100 dark:border-surface-700 rounded-2xl text-sm font-bold text-gray-800 dark:text-white focus:bg-white dark:focus:bg-surface-800 focus:ring-4 focus:ring-zig-green/5 focus:border-zig-green dark:focus:border-zig-gold outline-none transition-all"
                                placeholder="77 000 00 00"
                                required
                          />
                      </div>
                  </div>
              )}

              {step === 1 && (
                <div className="space-y-5 transition-all">
                  <div className="group">
                    <label className="block text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-2 transition-colors">
                      Adresse Email
                    </label>
                    <div className="relative">
                      <i className={`fas ${activeTab === 'agent' ? 'fa-user-shield text-zig-gold' : 'fa-user text-gray-300 dark:text-gray-600'} absolute left-4 top-1/2 -translate-y-1/2 transition-colors`}></i>
                      <input
                        type="text"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className={`w-full pl-12 pr-4 py-4 bg-gray-50 dark:bg-surface-800 border ${fieldErrors.email ? 'border-red-300 dark:border-red-900' : 'border-gray-100 dark:border-surface-700'} ${activeTab === 'agent' ? 'ring-2 ring-zig-gold/20 border-zig-gold/30' : ''} rounded-2xl text-sm font-bold text-gray-800 dark:text-white focus:bg-white dark:focus:bg-surface-800 focus:ring-4 focus:ring-zig-green/5 focus:border-zig-green dark:focus:border-zig-gold outline-none transition-all`}
                        placeholder="votre@email.com"
                        required
                        disabled={isLocalLoading}
                      />
                    </div>
                  </div>

                  <div className="group animate-fade-in">
                    <div className="flex justify-between items-center mb-2">
                        <label className="block text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest transition-colors">
                            Mot de passe {activeTab === 'agent' && 'Agent'}
                        </label>
                        {!isRegistering && activeTab === 'citizen' && (
                            <button type="button" className="text-[9px] font-bold text-zig-green dark:text-zig-gold hover:underline">Oublié ?</button>
                        )}
                    </div>
                    <div className="relative">
                      <i className={`fas fa-lock absolute left-4 top-1/2 -translate-y-1/2 ${activeTab === 'agent' ? 'text-zig-gold' : 'text-gray-300 dark:text-gray-600'} transition-colors`}></i>
                      <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className={`w-full pl-12 pr-4 py-4 bg-gray-50 dark:bg-surface-800 border ${fieldErrors.password ? 'border-red-300 dark:border-red-900' : 'border-gray-100 dark:border-surface-700'} ${activeTab === 'agent' ? 'ring-2 ring-zig-gold/20 border-zig-gold/30' : ''} rounded-2xl text-sm font-bold text-gray-800 dark:text-white focus:bg-white dark:focus:bg-surface-800 focus:ring-4 focus:ring-zig-green/5 focus:border-zig-green dark:focus:border-zig-gold outline-none transition-all`}
                        placeholder="••••••••"
                        required
                        disabled={isLocalLoading}
                      />
                    </div>
                  </div>
                </div>
              )}

              {step === 2 && activeTab === 'agent' && (
                <div className="space-y-5 animate-fade-in">
                  <div className="bg-zig-gold/10 p-5 rounded-2xl border border-zig-gold/20 text-center transition-colors">
                        <p className="text-[10px] font-black uppercase text-zig-green dark:text-zig-gold tracking-wider mb-1">Double Authentification</p>
                        <p className="text-[11px] text-gray-600 dark:text-gray-400 font-medium italic">Saisissez votre code de sécurité personnel.</p>
                  </div>
                  <div className="group">
                    <label className="block text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-4 text-center transition-colors">Code OTP</label>
                    <input
                      type="text"
                      maxLength={4}
                      value={otp}
                      onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                      className="w-full py-5 bg-gray-50 dark:bg-surface-800 border border-gray-100 dark:border-surface-700 rounded-3xl text-2xl font-black text-center text-zig-green dark:text-zig-gold tracking-[1em] focus:bg-white dark:focus:bg-surface-800 outline-none transition-all shadow-inner border-zig-gold/30 ring-4 ring-zig-gold/5"
                      placeholder="8888"
                      required
                      autoFocus
                    />
                  </div>
                  <button type="button" onClick={() => setStep(1)} className="w-full text-[9px] font-black uppercase text-gray-400 dark:text-gray-500 hover:text-zig-red transition-colors">
                      <i className="fas fa-arrow-left mr-1"></i> Retour au mot de passe
                  </button>
                </div>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isLocalLoading || isGlobalLoading}
                  className={`group relative w-full flex justify-center py-4 px-4 border-b-4 rounded-2xl text-sm font-black uppercase tracking-[0.2em] text-white transition-all transform active:scale-95 shadow-xl disabled:opacity-70 ${
                      activeTab === 'agent' 
                      ? 'bg-zig-green dark:bg-zig-gold border-green-900 dark:border-yellow-700 hover:bg-green-700 dark:hover:bg-yellow-500 dark:text-surface-950' 
                      : 'bg-zig-green border-green-900 hover:bg-green-700'
                  }`}
                >
                  {isLocalLoading || isGlobalLoading ? (
                    <i className="fas fa-circle-notch fa-spin"></i>
                  ) : (
                    <span className="flex items-center gap-2">
                        {activeTab === 'agent' && step === 1 ? 'Vérifier Identité' : (isRegistering ? "Créer compte" : "Se Connecter")}
                        <i className="fas fa-arrow-right text-[10px]"></i>
                    </span>
                  )}
                </button>
              </div>
            </form>

            {activeTab === 'citizen' && (
               <div className="mt-8 pt-8 border-t border-gray-100 dark:border-surface-800 text-center space-y-4 transition-colors">
                  <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">
                      {isRegistering ? "Déjà inscrit ?" : "Nouveau sur le portail ?"}
                  </p>
                  <button 
                      type="button"
                      onClick={() => setIsRegistering(!isRegistering)} 
                      className="w-full py-3 bg-white dark:bg-surface-800 border-2 border-gray-100 dark:border-surface-700 rounded-xl text-[10px] font-black text-zig-green dark:text-zig-gold uppercase tracking-widest hover:bg-zig-green hover:text-white dark:hover:bg-zig-gold dark:hover:text-surface-950 transition-all shadow-sm"
                  >
                    {isRegistering ? "Accéder à la connexion" : "Créer un compte"}
                  </button>
               </div>
            )}
          </div>
        </div>
        
        {/* Rappel de sécurité discret */}
        <div className="mt-8 text-center">
            <p className="text-[9px] text-white/40 font-black uppercase tracking-[0.3em]">
                Système de gestion certifié • Commune de Ziguinchor
            </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
