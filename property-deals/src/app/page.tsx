'use client';

import { useState, useEffect, useRef, createContext, useContext } from 'react';
import { 
  Search, ChevronDown, Bed, Bath, Square, Heart, 
  Play, Maximize, RotateCw, Calculator, DollarSign, 
  Percent, Calendar, MapPin, Phone, Mail, Clock, Send,
  Menu, X, ArrowRight, Star, Award, Shield, Users,
  Building2, Sparkles, Pause, Filter, XCircle,
  LayoutGrid, List, ChevronLeft, ChevronRight,
  User, LogIn, LogOut, Sun, Moon, Globe, Plus,
  Edit, Trash2, Bookmark, Share2, MessageCircle
} from 'lucide-react';

// ========== CONTEXT FOR AUTH & THEME ==========
// Auth Context
interface AuthContextType {
  user: any | null;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  register: (name: string, email: string, password: string) => boolean;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

// Theme Context
interface ThemeContextType {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | null>(null);

// Language Context
interface LanguageContextType {
  language: string;
  setLanguage: (lang: string) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | null>(null);

// ========== TRANSLATIONS ==========
const translations: Record<string, Record<string, string>> = {
  en: {
    'nav.properties': 'Properties',
    'nav.tour': 'Virtual Tour',
    'nav.agents': 'Agents',
    'nav.calculator': 'Calculator',
    'nav.contact': 'Contact',
    'nav.book': 'Book a Viewing',
    'nav.login': 'Login',
    'nav.logout': 'Logout',
    'nav.register': 'Register',
    'hero.title': 'Discover Your',
    'hero.subtitle': 'Dream Estate',
    'hero.desc': 'Experience unparalleled luxury with our curated collection of premium properties designed for the discerning few.',
    'hero.search': 'Search by location, property type...',
    'hero.searchBtn': 'Search Now',
    'hero.properties': 'Luxury Properties',
    'hero.clients': 'Happy Clients',
    'hero.countries': 'Countries',
    'properties.title': 'Browse Our',
    'properties.subtitle': 'Collection',
    'properties.count': 'luxury properties available',
    'properties.search': 'Search properties...',
    'properties.filters': 'Filters',
    'properties.clear': 'Clear Filters',
    'properties.found': 'properties found',
    'properties.noResults': 'No Properties Found',
    'properties.adjust': 'Try adjusting your filters',
    'properties.allTypes': 'All Types',
    'properties.any': 'Any',
    'properties.beds': 'Beds',
    'properties.baths': 'Baths',
    'properties.sqft': 'Sqft',
    'properties.viewDetails': 'View Details',
    'properties.featured': 'Featured',
    'properties.newest': 'Newest',
    'properties.priceLow': 'Price: Low to High',
    'properties.priceHigh': 'Price: High to Low',
    'properties.mostBeds': 'Most Beds',
    'properties.largestSqft': 'Largest Sqft',
    'tour.title': 'Explore Properties in',
    'tour.subtitle': '3D Immersion',
    'tour.desc': 'Take a virtual tour of our premium properties from anywhere in the world.',
    'tour.views': '360° Interactive Views',
    'tour.measurements': 'Precise Room Measurements',
    'tour.lighting': 'Day/Night Lighting Simulation',
    'tour.start': 'Start Virtual Tour',
    'tour.pause': 'Pause Tour',
    'tour.live': 'Live Tour',
    'tour.paused': 'Paused',
    'tour.interactive': '3D Interactive',
    'agents.title': 'Meet Our',
    'agents.subtitle': 'Luxury Agents',
    'agents.desc': 'Industry veterans dedicated to finding you the perfect property',
    'agents.experience': 'Years Experience',
    'agents.reviews': 'reviews',
    'agents.call': 'Call',
    'agents.email': 'Email',
    'calculator.title': 'Mortgage',
    'calculator.subtitle': 'Calculator',
    'calculator.desc': 'Plan your investment with our comprehensive mortgage calculator.',
    'calculator.monthly': 'Monthly Payment',
    'calculator.interest': 'Total Interest',
    'calculator.why': 'Why Choose Us?',
    'calculator.rates': 'Competitive rates',
    'calculator.flexible': 'Flexible payment options',
    'calculator.expert': 'Expert financial advisors',
    'calculator.price': 'Property Price',
    'calculator.down': 'Down Payment',
    'calculator.rate': 'Interest Rate',
    'calculator.term': 'Loan Term',
    'calculator.calculate': 'Calculate Affordability',
    'contact.title': "Let's Find Your",
    'contact.subtitle': 'Dream Home',
    'contact.desc': 'Our team of luxury real estate experts is ready to assist you',
    'contact.info': 'Contact Information',
    'contact.address': 'Address',
    'contact.phone': 'Phone',
    'contact.email': 'Email',
    'contact.hours': 'Working Hours',
    'contact.follow': 'Follow Us',
    'contact.name': 'Full Name',
    'contact.emailPlaceholder': 'john@example.com',
    'contact.phonePlaceholder': '+1 (555) 000-0000',
    'contact.message': 'Message',
    'contact.placeholder': 'Tell us about your dream property...',
    'contact.send': 'Send Message',
    'contact.sent': 'Message Sent! ✨',
    'footer.rights': 'All rights reserved',
    'footer.built': 'Built with',
    'blog.title': 'Real Estate',
    'blog.subtitle': 'Insights',
    'blog.desc': 'Expert advice, market trends, and luxury living tips',
    'blog.readMore': 'Read More',
    'wishlist.title': 'Your',
    'wishlist.subtitle': 'Wishlist',
    'wishlist.empty': 'Your wishlist is empty',
    'wishlist.start': 'Start exploring properties and save your favorites!',
    'wishlist.remove': 'Remove from Wishlist',
    'wishlist.added': 'Added to Wishlist',
    'auth.login': 'Login',
    'auth.register': 'Register',
    'auth.email': 'Email',
    'auth.password': 'Password',
    'auth.name': 'Full Name',
    'auth.loginBtn': 'Sign In',
    'auth.registerBtn': 'Create Account',
    'auth.or': 'or',
    'auth.noAccount': "Don't have an account?",
    'auth.hasAccount': 'Already have an account?',
    'auth.success': 'Success!',
    'auth.welcome': 'Welcome back!',
    'auth.error': 'Invalid credentials',
    'darkMode.toggle': 'Toggle Dark Mode'
  },
  es: {
    'nav.properties': 'Propiedades',
    'nav.tour': 'Tour Virtual',
    'nav.agents': 'Agentes',
    'nav.calculator': 'Calculadora',
    'nav.contact': 'Contacto',
    'nav.book': 'Reservar Visita',
    'nav.login': 'Iniciar Sesión',
    'nav.logout': 'Cerrar Sesión',
    'nav.register': 'Registrarse',
    'hero.title': 'Descubre Tu',
    'hero.subtitle': 'Propiedad Soñada',
    'hero.desc': 'Experimenta un lujo sin igual con nuestra colección curada de propiedades premium diseñadas para los más exigentes.',
    'hero.search': 'Buscar por ubicación, tipo de propiedad...',
    'hero.searchBtn': 'Buscar Ahora',
    'hero.properties': 'Propiedades de Lujo',
    'hero.clients': 'Clientes Satisfechos',
    'hero.countries': 'Países',
    'properties.title': 'Explora Nuestra',
    'properties.subtitle': 'Colección',
    'properties.count': 'propiedades de lujo disponibles',
    'properties.search': 'Buscar propiedades...',
    'properties.filters': 'Filtros',
    'properties.clear': 'Limpiar Filtros',
    'properties.found': 'propiedades encontradas',
    'properties.noResults': 'No se Encontraron Propiedades',
    'properties.adjust': 'Intenta ajustar tus filtros',
    'properties.allTypes': 'Todos los Tipos',
    'properties.any': 'Cualquiera',
    'properties.beds': 'Habitaciones',
    'properties.baths': 'Baños',
    'properties.sqft': 'Pies²',
    'properties.viewDetails': 'Ver Detalles',
    'properties.featured': 'Destacado',
    'properties.newest': 'Más Nuevo',
    'properties.priceLow': 'Precio: Menor a Mayor',
    'properties.priceHigh': 'Precio: Mayor a Menor',
    'properties.mostBeds': 'Más Habitaciones',
    'properties.largestSqft': 'Mayor Tamaño',
    'tour.title': 'Explora Propiedades en',
    'tour.subtitle': 'Inmersión 3D',
    'tour.desc': 'Realiza un tour virtual de nuestras propiedades premium desde cualquier lugar del mundo.',
    'tour.views': 'Vistas Interactivas 360°',
    'tour.measurements': 'Medidas Precisas de Habitaciones',
    'tour.lighting': 'Simulación de Luz Día/Noche',
    'tour.start': 'Iniciar Tour Virtual',
    'tour.pause': 'Pausar Tour',
    'tour.live': 'Tour en Vivo',
    'tour.paused': 'Pausado',
    'tour.interactive': '3D Interactivo',
    'agents.title': 'Conoce a Nuestros',
    'agents.subtitle': 'Agentes de Lujo',
    'agents.desc': 'Veteranos de la industria dedicados a encontrar la propiedad perfecta para ti',
    'agents.experience': 'Años de Experiencia',
    'agents.reviews': 'reseñas',
    'agents.call': 'Llamar',
    'agents.email': 'Correo',
    'calculator.title': 'Hipoteca',
    'calculator.subtitle': 'Calculadora',
    'calculator.desc': 'Planifica tu inversión con nuestra calculadora hipotecaria integral.',
    'calculator.monthly': 'Pago Mensual',
    'calculator.interest': 'Interés Total',
    'calculator.why': '¿Por Qué Elegirnos?',
    'calculator.rates': 'Tarifas competitivas',
    'calculator.flexible': 'Opciones de pago flexibles',
    'calculator.expert': 'Asesores financieros expertos',
    'calculator.price': 'Precio de la Propiedad',
    'calculator.down': 'Pago Inicial',
    'calculator.rate': 'Tasa de Interés',
    'calculator.term': 'Plazo del Préstamo',
    'calculator.calculate': 'Calcular Asequibilidad',
    'contact.title': 'Encontremos Tu',
    'contact.subtitle': 'Hogar Soñado',
    'contact.desc': 'Nuestro equipo de expertos en bienes raíces de lujo está listo para ayudarte',
    'contact.info': 'Información de Contacto',
    'contact.address': 'Dirección',
    'contact.phone': 'Teléfono',
    'contact.email': 'Correo',
    'contact.hours': 'Horario de Atención',
    'contact.follow': 'Síguenos',
    'contact.name': 'Nombre Completo',
    'contact.emailPlaceholder': 'juan@ejemplo.com',
    'contact.phonePlaceholder': '+1 (555) 000-0000',
    'contact.message': 'Mensaje',
    'contact.placeholder': 'Cuéntanos sobre tu propiedad soñada...',
    'contact.send': 'Enviar Mensaje',
    'contact.sent': '¡Mensaje Enviado! ✨',
    'footer.rights': 'Todos los derechos reservados',
    'footer.built': 'Construido con',
    'blog.title': 'Bienes Raíces',
    'blog.subtitle': 'Perspectivas',
    'blog.desc': 'Consejos de expertos, tendencias del mercado y consejos de vida de lujo',
    'blog.readMore': 'Leer Más',
    'wishlist.title': 'Tu',
    'wishlist.subtitle': 'Lista de Deseos',
    'wishlist.empty': 'Tu lista de deseos está vacía',
    'wishlist.start': '¡Comienza a explorar propiedades y guarda tus favoritas!',
    'wishlist.remove': 'Eliminar de la Lista de Deseos',
    'wishlist.added': 'Añadido a la Lista de Deseos',
    'auth.login': 'Iniciar Sesión',
    'auth.register': 'Registrarse',
    'auth.email': 'Correo',
    'auth.password': 'Contraseña',
    'auth.name': 'Nombre Completo',
    'auth.loginBtn': 'Iniciar Sesión',
    'auth.registerBtn': 'Crear Cuenta',
    'auth.or': 'o',
    'auth.noAccount': '¿No tienes una cuenta?',
    'auth.hasAccount': '¿Ya tienes una cuenta?',
    'auth.success': '¡Éxito!',
    'auth.welcome': '¡Bienvenido de nuevo!',
    'auth.error': 'Credenciales inválidas',
    'darkMode.toggle': 'Cambiar Modo Oscuro'
  },
  fr: {
    'nav.properties': 'Propriétés',
    'nav.tour': 'Visite Virtuelle',
    'nav.agents': 'Agents',
    'nav.calculator': 'Calculatrice',
    'nav.contact': 'Contact',
    'nav.book': 'Réserver une Visite',
    'nav.login': 'Se Connecter',
    'nav.logout': 'Se Déconnecter',
    'nav.register': "S'inscrire",
    'hero.title': 'Découvrez Votre',
    'hero.subtitle': 'Domaine de Rêve',
    'hero.desc': 'Découvrez un luxe inégalé avec notre collection organisée de propriétés premium conçues pour les connaisseurs.',
    'hero.search': 'Rechercher par emplacement, type de propriété...',
    'hero.searchBtn': 'Rechercher',
    'hero.properties': 'Propriétés de Luxe',
    'hero.clients': 'Clients Satisfaits',
    'hero.countries': 'Pays',
    'properties.title': 'Parcourez Notre',
    'properties.subtitle': 'Collection',
    'properties.count': 'propriétés de luxe disponibles',
    'properties.search': 'Rechercher des propriétés...',
    'properties.filters': 'Filtres',
    'properties.clear': 'Effacer les Filtres',
    'properties.found': 'propriétés trouvées',
    'properties.noResults': 'Aucune Propriété Trouvée',
    'properties.adjust': 'Essayez d\'ajuster vos filtres',
    'properties.allTypes': 'Tous les Types',
    'properties.any': 'N\'importe',
    'properties.beds': 'Chambres',
    'properties.baths': 'Salles de Bain',
    'properties.sqft': 'Pieds²',
    'properties.viewDetails': 'Voir les Détails',
    'properties.featured': 'En Vedette',
    'properties.newest': 'Plus Récent',
    'properties.priceLow': 'Prix: Croissant',
    'properties.priceHigh': 'Prix: Décroissant',
    'properties.mostBeds': 'Plus de Chambres',
    'properties.largestSqft': 'Plus Grande Surface',
    'tour.title': 'Explorez les Propriétés en',
    'tour.subtitle': 'Immersion 3D',
    'tour.desc': 'Faites une visite virtuelle de nos propriétés premium de n\'importe où dans le monde.',
    'tour.views': 'Vues Interactives 360°',
    'tour.measurements': 'Mesures Précises des Pièces',
    'tour.lighting': 'Simulation d\'Éclairage Jour/Nuit',
    'tour.start': 'Démarrer la Visite Virtuelle',
    'tour.pause': 'Pause',
    'tour.live': 'Visite en Direct',
    'tour.paused': 'En Pause',
    'tour.interactive': '3D Interactif',
    'agents.title': 'Rencontrez Nos',
    'agents.subtitle': 'Agents de Luxe',
    'agents.desc': 'Des vétérans de l\'industrie dédiés à vous trouver la propriété parfaite',
    'agents.experience': 'Ans d\'Expérience',
    'agents.reviews': 'avis',
    'agents.call': 'Appeler',
    'agents.email': 'E-mail',
    'calculator.title': 'Hypothèque',
    'calculator.subtitle': 'Calculatrice',
    'calculator.desc': 'Planifiez votre investissement avec notre calculatrice hypothécaire complète.',
    'calculator.monthly': 'Paiement Mensuel',
    'calculator.interest': 'Intérêt Total',
    'calculator.why': 'Pourquoi Nous Choisir?',
    'calculator.rates': 'Taux compétitifs',
    'calculator.flexible': 'Options de paiement flexibles',
    'calculator.expert': 'Conseillers financiers experts',
    'calculator.price': 'Prix de la Propriété',
    'calculator.down': 'Acompte',
    'calculator.rate': "Taux d'Intérêt",
    'calculator.term': 'Durée du Prêt',
    'calculator.calculate': 'Calculer l\'Abordabilité',
    'contact.title': 'Trouvons Votre',
    'contact.subtitle': 'Maison de Rêve',
    'contact.desc': 'Notre équipe d\'experts en immobilier de luxe est prête à vous assister',
    'contact.info': 'Coordonnées',
    'contact.address': 'Adresse',
    'contact.phone': 'Téléphone',
    'contact.email': 'E-mail',
    'contact.hours': 'Heures d\'Ouverture',
    'contact.follow': 'Suivez-Nous',
    'contact.name': 'Nom Complet',
    'contact.emailPlaceholder': 'jean@exemple.com',
    'contact.phonePlaceholder': '+1 (555) 000-0000',
    'contact.message': 'Message',
    'contact.placeholder': 'Parlez-nous de votre propriété de rêve...',
    'contact.send': 'Envoyer le Message',
    'contact.sent': 'Message Envoyé ! ✨',
    'footer.rights': 'Tous droits réservés',
    'footer.built': 'Construit avec',
    'blog.title': 'Immobilier',
    'blog.subtitle': 'Perspectives',
    'blog.desc': 'Conseils d\'experts, tendances du marché et conseils de vie de luxe',
    'blog.readMore': 'Lire Plus',
    'wishlist.title': 'Votre',
    'wishlist.subtitle': 'Liste de Souhaits',
    'wishlist.empty': 'Votre liste de souhaits est vide',
    'wishlist.start': 'Commencez à explorer les propriétés et enregistrez vos favoris !',
    'wishlist.remove': 'Retirer de la Liste de Souhaits',
    'wishlist.added': 'Ajouté à la Liste de Souhaits',
    'auth.login': 'Se Connecter',
    'auth.register': "S'inscrire",
    'auth.email': 'E-mail',
    'auth.password': 'Mot de Passe',
    'auth.name': 'Nom Complet',
    'auth.loginBtn': 'Se Connecter',
    'auth.registerBtn': 'Créer un Compte',
    'auth.or': 'ou',
    'auth.noAccount': 'Vous n\'avez pas de compte ?',
    'auth.hasAccount': 'Vous avez déjà un compte ?',
    'auth.success': 'Succès !',
    'auth.welcome': 'Bon retour !',
    'auth.error': 'Identifiants invalides',
    'darkMode.toggle': 'Basculer le Mode Sombre'
  }
};

// ========== BLOG DATA ==========
const blogPosts = [
  {
    id: 1,
    title: 'Top 10 Luxury Real Estate Trends in 2024',
    excerpt: 'Discover the latest trends shaping the luxury real estate market, from smart home technology to sustainable living.',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800',
    date: '2024-01-15',
    category: 'Market Trends',
    author: 'Isabella Martinez',
    readTime: '5 min read'
  },
  {
    id: 2,
    title: 'Why Location Matters: The Golden Rule of Real Estate',
    excerpt: 'Understanding the importance of location in real estate investing and how to choose the right neighborhood.',
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800',
    date: '2024-01-10',
    category: 'Investment',
    author: 'James Anderson',
    readTime: '4 min read'
  },
  {
    id: 3,
    title: 'Sustainable Luxury: Eco-Friendly Mansions',
    excerpt: 'How luxury properties are embracing sustainability with green building practices and eco-friendly features.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
    date: '2024-01-05',
    category: 'Sustainability',
    author: 'Sophia Chen',
    readTime: '6 min read'
  }
];

// ========== PROPERTIES DATA ==========
const allPropertiesData = [
  {
    id: 1,
    title: 'Oceanfront Villa',
    location: 'Malibu, California',
    price: 12000000,
    beds: 6,
    baths: 8,
    sqft: 8500,
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800',
    type: 'Villa',
    featured: true,
    yearBuilt: 2020,
    description: 'Stunning oceanfront villa with panoramic views and private beach access.',
    lat: 34.0259,
    lng: -118.7798
  },
  {
    id: 2,
    title: 'Sky Penthouse',
    location: 'Manhattan, New York',
    price: 8500000,
    beds: 4,
    baths: 5,
    sqft: 4800,
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800',
    type: 'Penthouse',
    featured: true,
    yearBuilt: 2019,
    description: 'Luxurious penthouse with 360-degree city views and private rooftop terrace.',
    lat: 40.7128,
    lng: -74.0060
  },
  {
    id: 3,
    title: 'Country Estate',
    location: 'Cotswolds, UK',
    price: 6500000,
    beds: 5,
    baths: 6,
    sqft: 7200,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
    type: 'Estate',
    featured: true,
    yearBuilt: 2018,
    description: 'Elegant country estate with sprawling gardens and historic charm.',
    lat: 51.8900,
    lng: -1.7930
  },
  {
    id: 4,
    title: 'Modern Mansion',
    location: 'Beverly Hills, CA',
    price: 15000000,
    beds: 7,
    baths: 9,
    sqft: 12000,
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800',
    type: 'Mansion',
    featured: false,
    yearBuilt: 2021,
    description: 'Contemporary mansion with smart home technology and resort-style amenities.',
    lat: 34.0736,
    lng: -118.4004
  },
  {
    id: 5,
    title: 'Lakefront Retreat',
    location: 'Lake Tahoe, NV',
    price: 4500000,
    beds: 4,
    baths: 4,
    sqft: 3800,
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800',
    type: 'Cabin',
    featured: false,
    yearBuilt: 2017,
    description: 'Peaceful lakefront retreat with stunning mountain views and private dock.',
    lat: 39.0968,
    lng: -120.0324
  },
  {
    id: 6,
    title: 'Urban Loft',
    location: 'Chicago, Illinois',
    price: 2800000,
    beds: 3,
    baths: 3,
    sqft: 2500,
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800',
    type: 'Loft',
    featured: false,
    yearBuilt: 2016,
    description: 'Stylish urban loft with industrial-chic design and city skyline views.',
    lat: 41.8781,
    lng: -87.6298
  }
];

// ========== AGENTS DATA ==========
const agentsData = [
  {
    id: 1,
    name: 'Isabella Martinez',
    role: 'Senior Luxury Agent',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400',
    phone: '+1 (555) 123-4567',
    email: 'isabella@luxuryestates.com',
    experience: 12,
  },
  {
    id: 2,
    name: 'James Anderson',
    role: 'International Property Specialist',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
    phone: '+1 (555) 234-5678',
    email: 'james@luxuryestates.com',
    experience: 15,
  },
  {
    id: 3,
    name: 'Sophia Chen',
    role: 'Luxury Portfolio Manager',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400',
    phone: '+1 (555) 345-6789',
    email: 'sophia@luxuryestates.com',
    experience: 8,
  },
];

// ========== MAIN COMPONENT ==========
export default function Home() {
  // Auth State
  const [user, setUser] = useState<any | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  
  // Theme State
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  
  // Language State
  const [language, setLanguage] = useState('en');
  
  // Wishlist State
  const [wishlist, setWishlist] = useState<number[]>([]);
  
  // UI States
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [showWishlist, setShowWishlist] = useState(false);
  
  // Auth Form States
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authName, setAuthName] = useState('');
  const [authError, setAuthError] = useState('');
  const [authSuccess, setAuthSuccess] = useState('');
  
