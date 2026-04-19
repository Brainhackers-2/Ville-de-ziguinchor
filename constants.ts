
import { NavItem, NewsItem, EventItem, ServiceItem, DocumentItem, TeamMember, Procedure, Partner, Project } from './types';

export const NAVIGATION: NavItem[] = [
  { label: 'Accueil', path: '/' },
  { label: 'La Mairie', path: '/commune' },
  { label: 'Services', path: '/services' },
  { label: 'Démarches', path: '/demarches' },
  { label: 'Projets', path: '/projets' },
  { label: 'Actualités', path: '/actualites' },
  { label: 'Documents', path: '/documents' },
  { label: 'Contact', path: '/contact' },
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Aménagement des Parcs et Jardins",
    category: "Environnement",
    status: "En étude",
    description: "Nouveau programme d'embellissement urbain et création d'espaces verts.",
    budget: "50 Millions FCFA",
    imageUrl: "https://media-cdn.tripadvisor.com/media/photo-s/0b/f2/72/d1/jardin-de-l-alliance.jpg",
    impact: "Amélioration de la qualité de l'air et du cadre de vie."
  },
  {
    id: 2,
    title: "Construction de centres sportifs et stades",
    category: "Infrastructure",
    status: "En cours",
    description: "Investissement majeur dans les infrastructures de jeunesse (Stades et centres de proximité).",
    budget: "400 Millions FCFA",
    imageUrl: "https://wiwsport.com/wp-content/uploads/2024/09/Stade-Aline-Sitoe-Diatta.jpg",
    impact: "Promotion du sport pour 15 000 jeunes de la commune."
  },
  {
    id: 3,
    title: "Extension des réseaux d'eau et d'électricité",
    category: "Infrastructure",
    status: "En cours",
    description: "Élargissement de l'accès aux services de base dans les quartiers périphériques.",
    budget: "185 Millions FCFA",
    imageUrl: "https://pbs.twimg.com/media/E4pB6C-XEAATHeI?format=jpg&name=medium",
    impact: "Accès garanti pour 3000 nouveaux foyers."
  },
  {
    id: 4,
    title: "Réhabilitation des Halles et Marchés",
    category: "Infrastructure",
    status: "En cours",
    description: "Grosses réparations et modernisation des infrastructures marchandes communales.",
    budget: "250 Millions FCFA",
    imageUrl: "https://aps.sn/wp-content/uploads/2025/10/micsune.webp",
    impact: "Soutien direct au commerce local et à l'économie de proximité."
  },
  {
    id: 5,
    title: "Équipements Sanitaires et Scolaires",
    category: "Social",
    status: "En étude",
    description: "Construction de classes et de logements pour les médecins résidents.",
    budget: "409 Millions FCFA",
    imageUrl: "https://aps.sn/wp-content/uploads/2025/03/Dimbaya1-1440x960.jpg",
    impact: "Amélioration des ratios santé/éducation par habitant."
  }
];

