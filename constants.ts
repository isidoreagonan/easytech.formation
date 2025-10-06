
import { Course, Package, Testimonial } from './types';

export const COURSES_DATA: Record<string, Course | Package> = {
  'canva-pro': {
    id: 'canva-pro',
    name: 'Canva Pro Mastery',
    subtitle: 'Design graphique professionnel',
    description: 'Maîtrisez Canva Pro avec les templates IA et techniques avancées de design',
    price: 2000,
    currency: 'FCFA',
    image: 'https://i.postimg.cc/bwcnHSn8/Canva.png',
    category: 'design',
    duration: '4 semaines intensives',
    level: 'Débutant à Intermédiaire',
    modules: 12,
    certificates: 'Certificat professionnel inclus',
    tools_included: 'Accès Canva Pro pendant 3 mois',
    bonus: 'Templates exclusifs + Formation IA design',
    features: ['Design IA avancé', 'Templates exclusifs', '12 modules pratiques', 'Certificat professionnel']
  },
  'veo3': {
    id: 'veo3', 
    name: 'Veo3 IA Video Creator',
    subtitle: 'Vidéos IA de nouvelle génération',
    description: 'Créez des vidéos IA professionnelles avec Veo3 et monétisez vos créations',
    price: 2500,
    currency: 'FCFA', 
    image: 'https://i.postimg.cc/nzk2NYvC/veo-3.jpg',
    category: 'video',
    duration: '6 semaines intensives',
    level: 'Intermédiaire',
    modules: 18,
    certificates: 'Certificat expert IA vidéo',
    tools_included: 'Accès premium Veo3',
    bonus: 'Scripts IA + Techniques secrètes de monétisation',
    features: ['IA Vidéo avancée', 'Scripts automatisés', '18 modules experts', 'Monétisation TikTok']
  },
  'capcut-pro': {
    id: 'capcut-pro',
    name: 'CapCut Pro Viral Edition',
    subtitle: 'Montage vidéo viral mastery', 
    description: 'Techniques avancées CapCut Pro + stratégies pour créer du contenu viral',
    price: 2000,
    currency: 'FCFA',
    image: 'https://i.postimg.cc/9fyJYj0x/Cap-Cut-Pro.jpg',
    category: 'video',
    duration: '4 semaines intensives', 
    level: 'Débutant à Avancé',
    modules: 15,
    certificates: 'Certificat montage viral',
    tools_included: 'CapCut Pro + plugins exclusifs',
    bonus: 'Banque d\'effets viraux + Stratégies TikTok/Reels',
    features: ['Montage viral pro', 'Effets exclusifs', '15 modules intensifs', 'Stratégies réseaux']
  },
  'perplexity-pro': {
    id: 'perplexity-pro',
    name: 'Perplexity Pro Access',
    subtitle: 'IA de recherche avancée',
    description: 'Accès complet Perplexity Pro pour 12 mois + formation utilisation avancée',
    price: 1000,
    currency: 'FCFA',
    image: 'https://i.postimg.cc/rp5QNLsn/perplexity-ai-pro-12-month-subscription.webp',
    category: 'ai',
    duration: '12 mois d\'accès',
    level: 'Tous niveaux',
    modules: 5,
    certificates: 'Guide d\'utilisation expert',
    tools_included: 'Compte Perplexity Pro complet',
    bonus: 'Formation recherche IA + Prompts secrets',
    features: ['Recherche IA avancée', 'Prompts secrets', '12 mois d\'accès', 'Formation incluse']
  },
  'pack-pro': {
    id: 'pack-pro',
    name: 'Pack Pro Creator', 
    subtitle: 'Canva + Veo3 + Suivi VIP',
    description: 'Combinaison parfaite design + vidéo IA avec suivi personnalisé d\'Isidore',
    price: 4000,
    original_price: 7000,
    savings: 3000,
    currency: 'FCFA',
    image: 'https://i.postimg.cc/Px2bSfj7/best-choice-vector-776674-1049300.jpg',
    category: 'packages',
    includes: [
      'Formation Canva Pro complète',
      'Formation Veo3 IA Video', 
      '1 mois de suivi personnalisé avec Isidore',
      '1 site IA personnalisé créé pour vous',
      'Stratégies de monétisation TikTok exclusives',
      'Accès groupes privés Telegram',
      'Support prioritaire 24h/24'
    ],
    duration: '2 mois intensifs',
    popular: false,
    badge: 'BEST VALUE'
  },
  'pack-ultime': {
    id: 'pack-ultime',
    name: 'Pack Ultime Elite',
    subtitle: 'Accès VIP complet + IA secrètes', 
    description: 'L\'expérience EASYTECH complète avec accès aux outils IA les plus avancés',
    price: 5000,
    original_price: 8000, 
    savings: 3000,
    currency: 'FCFA',
    image: 'https://i.postimg.cc/g2FhqLhp/u9-PNn-F19ujh-URVm-R1w0a-Tctz-BLAm5-Ig-PPd-RKy9k-W.png',
    category: 'packages',
    includes: [
      'TOUTES les formations EASYTECH',
      '2 mois de suivi intensif avec Isidore', 
      '2 sites IA entièrement personnalisés',
      'Accès Discord VIP avec Isidore',
      'IA secrètes et outils cachés',
      'Formation automation et scaling',
      'Stratégies monétisation avancées',
      'Mentoring 1-on-1 hebdomadaire',
      'Accès à vie aux nouvelles formations',
      'Certification officielle EASYTECH'
    ],
    duration: '3 mois + accès à vie',
    popular: true,
    badge: 'MOST POPULAR'
  }
};