  // Mortgage Calculator States
  const [price, setPrice] = useState(500000);
  const [downPayment, setDownPayment] = useState(20);
  const [rate, setRate] = useState(6.5);
  const [term, setTerm] = useState(30);
  
  // 3D Tour States
  const [isTourPlaying, setIsTourPlaying] = useState(false);
  const [tourProgress, setTourProgress] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  
  // Contact Form States
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  // Property Listing States
  const [allProperties, setAllProperties] = useState<any[]>([]);
  const [filteredProperties, setFilteredProperties] = useState<any[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [currentPage, setCurrentPage] = useState(1);
  const propertiesPerPage = 6;
  
  // Filter States
  const [filters, setFilters] = useState({
    search: '',
    propertyType: 'all',
    minPrice: 0,
    maxPrice: 50000000,
    minBeds: 0,
    minBaths: 0,
    minSqft: 0,
    sortBy: 'newest'
  });

  // ========== TRANSLATION FUNCTION ==========
  const t = (key: string): string => {
    return translations[language]?.[key] || translations.en[key] || key;
  };

  // ========== AUTH FUNCTIONS ==========
  const login = (email: string, password: string): boolean => {
    // Demo users
    const users = [
      { email: 'demo@luxuryestates.com', password: 'password123', name: 'Demo User' },
      { email: 'admin@luxuryestates.com', password: 'admin123', name: 'Admin' }
    ];
    
    const foundUser = users.find(u => u.email === email && u.password === password);
    if (foundUser) {
      setUser({ email: foundUser.email, name: foundUser.name });
      setIsAuthenticated(true);
      setAuthError('');
      setAuthSuccess(t('auth.welcome'));
      setTimeout(() => setAuthSuccess(''), 3000);
      setShowAuthModal(false);
      return true;
    }
    setAuthError(t('auth.error'));
    return false;
  };

  const register = (name: string, email: string, password: string): boolean => {
    if (name && email && password) {
      setUser({ email, name });
      setIsAuthenticated(true);
      setAuthError('');
      setAuthSuccess(t('auth.success'));
      setTimeout(() => setAuthSuccess(''), 3000);
      setShowAuthModal(false);
      return true;
    }
    setAuthError('Please fill in all fields');
    return false;
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    setWishlist([]);
  };

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (authMode === 'login') {
      login(authEmail, authPassword);
    } else {
      register(authName, authEmail, authPassword);
    }
  };