export const LATEST_NEWS: NewsItem[] = [
  {
    id: 18,
    title: "Visite de courtoisie chez l’Imam Ratib de Ziguinchor",
    date: "12 Novembre 2023",
    category: "Religion",
    excerpt: "Le Maire Djibril Sonko a rendu une visite de courtoisie à l'Imam Ratib pour discuter de la paix sociale et du développement de la cité.",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTisyH0Q6UMXQBxXTECL97RH2-PVKf3eUJxSA&s"
  },
  {
    id: 17,
    title: "Une cérémonie de remise officielle de matériels didactiques d'éducation physique et sportive.",
    date: "10 Novembre 2023",
    category: "Éducation",
    excerpt: "Une cérémonie solennelle pour renforcer les équipements sportifs dans les écoles de la commune.",
    imageUrl: "https://aps.sn/wp-content/uploads/2025/06/bbb-2.webp"
  },
  {
    id: 16,
    title: "la cérémonie solennelle d'ordination épiscopale de Monseigneur Jean-Baptiste Valter Manga",
    date: "08 Novembre 2023",
    category: "Culture",
    excerpt: "La ville a vibré au rythme de la cérémonie d'ordination, marquant un moment fort pour la communauté catholique.",
    imageUrl: "https://fidespost.org/wp-content/uploads/2024/11/IMG-20241124-WA0024.jpg"
  },
  {
    id: 15,
    title: "PROJET D’ACCOMPAGNEMENT DES DEPLACES DE RETOUR EN CASAMANCE",
    date: "05 Novembre 2023",
    category: "Social",
    excerpt: "Lancement du programme spécial pour le retour et la réinsertion des populations déplacées.",
    imageUrl: "https://aps.sn/wp-content/uploads/2025/03/mortallatinedeux.webp"
  },
  {
    id: 14,
    title: "Démarrage des Travaux de Réhabilitation du Réseau d’éclairage public à Ziguinchor",
    date: "04 Novembre 2023",
    category: "Infrastructure",
    excerpt: "Démarrage des travaux pour sécuriser et illuminer les axes principaux de la ville.",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQfcxNzJhPK1wS2ZF3WtUW2NUjdVZKLHDi2-w&s"
  },
  {
    id: 13,
    title: "Le Maire et sa forte délégation en visite d'évaluation des travaux",
    date: "03 Novembre 2023",
    category: "Infrastructure",
    excerpt: "Inspection des chantiers en cours pour s'assurer du respect des délais et de la qualité des ouvrages.",
    imageUrl: "https://uasz.sn/wp-content/uploads/2025/11/IMG_0034-scaled.jpg"
  },
  {
    id: 12,
    title: "JOURNEE DE SELECTION DES BOURSES DU PROJET \"NANU YAATAL\" A ZIGUINCHOR",
    date: "02 Novembre 2023",
    category: "Éducation",
    excerpt: "Journée décisive pour l'avenir des jeunes bénéficiaires des bourses d'études communales.",
    imageUrl: "https://i.ytimg.com/vi/la_5JsxUj_c/hq720.jpg?sqp=-oaymwE7CK4FEIIDSFryq4qpAy0IARUAAAAAGAElAADIQj0AgKJD8AEB-AH-CYAC0AWKAgwIABABGGUgUihMMA8=&rs=AOn4CLDBUg8eclOIf8NAUp01AHuLwaEUdg"
  },
  {
    id: 11,
    title: "LA RELANCE DES ACTIVITES DE PROMOVILLES",
    date: "01 Novembre 2023",
    category: "Infrastructure",
    excerpt: "Nouveau souffle pour le programme de modernisation des villes dans notre commune.",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUmeZIypA2pp8Mcpz9nEvBthMmMLwTWig74Q&s"
  },
  {
    id: 10,
    title: "Formation d’intégration des agents des collectivités territoriales",
    date: "31 Octobre 2023",
    category: "Administration",
    excerpt: "Renforcement de capacités pour les nouveaux agents de la collectivité territoriale.",
    imageUrl: "https://cnfplf.gouv.sn/wp-content/uploads/2025/08/14.jpg"
  },
  {
    id: 9,
    title: "Ziguinchor rend hommage aux soldats tombés pour la Nation",
    date: "31 Octobre 2023",
    category: "Hommage",
    excerpt: "La commune de Ziguinchor célèbre la mémoire de ses héros à l'occasion de la Toussaint.",
    imageUrl: "https://i.ytimg.com/vi/V1nomQXgA0A/maxresdefault.jpg"
  },
  {
    id: 8,
    title: "Commémoration du 23e anniversaire du naufrage du bateau « Le Joola »",
    date: "30 Octobre 2023",
    category: "Commémoration",
    excerpt: "Un moment de recueillement national pour se souvenir des victimes du naufrage.",
    imageUrl: "https://lequotidien.sn/wp-content/uploads/2024/08/Memorial-musee-Le-Joola.jpg"
  },
  {
    id: 4,
    title: "Inauguration du marché de Tilène",
    date: "30 Octobre 2023",
    category: "Infrastructure",
    excerpt: "Le Maire Djibril Sonko a officiellement inauguré le nouveau marché de Tilène, un hub économique moderne.",
    imageUrl: "https://www.dakaractu.com/photo/art/grande/91477341-64300626.jpg?v=1759407524"
  },
  {
    id: 7,
    title: "Renforcement de la coopération entre Ziguinchor et Kanifing",
    date: "29 Octobre 2023",
    category: "Coopération",
    excerpt: "Signature d'accords stratégiques pour le renforcement des liens entre nos deux cités.",
    imageUrl: "https://optipork.com/wp-content/uploads/2016/01/ol.jpg"
  },
  {
    id: 6,
    title: "Audience avec l’Association des Jakartamans de Ziguinchor",
    date: "28 Octobre 2023",
    category: "Transport",
    excerpt: "Audience avec l'association pour organiser le secteur du transport par taxi-moto.",
    imageUrl: "https://www.autre-avenir.com/media/4225/big/jakartaman-senegal.jpg"
  },
  {
    id: 5,
    title: "Modou Fall, communément appelé « l’homme plastique »",
    date: "27 Octobre 2023",
    category: "Environnement",
    excerpt: "Sensibilisation sur la pollution plastique avec l'ambassadeur de la cause au Sénégal.",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLMUdocoK1WKJX12VK-ZUBg6e-aQcmIHrlpA&s"
  },
  {
    id: 1,
    title: "Budget 2025 : 5,1 Milliards pour le développement",
    date: "25 Octobre 2023",
    category: "Finances",
    excerpt: "La mairie de Ziguinchor valide son budget de gestion 2025, marqué par une hausse record des investissements.",
    imageUrl: "https://wiwsport.com/wp-content/uploads/2024/09/Stade-Aline-Sitoe-Diatta.jpg"
  }
];