export const TESTIMONIALS_DATA: Testimonial[] = [
    {
      name: 'Marie Kouassi',
      country: 'Côte d\'Ivoire', 
      course: 'Pack Pro',
      text: 'Grâce à EASYTECH et Isidore, j\'ai lancé mon agence de design en 6 semaines ! Les formations sont incroyables et le suivi personnalisé fait toute la différence.',
      rating: 5,
      revenue: '50,000 FCFA/mois',
      avatar: '👩🏾‍💼'
    },
    {
      name: 'Jean-Baptiste Mensah', 
      country: 'Togo',
      course: 'Veo3 + CapCut Pro',
      text: 'J\'ai créé ma chaîne YouTube qui fait maintenant 100K vues/mois ! Les techniques d\'Isidore sont révolutionnaires.',
      rating: 5,
      revenue: '75,000 FCFA/mois', 
      avatar: '👨🏿‍🎨'
    },
    {
      name: 'Aminata Diallo',
      country: 'Sénégal',
      course: 'Pack Ultime', 
      text: 'Le Pack Ultime m\'a transformée ! Mes 2 sites IA génèrent maintenant plus que mon ancien salaire. Merci Isidore !',
      rating: 5,
      revenue: '150,000 FCFA/mois',
      avatar: '👩🏾‍💻'
    }
  ];

export const AI_KNOWLEDGE_BASE = {
  platform: {
    name: 'EASYTECH 3.0 Ultra-Tech',
    tagline: 'Académie Digitale de Nouvelle Génération',
    creator: 'Isidore AGONAN',
    version: '3.0 Ultra-Tech',
    launch_year: '2025',
    mission: 'Démocratiser l\'accès aux compétences digitales de pointe en Afrique avec l\'IA',
    contact: {
      whatsapp: '+229 57 38 58 85',
      email: 'isidoreagonan@gmail.com',
      whatsapp_url: 'https://wa.me/22957385885',
      support_hours: '7j/7 - 24h/24',
      response_time: '< 2 heures'
    }
  },
  courses: COURSES_DATA,
  features: [
    '🎯 Formations 100% pratiques et actionnables',
    '👨‍🏫 Suivi personnalisé par Isidore AGONAN',
    '🔥 Accès aux outils PRO les plus récents', 
    '💎 Communauté Discord VIP exclusive',
    '🤖 Sites IA personnalisés inclus',
    '📞 Support technique 7j/7',
    '🔄 Mises à jour gratuites à vie',
    '🏆 Certificats officiels de completion',
    '💰 Stratégies de monétisation prouvées',
    '🚀 Accès aux IA secrètes (Pack Ultime)'
  ],
  testimonials: TESTIMONIALS_DATA,
  policies: {
    refund: 'Garantie satisfait ou remboursé de 7 jours. Si vous suivez le programme et n\'êtes pas satisfait, remboursement intégral sur simple demande avec justificatifs d\'efforts.',
    usage: 'Les formations sont fournies à des fins éducatives. Le partage non autorisé des accès est interdit. Toute utilisation frauduleuse entraînera la suspension immédiate du compte.',
    privacy: 'Nous collectons nom, pays, email et informations de transactions pour fournir nos services. Toutes les données sont stockées de manière sécurisée.',
    payment: 'Paiement 100% sécurisé via FedaPay. Accepte Mobile Money, cartes bancaires et virements. Confirmation instantanée et accès immédiat après paiement.',
    support: 'Support 7j/7 via WhatsApp (+229 57 38 58 85), email (isidoreagonan@gmail.com), et chat IA 24h/24. Temps de réponse moyen : moins de 2 heures.'
  }
};