  // ========== WISHLIST FUNCTIONS ==========
  const toggleWishlist = (propertyId: number) => {
    if (!isAuthenticated) {
      setShowAuthModal(true);
      return;
    }
    setWishlist(prev => 
      prev.includes(propertyId) 
        ? prev.filter(id => id !== propertyId)
        : [...prev, propertyId]
    );
  };

  // ========== THEME FUNCTIONS ==========
  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  // ========== LANGUAGE FUNCTIONS ==========
  const changeLanguage = (lang: string) => {
    setLanguage(lang);
  };

  // ========== SCROLL EFFECT ==========
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // ========== VIDEO CONTROL ==========
  useEffect(() => {
    if (videoRef.current) {
      if (isTourPlaying) {
        videoRef.current.play().catch(() => {});
      } else {
        videoRef.current.pause();
      }
    }
  }, [isTourPlaying]);

  // ========== INITIALIZE PROPERTIES ==========
  useEffect(() => {
    setAllProperties(allPropertiesData);
    setFilteredProperties(allPropertiesData);
  }, []);

  // ========== APPLY FILTERS ==========
  useEffect(() => {
    let result = [...allProperties];

    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      result = result.filter(p => 
        p.title.toLowerCase().includes(searchLower) ||
        p.location.toLowerCase().includes(searchLower) ||
        p.description.toLowerCase().includes(searchLower)
      );
    }

    if (filters.propertyType !== 'all') {
      result = result.filter(p => p.type.toLowerCase() === filters.propertyType.toLowerCase());
    }

    result = result.filter(p => 
      p.price >= filters.minPrice && p.price <= filters.maxPrice
    );

    if (filters.minBeds > 0) {
      result = result.filter(p => p.beds >= filters.minBeds);
    }

    if (filters.minBaths > 0) {
      result = result.filter(p => p.baths >= filters.minBaths);
    }

    if (filters.minSqft > 0) {
      result = result.filter(p => p.sqft >= filters.minSqft);
    }

    switch (filters.sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'beds':
        result.sort((a, b) => b.beds - a.beds);
        break;
      case 'sqft':
        result.sort((a, b) => b.sqft - a.sqft);
        break;
      default:
        result.sort((a, b) => b.yearBuilt - a.yearBuilt);
        break;
    }

    setFilteredProperties(result);
    setCurrentPage(1);
  }, [filters, allProperties]);

  // ========== HELPER FUNCTIONS ==========
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(price);
  };