export const UPCOMING_EVENTS: EventItem[] = [
  {
    id: 1,
    title: "Session Budgétaire Publique",
    date: "15 Novembre 2023",
    location: "Hôtel de Ville",
    description: "Présentation détaillée des recettes de fonctionnement et du plan d'investissement 2025."
  },
  {
    id: 2,
    title: "Inauguration stade de quartier",
    date: "20 Décembre 2023",
    location: "Zone 4",
    description: "Livraison des premiers équipements sportifs financés par le budget d'investissement."
  }
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'etat-civil',
    title: 'État Civil',
    icon: 'fa-id-card',
    description: 'Service d\'expédition des actes. Tarif réglementé : 200 FCFA (Expédition) / 500 FCFA (Légalisation).',
    features: ['Extraits de naissance', 'Actes de mariage', 'Bulletins de décès', 'Légalisation de documents']
  },
  {
    id: 'etat-domanial',
    title: 'Urbanisme & Domanial',
    icon: 'fa-city',
    description: 'Frais de bornage et permis de stationnement. Gestion des propriétés locales.',
    features: ['Permis de construire', 'Droits de place', 'Bornage', 'Occupation domaine public']
  },
  {
    id: 'hygiene',
    title: 'Hygiène & Nettoiement',
    icon: 'fa-trash-alt',
    description: 'Taxe d\'enlèvement des ordures ménagères pour une ville propre.',
    features: ['Collecte des déchets', 'Service des pompes funèbres', 'Salubrité publique']
  }
];

export const PARTNERS: Partner[] = [
  { 
    id: 4, 
    name: "Commission Européenne", 
    logoUrl: "https://thumbs.dreamstime.com/b/europ%C3%A9en-de-commission-41969352.jpg", 
    coverImage: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop",
    websiteUrl: "https://commission.europa.eu/index_fr" 
  },
  { 
    id: 5, 
    name: "Université Assane Seck de Ziguinchor", 
    logoUrl: "https://edukiya.com/wp-content/uploads/2020/11/Universite-Assane-SECK-de-Ziguinchor-UDZ-Senegal.jpg", 
    coverImage: "https://images.unsplash.com/photo-1541339907198-e08756ebafe1?q=80&w=800&auto=format&fit=crop",
    websiteUrl: "https://uasz.sn" 
  },
  { 
    id: 6, 
    name: "Ville de Bouaké", 
    logoUrl: "https://oidp-afrique.org/oidpdisque/2021/12/logo.jpg", 
    coverImage: "https://images.unsplash.com/photo-1523050853063-bd388f85e7df?q=80&w=800&auto=format&fit=crop",
    websiteUrl: "https://mairiedebouake.ci" 
  },
  { 
    id: 7, 
    name: "Federation Dimbaya", 
    logoUrl: "https://tse3.mm.bing.net/th/id/OIP.vuhX9U8iSI2LCWPFMN0oRwHaEm?rs=1&pid=ImgDetMain&o=7&rm=3", 
    coverImage: "https://images.unsplash.com/photo-1509099836639-18ba1795216d?q=80&w=800&auto=format&fit=crop",
    websiteUrl: "https://www.facebook.com/profile.php?id=100064847312127" 
  },
  { 
    id: 8, 
    name: "Ville de Saint Maur", 
    logoUrl: "https://levieuxsaintmaur.fr/images/logos/ville-saint-maur-des-fosses.png", 
    coverImage: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?q=80&w=800&auto=format&fit=crop",
    websiteUrl: "https://www.saint-maur.com/" 
  },
  { 
    id: 1, 
    name: "Trésor Public - GFIL", 
    logoUrl: "https://www.sentresor.org/app/themes/sentresor/dist/images/tresor-public-senegal-logo.png", 
    coverImage: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=800&auto=format&fit=crop",
    websiteUrl: "https://www.sec.gouv.sn/" 
  },
  { 
    id: 2, 
    name: "Direction Générale des Impôts", 
    logoUrl: "https://tse2.mm.bing.net/th/id/OIP.m0xJmbcwzThIAyQ3k-EAgwAAAA?rs=1&pid=ImgDetMain&o=7&rm=3", 
    coverImage: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop",
    websiteUrl: "https://www.dgi.sn/" 
  },
  { 
    id: 3, 
    name: "Banque Mondiale - PACASEN", 
    logoUrl: "https://isfq.ca/wp-content/uploads/2016/10/logo-banque-mondiale-300x225.jpg", 
    coverImage: "https://aps.sn/wp-content/uploads/2025/10/micsune.webp",
    websiteUrl: "https://www.worldbank.org/" 
  }
];

export const PROCEDURES: Procedure[] = [
  {
    title: "Extrait de Naissance",
    description: "Expédition d'acte d'état civil numérisé ou copie littérale.",
    requirements: ["Numéro de registre (Acte)", "Année de l'acte", "Prénoms & Nom de l'intéressé", "Timbre fiscal de 200 FCFA"],
    cost: "200 FCFA",
    delay: "Immédiat"
  },
  {
    title: "Extrait de Mariage",
    description: "Preuve officielle d'union civile enregistrée à la mairie.",
    requirements: ["Numéro du registre de mariage", "Année de célébration", "Nom des deux époux", "Timbre fiscal"],
    cost: "200 FCFA",
    delay: "Immédiat"
  },
  {
    title: "Extrait de Décès",
    description: "Acte de décès officiel pour les démarches de succession.",
    requirements: ["Numéro de registre de décès", "Année du décès", "Nom du défunt", "Certificat de genre de mort"],
    cost: "200 FCFA",
    delay: "Immédiat"
  },
  {
    title: "Certificat de Résidence",
    description: "Attestation officielle prouvant votre domiciliation dans la commune.",
    requirements: ["Numéro de CNI / Passeport", "Adresse exacte", "Justificatif (Eau/Elec)", "Timbre de 500 FCFA"],
    cost: "500 FCFA",
    delay: "24 Heures"
  },
  {
    title: "Certificat de Domicile",
    description: "Attestation de domicile requise pour diverses démarches administratives.",
    requirements: ["Numéro de CNI", "Adresse du domicile actuel", "Quittance de loyer ou titre de propriété"],
    cost: "500 FCFA",
    delay: "24 Heures"
  },
  {
    title: "Permis de Construire",
    description: "Autorisation légale obligatoire pour tous travaux de construction ou rénovation.",
    requirements: ["Numéro du Titre Foncier", "Plan de masse & situation", "Devis descriptif", "Surface totale (m²)"],
    cost: "Variable",
    delay: "15 à 30 jours"
  },
  {
    title: "Certificat d'Urbanisme",
    description: "Document informant sur les règles d'urbanisme applicables à un terrain.",
    requirements: ["Numéro de parcelle", "Localisation précise", "Plan de situation", "Usage prévu"],
    cost: "Gratuit",
    delay: "15 jours"
  },
  {
    title: "Occupation Domaine Public",
    description: "Autorisation temporaire pour travaux, terrasse, ou pose d'échafaudage.",
    requirements: ["Nature de l'occupation", "Surface sollicitée (m²)", "Durée souhaitée", "Plan de situation"],
    cost: "Tarif municipal",
    delay: "7 jours"
  },
  {
    title: "Légalisation",
    description: "Certification de conformité de documents par rapport à l'original.",
    requirements: ["Original du document", "Copie", "CNI"],
    cost: "500 FCFA",
    delay: "Immédiat"
  }
];

export const DOCUMENTS: DocumentItem[] = [
  { id: 1, title: "Rapport Préparation Budget Gestion 2025", type: "PDF", size: "4.8 MB", date: "24/10/2023" },
  { id: 2, title: "Fiche Recettes de Fonctionnement 2025", type: "PDF", size: "1.2 MB", date: "24/10/2023" },
  { id: 3, title: "Plan d'Investissement Local 2025", type: "PDF", size: "2.1 MB", date: "24/10/2023" },
];

export const TEAM: TeamMember[] = [
  { name: "M. Djibril Sonko", role: "Maire de Ziguinchor" },
  { name: "Aida Bodian", role: "1ere Adjointe chargée de l'Éducation" },
  { name: "Oulimata Sidibé", role: "3e Adjointe chargée du Social" },
  { name: "Alassane Diedhiou", role: "4e Adjoint chargé de la Santé" },
];