  const calculateMortgage = () => {
    const principal = price * (1 - downPayment / 100);
    const monthlyRate = rate / 100 / 12;
    const months = term * 12;
    const monthlyPayment =
      (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
      (Math.pow(1 + monthlyRate, months) - 1);
    return isNaN(monthlyPayment) ? 0 : monthlyPayment;
  };

  const monthlyPayment = calculateMortgage();

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const handleContactChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const toggleTour = () => {
    setIsTourPlaying(!isTourPlaying);
    if (!isTourPlaying) {
      let progress = 0;
      const interval = setInterval(() => {
        progress += 2;
        if (progress > 100) {
          clearInterval(interval);
          setIsTourPlaying(false);
        }
        setTourProgress(progress);
      }, 200);
      return () => clearInterval(interval);
    }
  };

  const handleFilterChange = (key: string, value: any) => {
    setFilters({ ...filters, [key]: value });
  };

  const clearFilters = () => {
    setFilters({
      search: '',
      propertyType: 'all',
      minPrice: 0,
      maxPrice: 50000000,
      minBeds: 0,
      minBaths: 0,
      minSqft: 0,
      sortBy: 'newest'
    });
  };

  const propertyTypes = ['all', 'Villa', 'Penthouse', 'Estate', 'Mansion', 'Cabin', 'Loft', 'Chalet'];
  const navLinks = ['Properties', 'Virtual Tour', 'Agents', 'Calculator', 'Contact', 'Blog'];
  
  const indexOfLastProperty = currentPage * propertiesPerPage;
  const indexOfFirstProperty = indexOfLastProperty - propertiesPerPage;
  const currentProperties = filteredProperties.slice(indexOfFirstProperty, indexOfLastProperty);
  const totalPages = Math.ceil(filteredProperties.length / propertiesPerPage);
  const wishlistProperties = allProperties.filter(p => wishlist.includes(p.id));

  // Theme classes
  const bgClass = theme === 'dark' ? 'bg-gray-900' : 'bg-[#FDF8F0]';
  const textClass = theme === 'dark' ? 'text-white' : 'text-gray-900';
  const cardBgClass = theme === 'dark' ? 'bg-gray-800' : 'bg-white';
  const borderClass = theme === 'dark' ? 'border-gray-700' : 'border-gray-200';

  return (
    <div className={`min-h-screen ${bgClass} ${textClass} overflow-x-hidden transition-colors duration-300`}>
      
      {/* ========== NAVBAR ========== */}
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled 
          ? `${theme === 'dark' ? 'bg-gray-900/95' : 'bg-white/95'} backdrop-blur-md shadow-2xl py-3` 
          : 'bg-transparent py-6'
      }`}>
        <div className="max-w-7xl mx-auto px-6 sm:px-10 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 bg-gradient-to-br from-[#C9A84C] to-[#A8893A] rounded-2xl flex items-center justify-center shadow-2xl transform rotate-3 transition-all duration-500 ${
              isScrolled ? 'scale-90' : 'scale-100'
            }`}>
              <span className="text-white font-bold text-xl">L</span>
            </div>
            <div>
              <span className={`font-playfair text-2xl font-bold tracking-tight ${isScrolled ? 'text-gray-900' : 'text-white'}`}>
                Luxury <span className="text-[#C9A84C]">Estates</span>
              </span>
              <p className={`text-[10px] tracking-widest uppercase hidden sm:block ${isScrolled ? 'text-gray-400' : 'text-white/60'}`}>
                Premium Real Estate
              </p>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a 
                key={link} 
                href={`#${link.toLowerCase().replace(' ', '')}`}
                className={`px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
                  isScrolled 
                    ? `text-gray-700 hover:text-[#C9A84C] hover:bg-[#C9A84C]/10 ${theme === 'dark' ? 'text-gray-300' : ''}` 
                    : 'text-white/90 hover:text-white hover:bg-white/10'
                }`}
              >
                {t(`nav.${link.toLowerCase()}`) || link}
              </a>
            ))}
            
            {/* Language Selector */}
            <div className="relative ml-2">
              <button className={`p-2 rounded-full transition-all ${isScrolled ? 'hover:bg-gray-100' : 'hover:bg-white/10'}`}>
                <Globe className={`w-5 h-5 ${isScrolled ? 'text-gray-700' : 'text-white'}`} />
              </button>
              <div className="absolute top-full right-0 mt-2 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden min-w-[120px]">
                {['en', 'es', 'fr'].map((lang) => (
                  <button
                    key={lang}
                    onClick={() => changeLanguage(lang)}
                    className={`w-full px-4 py-2 text-left text-sm hover:bg-[#C9A84C]/10 transition-colors ${language === lang ? 'text-[#C9A84C] font-medium' : 'text-gray-700'}`}
                  >
                    {lang === 'en' ? '🇬🇧 English' : lang === 'es' ? '🇪🇸 Español' : '🇫🇷 Français'}
                  </button>
                ))}
              </div>
            </div>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-full transition-all ${isScrolled ? 'hover:bg-gray-100' : 'hover:bg-white/10'}`}
            >
              {theme === 'dark' ? (
                <Sun className={`w-5 h-5 ${isScrolled ? 'text-gray-700' : 'text-white'}`} />
              ) : (
                <Moon className={`w-5 h-5 ${isScrolled ? 'text-gray-700' : 'text-white'}`} />
              )}
            </button>

            {/* Wishlist Button */}
            <button
              onClick={() => setShowWishlist(!showWishlist)}
              className={`p-2 rounded-full transition-all relative ${isScrolled ? 'hover:bg-gray-100' : 'hover:bg-white/10'}`}
            >
              <Heart className={`w-5 h-5 ${isScrolled ? 'text-gray-700' : 'text-white'}`} />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#C9A84C] text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Auth Button */}
            {isAuthenticated ? (
              <div className="flex items-center gap-2 ml-2">
                <span className={`text-sm font-medium ${isScrolled ? 'text-gray-700' : 'text-white'}`}>
                  👋 {user?.name}
                </span>
                <button
                  onClick={logout}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    isScrolled 
                      ? 'bg-red-500 text-white hover:bg-red-600' 
                      : 'bg-white/20 text-white hover:bg-white/30'
                  }`}
                >
                  {t('nav.logout')}
                </button>
              </div>
            ) : (
              <button
                onClick={() => { setShowAuthModal(true); setAuthMode('login'); }}
                className={`ml-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  isScrolled 
                    ? 'bg-[#C9A84C] text-white hover:bg-[#A8893A]' 
                    : 'bg-white text-gray-900 hover:bg-[#C9A84C] hover:text-white'
                }`}
              >
                {t('nav.login')}
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`md:hidden p-2 rounded-xl transition-all ${
              isScrolled ? `text-gray-900 hover:bg-gray-100 ${theme === 'dark' ? 'text-white' : ''}` : 'text-white hover:bg-white/10'
            }`}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden fixed top-0 right-0 w-80 h-full ${theme === 'dark' ? 'bg-gray-900' : 'bg-white'} shadow-2xl transition-all duration-500 ease-in-out ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}>
          <div className="flex flex-col p-8 pt-24 gap-6">
            <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-100">
              <div className="w-12 h-12 bg-gradient-to-br from-[#C9A84C] to-[#A8893A] rounded-2xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">L</span>
              </div>
              <div>
                <span className={`font-playfair text-xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Luxury Estates</span>
                <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-400'}`}>Premium Real Estate</p>
              </div>
            </div>
            
            {/* Theme Toggle Mobile */}
            <div className="flex items-center justify-between px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800">
              <span className="text-sm">🌓 {t('darkMode.toggle')}</span>
              <button
                onClick={toggleTheme}
                className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              >
                {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
            </div>

            {navLinks.map((link) => (
              <a 
                key={link} 
                href={`#${link.toLowerCase().replace(' ', '')}`}
                onClick={() => setIsMenuOpen(false)}
                className={`${theme === 'dark' ? 'text-gray-300 hover:text-[#C9A84C]' : 'text-gray-700 hover:text-[#C9A84C]'} transition-colors py-3 px-4 rounded-xl hover:bg-[#C9A84C]/5 font-medium`}
              >
                {t(`nav.${link.toLowerCase()}`) || link}
              </a>
            ))}
            
            <div className="flex gap-2 px-4">
              {['🇬🇧', '🇪🇸', '🇫🇷'].map((flag, i) => (
                <button
                  key={i}
                  onClick={() => changeLanguage(['en', 'es', 'fr'][i])}
                  className={`text-2xl p-2 rounded-lg transition-all ${language === ['en', 'es', 'fr'][i] ? 'bg-[#C9A84C]/20 border-2 border-[#C9A84C]' : 'hover:bg-gray-100 dark:hover:bg-gray-800'}`}
                >
                  {flag}
                </button>
              ))}
            </div>

            {isAuthenticated ? (
              <>
                <div className="px-4 py-2 text-sm">👋 {user?.name}</div>
                <button
                  onClick={logout}
                  className="mt-2 bg-red-500 text-white px-6 py-3.5 rounded-xl font-medium hover:bg-red-600 transition-all w-full"
                >
                  {t('nav.logout')}
                </button>
              </>
            ) : (
              <button
                onClick={() => { setShowAuthModal(true); setAuthMode('login'); setIsMenuOpen(false); }}
                className="mt-2 bg-[#C9A84C] text-white px-6 py-3.5 rounded-xl font-medium hover:bg-[#A8893A] transition-all w-full"
              >
                {t('nav.login')}
              </button>
            )}
          </div>
        </div>
        {isMenuOpen && (
          <div 
            className="md:hidden fixed inset-0 bg-black/30 backdrop-blur-sm z-[-1]"
            onClick={() => setIsMenuOpen(false)}
          />
        )}
      </nav>

      {/* ========== AUTH MODAL ========== */}
      {showAuthModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className={`${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} rounded-3xl p-8 max-w-md w-full shadow-2xl relative`}>
            <button
              onClick={() => setShowAuthModal(false)}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            
            <h2 className="font-playfair text-2xl font-bold mb-6">
              {authMode === 'login' ? t('auth.login') : t('auth.register')}
            </h2>
            
            {authError && (
              <div className="mb-4 p-3 bg-red-100 text-red-600 rounded-xl text-sm">{authError}</div>
            )}
            {authSuccess && (
              <div className="mb-4 p-3 bg-green-100 text-green-600 rounded-xl text-sm">{authSuccess}</div>
            )}
            
            <form onSubmit={handleAuthSubmit} className="space-y-4">
              {authMode === 'register' && (
                <div>
                  <label className="block text-sm font-medium mb-1">{t('auth.name')}</label>
                  <input
                    type="text"
                    value={authName}
                    onChange={(e) => setAuthName(e.target.value)}
                    className={`w-full px-4 py-3 border ${borderClass} rounded-xl focus:border-[#C9A84C] focus:ring-4 focus:ring-[#C9A84C]/10 outline-none transition-all ${theme === 'dark' ? 'bg-gray-700 text-white' : 'bg-white'}`}
                    placeholder="John Doe"
                    required
                  />
                </div>
              )}
              
              <div>
                <label className="block text-sm font-medium mb-1">{t('auth.email')}</label>
                <input
                  type="email"
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  className={`w-full px-4 py-3 border ${borderClass} rounded-xl focus:border-[#C9A84C] focus:ring-4 focus:ring-[#C9A84C]/10 outline-none transition-all ${theme === 'dark' ? 'bg-gray-700 text-white' : 'bg-white'}`}
                  placeholder="you@example.com"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">{t('auth.password')}</label>
                <input
                  type="password"
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                  className={`w-full px-4 py-3 border ${borderClass} rounded-xl focus:border-[#C9A84C] focus:ring-4 focus:ring-[#C9A84C]/10 outline-none transition-all ${theme === 'dark' ? 'bg-gray-700 text-white' : 'bg-white'}`}
                  placeholder="••••••••"
                  required
                />
              </div>
              
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-[#C9A84C] to-[#A8893A] text-white py-3.5 rounded-xl font-medium hover:shadow-2xl transition-all"
              >
                {authMode === 'login' ? t('auth.loginBtn') : t('auth.registerBtn')}
              </button>
            </form>
            
            <div className="mt-4 text-center text-sm">
              {authMode === 'login' ? (
                <span className="text-gray-500">
                  {t('auth.noAccount')}{' '}
                  <button
                    onClick={() => { setAuthMode('register'); setAuthError(''); }}
                    className="text-[#C9A84C] font-medium hover:underline"
                  >
                    {t('auth.register')}
                  </button>
                </span>
              ) : (
                <span className="text-gray-500">
                  {t('auth.hasAccount')}{' '}
                  <button
                    onClick={() => { setAuthMode('login'); setAuthError(''); }}
                    className="text-[#C9A84C] font-medium hover:underline"
                  >
                    {t('auth.login')}
                  </button>
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ========== WISHLIST PANEL ========== */}
      {showWishlist && (
        <div className="fixed top-0 right-0 w-full sm:w-96 h-full z-[90] bg-white dark:bg-gray-900 shadow-2xl transition-transform duration-300">
          <div className="p-6 h-full overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-playfair text-2xl font-bold">
                {t('wishlist.title')} <span className="text-[#C9A84C]">{t('wishlist.subtitle')}</span>
              </h3>
              <button
                onClick={() => setShowWishlist(false)}
                className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            {wishlist.length === 0 ? (
              <div className="text-center py-12">
                <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">{t('wishlist.empty')}</p>
                <p className="text-sm text-gray-400 mt-2">{t('wishlist.start')}</p>
              </div>
            ) : (
              <div className="space-y-4">
                {wishlistProperties.map(property => (
                  <div key={property.id} className={`${cardBgClass} rounded-2xl overflow-hidden shadow-lg border ${borderClass}`}>
                    <div className="flex gap-4 p-4">
                      <img
                        src={property.image}
                        alt={property.title}
                        className="w-24 h-24 object-cover rounded-xl"
                      />
                      <div className="flex-1">
                        <h4 className="font-semibold">{property.title}</h4>
                        <p className="text-sm text-gray-500">{property.location}</p>
                        <p className="text-[#C9A84C] font-bold mt-1">{formatPrice(property.price)}</p>
                        <button
                          onClick={() => toggleWishlist(property.id)}
                          className="mt-2 text-sm text-red-500 hover:text-red-600 transition-colors flex items-center gap-1"
                        >
                          <Trash2 className="w-4 h-4" />
                          {t('wishlist.remove')}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ========== HERO SECTION ========== */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 w-full h-full bg-[#1A1A1A]">
          {!isVideoLoaded && (
            <div 
              className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-110"
              style={{
                backgroundImage: 'url(https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=1920&q=80)'
              }}
            />
          )}
          <video
            autoPlay
            muted
            loop
            playsInline
            className={`w-full h-full object-cover transition-opacity duration-1000 ${
              isVideoLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoadedData={() => setIsVideoLoaded(true)}
          >
            <source
              src="https://cdn.coverr.co/videos/coverr-luxury-modern-house-1584379646650/1080p.mp4"
              type="video/mp4"
            />
          </video>
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F141E]/90 via-[#0F141E]/70 to-[#0F141E]/30" />
          
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-20 left-10 w-64 h-64 bg-[#C9A84C]/5 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#C9A84C]/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
          </div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 w-full">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-lg px-6 py-3 rounded-full border border-white/20 mb-8">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C9A84C] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-[#C9A84C]"></span>
              </span>
              <span className="text-white/90 text-sm font-medium tracking-wider uppercase">
                ✦ Exclusive Properties Worldwide ✦
              </span>
            </div>

            <h1 className="font-playfair text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold text-white leading-[1.1]">
              {t('hero.title')}
              <span className="block mt-2 bg-gradient-to-r from-[#C9A84C] via-[#E8D5A3] to-[#C9A84C] bg-clip-text text-transparent" style={{ backgroundSize: '200% 200%', animation: 'shimmer 3s ease-in-out infinite' }}>
                {t('hero.subtitle')}
              </span>
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-white/70 max-w-2xl leading-relaxed">
              {t('hero.desc')}
            </p>

            <div className="mt-10 bg-white/10 backdrop-blur-xl rounded-2xl p-2 border border-white/20 max-w-3xl">
              <div className="flex flex-col sm:flex-row items-center gap-2">
                <div className="flex-1 flex items-center gap-3 bg-white/5 rounded-xl px-5 py-3 w-full border border-white/5">
                  <Search className="text-[#C9A84C] w-5 h-5" />
                  <input
                    type="text"
                    placeholder={t('hero.search')}
                    className="bg-transparent text-white placeholder:text-white/40 outline-none w-full text-sm"
                  />
                </div>
                <button className="bg-gradient-to-r from-[#C9A84C] to-[#A8893A] text-white px-8 py-3 rounded-xl font-medium hover:shadow-2xl hover:shadow-[#C9A84C]/30 transition-all transform hover:scale-105 w-full sm:w-auto">
                  {t('hero.searchBtn')}
                </button>
              </div>
            </div>

            <div className="mt-16 flex flex-wrap gap-12">
              {[
                { label: t('hero.properties'), value: '500+', icon: Building2 },
                { label: t('hero.clients'), value: '1,200+', icon: Users },
                { label: t('hero.countries'), value: '30+', icon: Globe },
              ].map((stat, idx) => (
                <div key={idx} className="group cursor-pointer">
                  <div className="flex items-center gap-3">
                    <stat.icon className="w-6 h-6 text-[#C9A84C]" />
                    <div>
                      <div className="font-playfair text-3xl font-bold text-white group-hover:text-[#C9A84C] transition-colors">
                        {stat.value}
                      </div>
                      <div className="text-sm text-white/50 mt-1">{stat.label}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 animate-bounce">
          <div className="w-8 h-12 rounded-full border-2 border-white/20 flex items-center justify-center">
            <ChevronDown className="text-white/60 w-4 h-4" />
          </div>
        </div>
      </section>

      {/* ========== PROPERTY LISTING ========== */}
      <section id="properties" className={`py-28 px-6 sm:px-10 ${theme === 'dark' ? 'bg-gray-900' : 'bg-[#FDF8F0]'}`}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 bg-[#C9A84C]/10 px-6 py-2 rounded-full border border-[#C9A84C]/20 mb-4">
              <Sparkles className="w-4 h-4 text-[#C9A84C]" />
              <span className="text-[#C9A84C] font-semibold tracking-widest uppercase text-sm">
                {t('properties.title')}
              </span>
            </div>
            <h2 className={`font-playfair text-4xl sm:text-5xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'} mt-4`}>
              {t('properties.title')} <span className="text-[#C9A84C]">{t('properties.subtitle')}</span>
            </h2>
            <p className={`mt-4 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'} text-lg`}>
              {filteredProperties.length} {t('properties.count')}
            </p>
          </div>

          {/* Filter Bar */}
          <div className={`${cardBgClass} rounded-2xl shadow-xl p-4 mb-8 border ${borderClass}`}>
            <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
              <div className="flex-1 w-full lg:w-auto relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder={t('properties.search')}
                  value={filters.search}
                  onChange={(e) => handleFilterChange('search', e.target.value)}
                  className={`w-full lg:w-64 pl-10 pr-4 py-2.5 border ${borderClass} rounded-xl focus:border-[#C9A84C] focus:ring-4 focus:ring-[#C9A84C]/10 outline-none transition-all ${theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-white'}`}
                />
              </div>

              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center gap-2 px-4 py-2.5 ${theme === 'dark' ? 'bg-gray-800' : 'bg-[#FDF8F0]'} rounded-xl hover:bg-[#C9A84C]/10 transition-colors border ${borderClass}`}
              >
                <Filter className="w-4 h-4 text-[#C9A84C]" />
                <span className="text-sm font-medium">{t('properties.filters')}</span>
                <span className="text-xs text-gray-400">
                  {Object.values(filters).some(v => v !== 'all' && v !== 0 && v !== '' && v !== 'newest') ? '(Active)' : ''}
                </span>
              </button>

              <div className={`flex gap-1 ${theme === 'dark' ? 'bg-gray-800' : 'bg-[#FDF8F0]'} rounded-xl p-1 border ${borderClass}`}>
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-[#C9A84C] text-white shadow-lg' : 'text-gray-400 hover:text-gray-600'}`}
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-[#C9A84C] text-white shadow-lg' : 'text-gray-400 hover:text-gray-600'}`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>

              <select
                value={filters.sortBy}
                onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                className={`px-4 py-2.5 border ${borderClass} rounded-xl focus:border-[#C9A84C] focus:ring-4 focus:ring-[#C9A84C]/10 outline-none transition-all ${theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-white'} text-sm`}
              >
                <option value="newest">{t('properties.newest')}</option>
                <option value="price-low">{t('properties.priceLow')}</option>
                <option value="price-high">{t('properties.priceHigh')}</option>
                <option value="beds">{t('properties.mostBeds')}</option>
                <option value="sqft">{t('properties.largestSqft')}</option>
              </select>
            </div>

            {showFilters && (
              <div className={`mt-4 pt-4 border-t ${borderClass} grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4`}>
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1">{t('properties.allTypes')}</label>
                  <select
                    value={filters.propertyType}
                    onChange={(e) => handleFilterChange('propertyType', e.target.value)}
                    className={`w-full px-3 py-2 border ${borderClass} rounded-xl focus:border-[#C9A84C] outline-none text-sm ${theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-white'}`}
                  >
                    {propertyTypes.map(type => (
                      <option key={type} value={type}>
                        {type === 'all' ? 'All Types' : type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1">{t('properties.beds')}</label>
                  <select
                    value={filters.minBeds}
                    onChange={(e) => handleFilterChange('minBeds', Number(e.target.value))}
                    className={`w-full px-3 py-2 border ${borderClass} rounded-xl focus:border-[#C9A84C] outline-none text-sm ${theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-white'}`}
                  >
                    {[0, 1, 2, 3, 4, 5, 6].map(num => (
                      <option key={num} value={num}>{num === 0 ? t('properties.any') : `${num}+`}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1">{t('properties.baths')}</label>
                  <select
                    value={filters.minBaths}
                    onChange={(e) => handleFilterChange('minBaths', Number(e.target.value))}
                    className={`w-full px-3 py-2 border ${borderClass} rounded-xl focus:border-[#C9A84C] outline-none text-sm ${theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-white'}`}
                  >
                    {[0, 1, 2, 3, 4, 5].map(num => (
                      <option key={num} value={num}>{num === 0 ? t('properties.any') : `${num}+`}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1">{t('properties.sqft')}</label>
                  <select
                    value={filters.minSqft}
                    onChange={(e) => handleFilterChange('minSqft', Number(e.target.value))}
                    className={`w-full px-3 py-2 border ${borderClass} rounded-xl focus:border-[#C9A84C] outline-none text-sm ${theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-white'}`}
                  >
                    {[0, 1000, 2000, 3000, 5000, 8000].map(num => (
                      <option key={num} value={num}>{num === 0 ? t('properties.any') : `${num.toLocaleString()}+`}</option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2 lg:col-span-4 flex justify-end gap-2">
                  <button
                    onClick={clearFilters}
                    className="px-4 py-2 text-sm text-gray-500 hover:text-gray-700 transition-colors flex items-center gap-1"
                  >
                    <XCircle className="w-4 h-4" />
                    {t('properties.clear')}
                  </button>
                  <span className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-400'} self-center`}>
                    {filteredProperties.length} {t('properties.found')}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Properties Grid/List */}
          {currentProperties.length > 0 ? (
            <div className={viewMode === 'grid' 
              ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8' 
              : 'space-y-6'
            }>
              {currentProperties.map((property) => (
                <div
                  key={property.id}
                  className={`${cardBgClass} rounded-3xl overflow-hidden shadow-xl hover:shadow-3xl transition-all duration-500 hover:-translate-y-3 hover:scale-[1.02] border ${borderClass}`}
                >
                  <div className={viewMode === 'grid' ? 'relative h-72 overflow-hidden' : 'relative h-64 md:h-auto md:w-80 flex-shrink-0 overflow-hidden'}>
                    <img
                      src={property.image}
                      alt={property.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <div className="absolute top-4 left-4 flex gap-2">
                      <span className="bg-black/70 backdrop-blur-md px-4 py-1.5 rounded-full text-white text-xs font-medium border border-[#C9A84C]/30">
                        {property.type}
                      </span>
                      {property.featured && (
                        <span className="bg-gradient-to-r from-[#C9A84C] to-[#A8893A] px-4 py-1.5 rounded-full text-white text-xs font-semibold shadow-lg">
                          ✦ {t('properties.featured')}
                        </span>
                      )}
                    </div>
                    <button
                      onClick={() => toggleWishlist(property.id)}
                      className={`absolute top-4 right-4 w-12 h-12 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center transition-all shadow-xl hover:scale-110 ${
                        wishlist.includes(property.id) ? 'bg-[#C9A84C] text-white' : 'hover:bg-[#C9A84C] hover:text-white'
                      }`}
                    >
                      <Heart
                        className={`w-5 h-5 transition-colors ${
                          wishlist.includes(property.id)
                            ? 'fill-white text-white'
                            : 'text-gray-600'
                        }`}
                      />
                    </button>
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex items-center gap-4 text-white/90 text-sm">
                        <div className="flex items-center gap-1.5 bg-black/40 backdrop-blur-sm px-3 py-1.5 rounded-full">
                          <Bed className="w-4 h-4 text-[#C9A84C]" />
                          <span>{property.beds}</span>
                        </div>
                        <div className="flex items-center gap-1.5 bg-black/40 backdrop-blur-sm px-3 py-1.5 rounded-full">
                          <Bath className="w-4 h-4 text-[#C9A84C]" />
                          <span>{property.baths}</span>
                        </div>
                        <div className="flex items-center gap-1.5 bg-black/40 backdrop-blur-sm px-3 py-1.5 rounded-full">
                          <Square className="w-4 h-4 text-[#C9A84C]" />
                          <span>{property.sqft.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6">
                    <div>
                      <h3 className={`font-playfair text-xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'} group-hover:text-[#C9A84C] transition-colors`}>
                        {property.title}
                      </h3>
                      <p className={`${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'} text-sm mt-1 flex items-center gap-2`}>
                        <span className="inline-block w-2 h-2 bg-[#C9A84C] rounded-full" />
                        {property.location}
                      </p>
                      <p className={`${theme === 'dark' ? 'text-gray-400' : 'text-gray-400'} text-sm mt-2 line-clamp-2`}>{property.description}</p>
                      <div className={`mt-2 text-xs ${theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}`}>
                        Built in {property.yearBuilt}
                      </div>
                    </div>

                    <div className={`mt-4 pt-4 border-t ${borderClass} flex items-center justify-between`}>
                      <div>
                        <span className="font-playfair text-2xl font-bold text-[#C9A84C]">
                          {formatPrice(property.price)}
                        </span>
                      </div>
                      <button className={`bg-gray-900 text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-[#C9A84C] transition-all shadow-lg hover:shadow-xl flex items-center gap-2 group ${theme === 'dark' ? 'hover:bg-[#C9A84C]' : ''}`}>
                        {t('properties.viewDetails')}
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{t('properties.noResults')}</h3>
              <p className={`${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'} mt-2`}>{t('properties.adjust')}</p>
              <button
                onClick={clearFilters}
                className="mt-4 text-[#C9A84C] font-medium hover:underline"
              >
                {t('properties.clear')}
              </button>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-12 flex justify-center items-center gap-2">
              <button
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className={`p-2 rounded-xl border ${borderClass} hover:border-[#C9A84C] disabled:opacity-50 disabled:cursor-not-allowed transition-all ${theme === 'dark' ? 'text-white' : ''}`}
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`w-10 h-10 rounded-xl font-medium transition-all ${
                    currentPage === page
                      ? 'bg-[#C9A84C] text-white shadow-lg'
                      : `hover:bg-[#C9A84C]/10 ${theme === 'dark' ? 'text-white hover:bg-[#C9A84C]/20' : 'text-gray-600'}`
                  }`}
                >
                  {page}
                </button>
              ))}
              <button
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className={`p-2 rounded-xl border ${borderClass} hover:border-[#C9A84C] disabled:opacity-50 disabled:cursor-not-allowed transition-all ${theme === 'dark' ? 'text-white' : ''}`}
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ========== VIRTUAL TOUR ========== */}
      <section id="virtualtour" className={`py-28 px-6 sm:px-10 ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 bg-[#C9A84C]/10 px-6 py-2 rounded-full border border-[#C9A84C]/20 mb-4">
              <Sparkles className="w-4 h-4 text-[#C9A84C]" />
              <span className="text-[#C9A84C] font-semibold tracking-widest uppercase text-sm">
                {t('tour.title')}
              </span>
            </div>
            <h2 className={`font-playfair text-4xl sm:text-5xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'} mt-4`}>
              {t('tour.title')} <span className="text-[#C9A84C]">{t('tour.subtitle')}</span>
            </h2>
            <p className={`mt-4 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'} text-lg`}>
              {t('tour.desc')}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="space-y-4">
                {[
                  { icon: '🔄', text: t('tour.views') },
                  { icon: '📐', text: t('tour.measurements') },
                  { icon: '💡', text: t('tour.lighting') },
                ].map((item, idx) => (
                  <div key={idx} className={`flex items-center gap-4 ${theme === 'dark' ? 'bg-gray-700' : 'bg-[#FDF8F0]'} rounded-2xl px-5 py-4 border border-[#C9A84C]/10 hover:border-[#C9A84C]/30 transition-all hover:shadow-lg group`}>
                    <span className="text-3xl group-hover:scale-110 transition-transform">{item.icon}</span>
                    <span className={`${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'} font-medium`}>{item.text}</span>
                  </div>
                ))}
              </div>

              <button 
                onClick={toggleTour}
                className="mt-10 bg-gradient-to-r from-[#C9A84C] to-[#A8893A] text-white px-8 py-4 rounded-full font-medium hover:shadow-2xl hover:shadow-[#C9A84C]/30 transition-all transform hover:scale-105 flex items-center gap-3"
              >
                {isTourPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                {isTourPlaying ? t('tour.pause') : t('tour.start')}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="relative bg-gradient-to-br from-[#1A1A1A] to-[#0F141E] rounded-3xl overflow-hidden shadow-2xl aspect-video lg:aspect-square">
              <video
                ref={videoRef}
                className="w-full h-full object-cover"
                muted
                loop
                playsInline
                poster="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80"
              >
                <source
                  src="/tour-video.mp4" 
                  type="video/mp4"
                />
                Your browser does not support the video tag.
              </video>

              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

              <button
                onClick={toggleTour}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-[#C9A84C]/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-[#C9A84C] transition-all shadow-2xl hover:scale-110 group"
              >
                {isTourPlaying ? (
                  <Pause className="w-10 h-10 text-white" />
                ) : (
                  <Play className="w-10 h-10 text-white ml-1" />
                )}
              </button>

              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-black/60 backdrop-blur-xl px-6 py-3 rounded-full border border-white/10">
                <button className="text-white/80 hover:text-white transition-colors p-2 hover:bg-white/10 rounded-full">
                  <RotateCw className="w-5 h-5" />
                </button>
                <div className="w-32 h-1 bg-white/20 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-[#C9A84C] to-[#A8893A] rounded-full transition-all duration-1000"
                    style={{ width: isTourPlaying ? `${tourProgress}%` : '0%' }}
                  />
                </div>
                <button className="text-white/80 hover:text-white transition-colors p-2 hover:bg-white/10 rounded-full">
                  <Maximize className="w-5 h-5" />
                </button>
              </div>

              <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-xl px-4 py-2 rounded-full border border-white/10">
                <span className="text-white text-xs font-medium flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${isTourPlaying ? 'bg-green-400 animate-pulse' : 'bg-yellow-400'}`} />
                  {isTourPlaying ? t('tour.live') : t('tour.paused')}
                </span>
              </div>

              <div className="absolute top-4 right-4 bg-gradient-to-r from-[#C9A84C] to-[#A8893A] px-4 py-2 rounded-full shadow-lg">
                <span className="text-white text-xs font-bold flex items-center gap-1">
                  <span className="text-sm">✦</span> {t('tour.interactive')}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-12 flex justify-center gap-2">
            {[1, 2, 3, 4, 5].map((dot) => (
              <button
                key={dot}
                className={`w-3 h-3 rounded-full transition-all ${
                  dot === 1 ? 'bg-[#C9A84C] w-8' : `bg-gray-300 hover:bg-[#C9A84C]/50 ${theme === 'dark' ? 'bg-gray-600' : ''}`
                }`}
                onClick={() => setTourProgress(dot * 20)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ========== AGENTS ========== */}
      <section id="agents" className="py-28 px-6 sm:px-10 bg-gradient-to-br from-[#0F141E] to-[#1A1A1A]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 bg-[#C9A84C]/10 px-6 py-2 rounded-full border border-[#C9A84C]/20 mb-4">
              <Users className="w-4 h-4 text-[#C9A84C]" />
              <span className="text-[#C9A84C] font-semibold tracking-widest uppercase text-sm">
                {t('agents.title')}
              </span>
            </div>
            <h2 className="font-playfair text-4xl sm:text-5xl font-bold text-white mt-4">
              {t('agents.title')} <span className="text-[#C9A84C]">{t('agents.subtitle')}</span>
            </h2>
            <p className="mt-4 text-gray-400 text-lg">
              {t('agents.desc')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {agentsData.map((agent) => (
              <div
                key={agent.id}
                className="group bg-white/5 backdrop-blur-xl rounded-3xl overflow-hidden hover:bg-white/10 transition-all duration-500 border border-white/10 hover:border-[#C9A84C]/30 hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="relative h-80 overflow-hidden">
                  <img
                    src={agent.image}
                    alt={agent.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-center gap-2 text-white bg-black/60 backdrop-blur-xl px-4 py-2 rounded-full inline-block border border-white/10">
                      <Award className="w-4 h-4 text-[#C9A84C]" />
                      <span className="text-sm font-medium">
                        {agent.experience}+ {t('agents.experience')}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="font-playfair text-xl font-bold text-white group-hover:text-[#C9A84C] transition-colors">
                    {agent.name}
                  </h3>
                  <p className="text-[#C9A84C] text-sm font-medium mt-1">{agent.role}</p>

                  <div className="mt-4 flex items-center gap-4">
                    <div className="flex items-center gap-1.5 text-sm text-gray-400">
                      <Star className="w-4 h-4 text-[#C9A84C] fill-[#C9A84C]" />
                      <span>4.9</span>
                      <span className="text-gray-600">(128 {t('agents.reviews')})</span>
                    </div>
                  </div>

                  <div className="mt-6 pt-6 border-t border-white/10 flex items-center gap-3">
                    <a
                      href={`tel:${agent.phone}`}
                      className="flex-1 bg-white/10 text-white px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-[#C9A84C] hover:text-white transition-all flex items-center justify-center gap-2 border border-white/10 hover:border-[#C9A84C]"
                    >
                      <Phone className="w-4 h-4" />
                      {t('agents.call')}
                    </a>
                    <a
                      href={`mailto:${agent.email}`}
                      className="flex-1 bg-gradient-to-r from-[#C9A84C] to-[#A8893A] text-white px-4 py-2.5 rounded-xl text-sm font-medium hover:shadow-2xl transition-all flex items-center justify-center gap-2"
                    >
                      <Mail className="w-4 h-4" />
                      {t('agents.email')}
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== MORTGAGE CALCULATOR ========== */}
      <section id="calculator" className={`py-28 px-6 sm:px-10 ${theme === 'dark' ? 'bg-gray-900' : 'bg-[#FDF8F0]'}`}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 bg-[#C9A84C]/10 px-6 py-2 rounded-full border border-[#C9A84C]/20 mb-4">
              <Calculator className="w-4 h-4 text-[#C9A84C]" />
              <span className="text-[#C9A84C] font-semibold tracking-widest uppercase text-sm">
                {t('calculator.title')}
              </span>
            </div>
            <h2 className={`font-playfair text-4xl sm:text-5xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'} mt-4`}>
              {t('calculator.title')} <span className="text-[#C9A84C]">{t('calculator.subtitle')}</span>
            </h2>
            <p className={`mt-4 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'} text-lg`}>
              {t('calculator.desc')}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div className="space-y-8">
              <div className={`${cardBgClass} rounded-3xl p-8 border border-[#C9A84C]/10 shadow-xl hover:shadow-2xl transition-shadow`}>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <p className={`${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'} text-sm`}>{t('calculator.monthly')}</p>
                    <p className="font-playfair text-3xl font-bold text-[#C9A84C] mt-2">
                      {formatPrice(monthlyPayment)}
                    </p>
                  </div>
                  <div>
                    <p className={`${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'} text-sm`}>{t('calculator.interest')}</p>
                    <p className={`font-playfair text-3xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'} mt-2`}>
                      {formatPrice(monthlyPayment * term * 12 - price * (1 - downPayment / 100))}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-[#1A1A1A] to-[#0F141E] rounded-3xl p-8 text-white shadow-2xl">
                <div className="flex items-center gap-3 mb-6">
                  <Shield className="w-6 h-6 text-[#C9A84C]" />
                  <h4 className="font-playfair text-xl font-bold text-[#C9A84C]">{t('calculator.why')}</h4>
                </div>
                <ul className="space-y-4 text-gray-300">
                  <li className="flex items-center gap-3 p-3 bg-white/5 rounded-xl">
                    <span className="w-6 h-6 bg-[#C9A84C]/20 rounded-full flex items-center justify-center text-[#C9A84C]">✓</span>
                    {t('calculator.rates')}
                  </li>
                  <li className="flex items-center gap-3 p-3 bg-white/5 rounded-xl">
                    <span className="w-6 h-6 bg-[#C9A84C]/20 rounded-full flex items-center justify-center text-[#C9A84C]">✓</span>
                    {t('calculator.flexible')}
                  </li>
                  <li className="flex items-center gap-3 p-3 bg-white/5 rounded-xl">
                    <span className="w-6 h-6 bg-[#C9A84C]/20 rounded-full flex items-center justify-center text-[#C9A84C]">✓</span>
                    {t('calculator.expert')}
                  </li>
                </ul>
              </div>
            </div>

            <div className={`${cardBgClass} rounded-3xl p-8 border border-[#C9A84C]/10 shadow-xl hover:shadow-2xl transition-shadow`}>
              <div className="space-y-6">
                <div>
                  <label className={`flex items-center gap-2 text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'} mb-3`}>
                    <DollarSign className="w-5 h-5 text-[#C9A84C]" />
                    {t('calculator.price')}
                  </label>
                  <input
                    type="range"
                    min="100000"
                    max="50000000"
                    step="10000"
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#C9A84C]"
                  />
                  <div className="flex justify-between mt-2 text-sm">
                    <span className="text-gray-400">$100k</span>
                    <span className="font-semibold text-[#C9A84C]">{formatPrice(price)}</span>
                    <span className="text-gray-400">$50M</span>
                  </div>
                </div>

                <div>
                  <label className={`flex items-center gap-2 text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'} mb-3`}>
                    <Percent className="w-5 h-5 text-[#C9A84C]" />
                    {t('calculator.down')} ({downPayment}%)
                  </label>
                  <input
                    type="range"
                    min="5"
                    max="50"
                    step="1"
                    value={downPayment}
                    onChange={(e) => setDownPayment(Number(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#C9A84C]"
                  />
                  <div className="flex justify-between mt-2 text-sm">
                    <span className="text-gray-400">5%</span>
                    <span className="font-semibold text-[#C9A84C]">
                      {formatPrice(price * (downPayment / 100))}
                    </span>
                    <span className="text-gray-400">50%</span>
                  </div>
                </div>

                <div>
                  <label className={`flex items-center gap-2 text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'} mb-3`}>
                    <Percent className="w-5 h-5 text-[#C9A84C]" />
                    {t('calculator.rate')} ({rate}%)
                  </label>
                  <input
                    type="range"
                    min="2"
                    max="10"
                    step="0.1"
                    value={rate}
                    onChange={(e) => setRate(Number(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#C9A84C]"
                  />
                  <div className="flex justify-between mt-2 text-sm">
                    <span className="text-gray-400">2%</span>
                    <span className="font-semibold text-[#C9A84C]">{rate}%</span>
                    <span className="text-gray-400">10%</span>
                  </div>
                </div>

                <div>
                  <label className={`flex items-center gap-2 text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'} mb-3`}>
                    <Calendar className="w-5 h-5 text-[#C9A84C]" />
                    {t('calculator.term')} ({term} years)
                  </label>
                  <input
                    type="range"
                    min="10"
                    max="40"
                    step="5"
                    value={term}
                    onChange={(e) => setTerm(Number(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#C9A84C]"
                  />
                  <div className="flex justify-between mt-2 text-sm">
                    <span className="text-gray-400">10 yrs</span>
                    <span className="font-semibold text-[#C9A84C]">{term} years</span>
                    <span className="text-gray-400">40 yrs</span>
                  </div>
                </div>

                <button className="w-full bg-gradient-to-r from-[#C9A84C] to-[#A8893A] text-white py-4 rounded-xl font-medium hover:shadow-2xl hover:shadow-[#C9A84C]/30 transition-all transform hover:scale-[1.02] flex items-center justify-center gap-2">
                  <Calculator className="w-5 h-5" />
                  {t('calculator.calculate')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== BLOG SECTION ========== */}
      <section id="blog" className={`py-28 px-6 sm:px-10 ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 bg-[#C9A84C]/10 px-6 py-2 rounded-full border border-[#C9A84C]/20 mb-4">
              <Sparkles className="w-4 h-4 text-[#C9A84C]" />
              <span className="text-[#C9A84C] font-semibold tracking-widest uppercase text-sm">
                {t('blog.title')}
              </span>
            </div>
            <h2 className={`font-playfair text-4xl sm:text-5xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'} mt-4`}>
              {t('blog.title')} <span className="text-[#C9A84C]">{t('blog.subtitle')}</span>
            </h2>
            <p className={`mt-4 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'} text-lg`}>
              {t('blog.desc')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <div key={post.id} className={`${cardBgClass} rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border ${borderClass}`}>
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-md px-4 py-1.5 rounded-full text-white text-xs font-medium border border-[#C9A84C]/30">
                    {post.category}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 text-xs text-gray-400 mb-3">
                    <span>{post.date}</span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className={`font-playfair text-xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'} hover:text-[#C9A84C] transition-colors line-clamp-2`}>
                    {post.title}
                  </h3>
                  <p className={`${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'} text-sm mt-2 line-clamp-2`}>
                    {post.excerpt}
                  </p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-400'}`}>By {post.author}</span>
                    <button className="text-[#C9A84C] text-sm font-medium hover:underline flex items-center gap-1">
                      {t('blog.readMore')}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== CONTACT ========== */}
      <section id="contact" className={`py-28 px-6 sm:px-10 ${theme === 'dark' ? 'bg-gray-900' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 bg-[#C9A84C]/10 px-6 py-2 rounded-full border border-[#C9A84C]/20 mb-4">
              <Mail className="w-4 h-4 text-[#C9A84C]" />
              <span className="text-[#C9A84C] font-semibold tracking-widest uppercase text-sm">
                {t('contact.title')}
              </span>
            </div>
            <h2 className={`font-playfair text-4xl sm:text-5xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'} mt-4`}>
              {t('contact.title')} <span className="text-[#C9A84C]">{t('contact.subtitle')}</span>
            </h2>
            <p className={`mt-4 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'} text-lg`}>
              {t('contact.desc')}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className={`lg:col-span-1 ${theme === 'dark' ? 'bg-gray-800' : 'bg-[#FDF8F0]'} rounded-3xl p-8 shadow-xl border ${borderClass} hover:shadow-2xl transition-shadow`}>
              <h3 className={`font-playfair text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'} mb-6`}>
                {t('contact.info')}
              </h3>

              <div className="space-y-6">
                {[
                  { icon: MapPin, label: t('contact.address'), value: '123 Luxury Blvd, Beverly Hills, CA 90210' },
                  { icon: Phone, label: t('contact.phone'), value: '+1 (555) 123-4567' },
                  { icon: Mail, label: t('contact.email'), value: 'info@luxuryestates.com' },
                  { icon: Clock, label: t('contact.hours'), value: 'Mon - Sat: 9:00 AM - 8:00 PM' },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-4 p-3 rounded-xl hover:bg-[#C9A84C]/5 transition-colors group">
                    <div className="w-12 h-12 bg-[#C9A84C]/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-[#C9A84C] group-hover:text-white transition-colors">
                      <item.icon className="w-5 h-5 text-[#C9A84C] group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-400'}`}>{item.label}</p>
                      <p className={`${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'} font-medium`}>{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className={`mt-8 pt-8 border-t ${borderClass}`}>
                <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-400'} mb-4`}>{t('contact.follow')}</p>
                <div className="flex gap-4">
                  {['IG', 'IN', 'YT', 'FB'].map((social) => (
                    <a
                      key={social}
                      href="#"
                      className="w-12 h-12 bg-gray-100 dark:bg-gray-700 rounded-xl flex items-center justify-center hover:bg-[#C9A84C] hover:text-white transition-all text-gray-500 font-medium hover:scale-110 hover:shadow-xl"
                    >
                      {social}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className={`lg:col-span-2 ${theme === 'dark' ? 'bg-gray-800' : 'bg-[#FDF8F0]'} rounded-3xl p-8 shadow-xl border ${borderClass} hover:shadow-2xl transition-shadow`}>
              <form onSubmit={handleContactSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className={`block text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'} mb-2`}>
                      {t('contact.name')}
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleContactChange}
                      required
                      className={`w-full px-5 py-3.5 border ${borderClass} rounded-xl focus:border-[#C9A84C] focus:ring-4 focus:ring-[#C9A84C]/10 outline-none transition-all ${theme === 'dark' ? 'bg-gray-700 text-white' : 'bg-white'}`}
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className={`block text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'} mb-2`}>
                      {t('contact.email')}
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleContactChange}
                      required
                      className={`w-full px-5 py-3.5 border ${borderClass} rounded-xl focus:border-[#C9A84C] focus:ring-4 focus:ring-[#C9A84C]/10 outline-none transition-all ${theme === 'dark' ? 'bg-gray-700 text-white' : 'bg-white'}`}
                      placeholder={t('contact.emailPlaceholder')}
                    />
                  </div>
                </div>

                <div>
                  <label className={`block text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'} mb-2`}>
                    {t('contact.phone')}
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleContactChange}
                    className={`w-full px-5 py-3.5 border ${borderClass} rounded-xl focus:border-[#C9A84C] focus:ring-4 focus:ring-[#C9A84C]/10 outline-none transition-all ${theme === 'dark' ? 'bg-gray-700 text-white' : 'bg-white'}`}
                    placeholder={t('contact.phonePlaceholder')}
                  />
                </div>

                <div>
                  <label className={`block text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'} mb-2`}>
                    {t('contact.message')}
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleContactChange}
                    rows={4}
                    required
                    className={`w-full px-5 py-3.5 border ${borderClass} rounded-xl focus:border-[#C9A84C] focus:ring-4 focus:ring-[#C9A84C]/10 outline-none transition-all resize-none ${theme === 'dark' ? 'bg-gray-700 text-white' : 'bg-white'}`}
                    placeholder={t('contact.placeholder')}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-[#C9A84C] to-[#A8893A] text-white py-4 rounded-xl font-medium hover:shadow-2xl hover:shadow-[#C9A84C]/30 transition-all transform hover:scale-[1.02] flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  {isSubmitted ? t('contact.sent') : t('contact.send')}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ========== FOOTER ========== */}
      <footer className="bg-gradient-to-br from-[#0F141E] to-[#1A1A1A] text-gray-300 py-16 px-6 sm:px-10 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#C9A84C] to-[#A8893A] rounded-2xl flex items-center justify-center shadow-2xl">
                  <span className="text-white font-bold text-xl">L</span>
                </div>
                <div>
                  <span className="font-playfair text-2xl font-bold text-white">
                    Luxury <span className="text-[#C9A84C]">Estates</span>
                  </span>
                  <p className="text-xs text-gray-500">Premium Real Estate</p>
                </div>
              </div>
              <p className="text-sm text-gray-400 leading-relaxed">
                Redefining luxury real estate with unparalleled service and exclusive properties worldwide.
              </p>
              <div className="flex gap-4 mt-6">
                <a href="#" className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center hover:bg-[#C9A84C] hover:text-white transition-all">📸</a>
                <a href="#" className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center hover:bg-[#C9A84C] hover:text-white transition-all">💼</a>
                <a href="#" className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center hover:bg-[#C9A84C] hover:text-white transition-all">▶️</a>
                <a href="#" className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center hover:bg-[#C9A84C] hover:text-white transition-all">📘</a>
              </div>
            </div>

            <div>
              <h4 className="text-white font-semibold text-lg mb-4">Quick Links</h4>
              <ul className="space-y-3 text-sm">
                <li><a href="#properties" className="hover:text-[#C9A84C] transition-colors">Properties</a></li>
                <li><a href="#virtualtour" className="hover:text-[#C9A84C] transition-colors">Virtual Tour</a></li>
                <li><a href="#agents" className="hover:text-[#C9A84C] transition-colors">Agents</a></li>
                <li><a href="#calculator" className="hover:text-[#C9A84C] transition-colors">Calculator</a></li>
                <li><a href="#blog" className="hover:text-[#C9A84C] transition-colors">Blog</a></li>
                <li><a href="#contact" className="hover:text-[#C9A84C] transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold text-lg mb-4">Resources</h4>
              <ul className="space-y-3 text-sm">
                <li><a href="#" className="hover:text-[#C9A84C] transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-[#C9A84C] transition-colors">Buying Guide</a></li>
                <li><a href="#" className="hover:text-[#C9A84C] transition-colors">Selling Guide</a></li>
                <li><a href="#" className="hover:text-[#C9A84C] transition-colors">FAQ</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold text-lg mb-4">Contact</h4>
              <ul className="space-y-3 text-sm">
                <li className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-[#C9A84C] flex-shrink-0" />
                  <span className="text-gray-400">123 Luxury Blvd, Beverly Hills</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#C9A84C] flex-shrink-0" />
                  <span className="text-gray-400">+1 (555) 123-4567</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#C9A84C] flex-shrink-0" />
                  <span className="text-gray-400">info@luxuryestates.com</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-white/5 text-sm text-gray-500 flex flex-col md:flex-row justify-between items-center">
            <p>&copy; {new Date().getFullYear()} Luxury Estates. {t('footer.rights')}</p>
            <p className="mt-2 md:mt-0 flex items-center gap-2">
              {t('footer.built')} <span className="text-[#C9A84C]">♥</span> Next.js, TypeScript & Tailwind CSS
            </p>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes shimmer {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
      `}</style>
    </div>
  );
}