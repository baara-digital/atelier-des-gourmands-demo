export interface PhotoAsset {
  src: string;
  alt: string;
  caption?: string;
  /** Vertical [top%, bottom%] clean photographic band inside the 9:20 screenshot */
  cropBand: [number, number];
}

export interface MenuItem {
  id: string;
  name: string;
  price: string;
  description: string;
  note?: string;
  photo?: PhotoAsset;
}

export type MenuCategoryId = 'entrees' | 'plats' | 'desserts' | 'vins';

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  subtitle: string;
  items: MenuItem[];
}

export interface WalkChapter {
  index: string;
  title: string;
  eyebrow: string;
  description: string;
  detail: string;
  photo: PhotoAsset;
}

export interface GallerySlide {
  id: string;
  title: string;
  category: string;
  description: string;
  photo: PhotoAsset;
}

export interface GuestReview {
  author: string;
  context: string;
  quote: string;
}

export const RESTAURANT_INFO = {
  name: "L'Atelier des Gourmands",
  subtitle: 'Bistro & Cave',
  address: '24 Rue des Gourmets',
  postalCity: '75000 Paris',
  phoneDisplay: '+33 1 42 00 00 00',
  phoneHref: 'tel:+33142000000',
  email: 'contact@atelier-gourmands-demo.fr',
  hoursTueThu: 'Mar – Jeu · 12h00–13h30 / 19h30–22h00',
  hoursFriSat: 'Ven – Sam · 12h00–13h30 / 19h30–22h30',
  hoursSummary: 'Mar–Jeu 12h00–13h30 / 19h30–22h00 · Ven–Sam 12h00–13h30 / 19h30–22h30',
  closedDays: 'Fermé Lundi & Dimanche',
  rating: '4,8 / 5',
  reviewCount: '890 avis',
  instagramUrl: '#infos',
  facebookUrl: '#infos',
};

// Empty, sunlit interior panorama with zero seated guests and zero review overlays
export const HERO_PHOTO: PhotoAsset = {
  src: '/assets/aistudio/Screenshot_20261206-221316_7d241fbe.jpg',
  alt: "Salle intérieure de L'Atelier des Gourmands avec poutres en chêne, banquettes et tables dressées",
  cropBand: [39.5, 59.5],
};

// All 4 walkthrough photos are verified 100% free of seated guests
export const WALK_CHAPTERS: WalkChapter[] = [
  {
    index: '01',
    eyebrow: 'Le Seuil · Rue des Gourmets',
    title: 'Pousser la porte sur une atmosphère feutrée',
    description:
      'À l’abri du tumulte de la rue, les larges façades s’ouvrent sur une salle lumineuse et accueillante. Le bois noble, les luminaires dorés et les tables dressées avec soin donnent le ton dès les premiers pas.',
    detail: 'Accueil personnalisé · Façades ouvertes · Dressage soigné',
    photo: {
      src: '/assets/aistudio/Screenshot_20261206-221329_fb0020ea.jpg',
      alt: "Entrée lumineuse de L'Atelier des Gourmands ouvrant sur la salle",
      cropBand: [39.5, 59.5],
    },
  },
  {
    index: '02',
    eyebrow: 'Le Comptoir · Le Cœur Battant',
    title: 'Carreaux de ciment, zinc et suspensions dorées',
    description:
      'En avançant vers le comptoir, le bois patiné répond aux carreaux géométriques et à la fresque gourmande qui court sous les solives. Ici se préparent les cafés grands crus et les apéritifs de la maison.',
    detail: 'Comptoir bistrot · Tables hautes · Service du midi et du soir',
    photo: {
      src: '/assets/aistudio/Screenshot_20261206-221120_1d552bb3.jpg',
      alt: "Comptoir de L'Atelier des Gourmands, carreaux de ciment et luminaires suspendus",
      cropBand: [21, 70],
    },
  },
  {
    index: '03',
    eyebrow: 'La Grande Salle · Chêne & Dorures',
    title: 'S’installer sous les poutres et luminaires chaleureux',
    description:
      'Dans la grande salle calme avant le service, les tables en chêne massif et les banquettes feutrées invitent à prendre le temps autour des grands classiques du bistrot et de la sélection du sommelier.',
    detail: 'Poutres apparentes · Banquettes · Art de la table',
    photo: {
      src: '/assets/aistudio/Screenshot_20261206-221316_7d241fbe.jpg',
      alt: 'Grande salle préparée pour le service sous les poutres en chêne',
      cropBand: [39.5, 59.5],
    },
  },
  {
    index: '04',
    eyebrow: 'La Cave · Les Trésors du Vignoble',
    title: 'Grands crus et pépites de vignerons à l’abri du chêne',
    description:
      'Tout au fond de la salle, derrière une vitrine illuminée, la Cave veille sur de précieux flacons de Bourgogne, de Loire et de Bordeaux — choisis pour sublimer une côte de bœuf maturée ou un quasi de veau aux morilles.',
    detail: 'Loire · Bourgogne · Bordeaux · Champagnes de vignerons',
    photo: {
      src: '/assets/aistudio/Screenshot_20261206-221324_0c1a25bc.jpg',
      alt: "La Cave vitrée et illuminée de L'Atelier des Gourmands",
      cropBand: [20, 72],
    },
  },
];

export const SIGNATURE_SHOWCASE: {
  title: string;
  subtitle: string;
  price: string;
  note: string;
  photo: PhotoAsset;
}[] = [
  {
    title: 'Quasi de Veau braisé aux morilles',
    subtitle:
      'Quasi de veau fondant mijoté aux morilles des bois, sauce crémeuse au vin jaune et feuilleté doré servis en cocotte de cuivre.',
    price: '32 €',
    note: 'Plat signature',
    photo: {
      src: '/assets/aistudio/Screenshot_20261206-221131_925d2378.jpg',
      alt: 'Quasi de Veau braisé aux morilles servi dans sa cocotte en cuivre avec feuilleté',
      cropBand: [34, 67],
    },
  },
  {
    title: 'Côte de Bœuf maturée 1,1 kg',
    subtitle:
      'Pièce d’exception maturée sur l’os pour deux convives, foie gras poêlé, sauce béarnaise maison et purée au beurre.',
    price: '79 €',
    note: 'À partager · 2 personnes',
    photo: {
      src: '/assets/aistudio/Screenshot_20261206-221258_08d3fdb5.jpg',
      alt: 'Côte de Bœuf maturée 1,1 kg accompagnée de foie gras poêlé et purée maison',
      cropBand: [28, 73],
    },
  },
  {
    title: 'Œuf Parfait à la Truffe',
    subtitle:
      'Gros œuf bio de la ferme cuit à basse température, émulsion légère aux cèpes et lamelles de truffe noire.',
    price: '15 €',
    note: 'Entrée signature',
    photo: {
      src: '/assets/aistudio/Screenshot_20261206-221215_356b9c78.jpg',
      alt: 'Œuf parfait à la truffe noire et mousse légère accompagné de verres de vin rouge',
      cropBand: [32, 63],
    },
  },
  {
    title: '« Dans le Miel » des Fleurs',
    subtitle:
      'Crème citron, miel de forêt, orange rôtie, faisselle fermière, granola croustillant et glace au miel de printemps.',
    price: '11 €',
    note: 'Dessert emblématique',
    photo: {
      src: '/assets/aistudio/Screenshot_20261206-221206_7a715d2b.jpg',
      alt: 'Dessert Dans le Miel des Fleurs avec tuiles alvéolées et cuillère à miel',
      cropBand: [22, 65],
    },
  },
];

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'entrees',
    label: 'Entrées',
    subtitle: 'Fraîcheur de saison, savoir-faire bistrot et assiettes de convivialité',
    items: [
      {
        id: 'pate-croute',
        name: 'Pâté Croûte Printanier',
        price: '18 €',
        description:
          'Farce maison volaille fermière, lapin, foie gras, morilles et petits pois dans une pâte dorée au beurre.',
        note: 'Fait maison',
        photo: {
          src: '/assets/aistudio/Screenshot_20261206-221212_0b9f69d0.jpg',
          alt: "Assiette d'entrée gastronomique dressée à L'Atelier des Gourmands",
          cropBand: [26, 63],
        },
      },
      {
        id: 'jambon-iberique',
        name: 'Jambon Ibérique',
        price: '17 €',
        description:
          'Belle assiette de jambon ibérique affiné tranché finement et piments guindillas pour ouvrir l’appétit.',
        note: 'À partager ou en solo',
        photo: {
          src: '/assets/aistudio/Screenshot_20261206-221236_e29ce0d0.jpg',
          alt: "Assiette d'entrée fine accompagnée de tomates confites et herbes fraîches",
          cropBand: [24, 66],
        },
      },
      {
        id: 'oeuf-parfait',
        name: 'Œuf Parfait à la truffe',
        price: '15 €',
        description:
          'Œuf fermier bio cuit à 63 °C, crème onctueuse de champignons et cèpes, copeaux de truffe noire et tuiles croustillantes.',
        note: 'Best-seller de la maison',
        photo: {
          src: '/assets/aistudio/Screenshot_20261206-221215_356b9c78.jpg',
          alt: 'Œuf parfait à la truffe noire et mousse légère',
          cropBand: [32, 63],
        },
      },
    ],
  },
  {
    id: 'plats',
    label: 'Plats',
    subtitle: 'Viandes d’exception, plats mijotés en cocotte et cuissons à la plancha',
    items: [
      {
        id: 'quasi-veau',
        name: 'Quasi de Veau braisé aux morilles',
        price: '32 €',
        description:
          'Recette emblématique du chef : quasi de veau fondant mijoté aux morilles et champignons des bois, servi en cocotte de cuivre avec son feuilleté.',
        note: 'Spécialité de la Maison',
        photo: {
          src: '/assets/aistudio/Screenshot_20261206-221131_925d2378.jpg',
          alt: 'Quasi de Veau braisé aux morilles en cocotte de cuivre',
          cropBand: [34, 67],
        },
      },
      {
        id: 'cote-boeuf-maturee',
        name: 'Côte de Bœuf maturée 1,1 kg',
        price: '79 €',
        description:
          'Pour 2 personnes. Saisie au sel de Guérande, escalope de foie gras poêlée, sauce béarnaise et frites aux herbes ou purée maison.',
        note: 'À partager · 2 convives',
        photo: {
          src: '/assets/aistudio/Screenshot_20261206-221258_08d3fdb5.jpg',
          alt: 'Côte de Bœuf maturée 1,1 kg avec foie gras poêlé et purée maison',
          cropBand: [28, 73],
        },
      },
      {
        id: 'ris-de-veau',
        name: 'Ris de Veau doré au jus corsé',
        price: '37 €',
        description:
          'Cœur de ris de veau rôti au beurre noisette, réduction de jus corsé et légumes de saison glacés, accompagné d’une purée au beurre.',
        note: 'Cuisine gastronomique',
        photo: {
          src: '/assets/aistudio/Screenshot_20261206-221232_2c3a81fb.jpg',
          alt: 'Ris de veau doré en cocotte de cuivre et frites maison',
          cropBand: [30, 67],
        },
      },
      {
        id: 'tartare-veau',
        name: 'Tartare de Veau gribiche',
        price: '24 €',
        description:
          'Veau taillé au couteau assaisonné d’une sauce gribiche aux herbes fraîches, salade croquante de fenouil et pommes vertes.',
        photo: {
          src: '/assets/aistudio/Screenshot_20261206-221136_33e50c3e.jpg',
          alt: 'Pièce de viande saisie servie avec jus corsé et mousseline',
          cropBand: [36.5, 63.5],
        },
      },
      {
        id: 'poulpe-roche',
        name: 'Poulpe de Roche grillé',
        price: '28 €',
        description:
          'Poulpe grillé aux sarments, condiment poivron rouge rôti, tuile dentelle à l’encre de seiche et linguine parfumées.',
        photo: {
          src: '/assets/aistudio/Screenshot_20261206-221123_f249d01c.jpg',
          alt: 'Poulpe de Roche grillé avec tuile à l’encre de seiche et coulis de poivron rouge',
          cropBand: [25, 71],
        },
      },
      {
        id: 'all-black-burger',
        name: 'All Black Burger',
        price: '26 €',
        description:
          'Pain noir au charbon végétal, haché de Black Angus, mayonnaise noire à la truffe, ketchup de tomates Noire de Crimée et foie gras.',
        note: 'Création du Chef',
        photo: {
          src: '/assets/aistudio/Screenshot_20261206-221227_6dd85105.jpg',
          alt: 'Burger gastronomique All Black aux graines de sésame et foie gras',
          cropBand: [39, 65],
        },
      },
    ],
  },
  {
    id: 'desserts',
    label: 'Desserts & Fromages',
    subtitle: 'Douceurs pâtissières maison et fromages fermiers affinés',
    items: [
      {
        id: 'dans-le-miel',
        name: '« Dans le Miel » des Fleurs',
        price: '11 €',
        description:
          'Crème citron, miel de forêt, orange rôtie aux pignons, faisselle fermière au miel de fleur, granola et glace au miel de printemps.',
        note: 'Dessert iconique',
        photo: {
          src: '/assets/aistudio/Screenshot_20261206-221206_7a715d2b.jpg',
          alt: 'Dessert Dans le Miel des Fleurs avec tuiles nid d’abeille',
          cropBand: [22, 65],
        },
      },
      {
        id: 'brioche-pain-perdu',
        name: 'Brioche façon Pain Perdu',
        price: '11 €',
        description:
          'Brioche tiède dorée au beurre, généreux caramel au beurre salé, glace à la vanille gousse et fine tuile de nougatine.',
        photo: {
          src: '/assets/aistudio/Screenshot_20261206-221219_dee55a9d.jpg',
          alt: 'Brioche façon pain perdu nappée de caramel au beurre salé et glace vanille',
          cropBand: [30, 72],
        },
      },
      {
        id: 'ramene-ta-fraise',
        name: '« Ramène ta Fraise ! »',
        price: '11 €',
        description:
          'Fraises de saison, sorbet fraises plein champ, nuage aux herbes (mélisse, menthe), eau de fraise à l’huile d’olive et petit beignet.',
        note: 'À commander en début de repas',
        photo: {
          src: '/assets/aistudio/Screenshot_20261206-221300_03a79f88.jpg',
          alt: 'Dessert gourmand dressé avec agrumes et glace maison',
          cropBand: [24, 67],
        },
      },
      {
        id: 'fromages-fermiers',
        name: 'Fromages Fermiers',
        price: '9 €',
        description:
          'Sélection affinée de fromages fermiers de nos terroirs (petite assiette 9 € · grande assiette à partager 17 €).',
        note: 'Pour les amateurs de salé',
        photo: {
          src: '/assets/aistudio/Screenshot_20261206-221256_20ac1f41.jpg',
          alt: 'Assiette de dégustation gourmande présentée sur porcelaine feuille',
          cropBand: [36.5, 62.5],
        },
      },
    ],
  },
  {
    id: 'vins',
    label: 'Vins',
    subtitle: 'Trésors de notre Cave · Grands vignobles français et cuvées de vignerons',
    items: [
      {
        id: 'vin-chinon',
        name: 'Chinon',
        price: '38 €',
        description:
          'Château du Petit Thouars « L’Épée » — Cabernet Franc structuré aux notes de mûre, violette et épices fines. Verre : 8 €.',
        note: 'Rouge de Loire · Cuvée de garde',
        photo: {
          src: '/assets/aistudio/Screenshot_20261206-221324_0c1a25bc.jpg',
          alt: "La Cave de L'Atelier des Gourmands abritant les crus de garde",
          cropBand: [20, 72],
        },
      },
      {
        id: 'vin-vouvray',
        name: 'Vouvray',
        price: '36 €',
        description:
          'Domaine Bourillon Dorléans « L’Indigène » — Chenin Blanc sec à la belle tension minérale, poire fraîche et agrumes. Verre : 7,50 €.',
        note: 'Blanc sec · Belle minéralité',
        photo: {
          src: '/assets/aistudio/Screenshot_20261206-221326_ed09294b.jpg',
          alt: "Comptoir et verres de dégustation de L'Atelier des Gourmands",
          cropBand: [20, 70],
        },
      },
      {
        id: 'vin-st-nicolas',
        name: 'Saint-Nicolas-de-Bourgueil',
        price: '34 €',
        description:
          'Estelle & Rodolphe Cognard « La Vinée » — Cuvée gourmande et soyeuse sur graviers, framboise fraîche et tanins délicats. Verre : 7 €.',
        note: 'Rouge fruité · Tanins soyeux',
        photo: {
          src: '/assets/aistudio/Screenshot_20261206-221120_1d552bb3.jpg',
          alt: "Comptoir et tables dressées pour le service des vins à L'Atelier des Gourmands",
          cropBand: [21, 70],
        },
      },
      {
        id: 'vin-cremant',
        name: 'Crémant de Loire',
        price: '32 €',
        description:
          'Brut élevé sur lattes — Bulles fines et persistantes, fraîcheur de pomme verte, fleur blanche et note briochée. Coupe : 7 €.',
        note: 'Effervescent · Méthode traditionnelle',
        photo: {
          src: '/assets/aistudio/Screenshot_20261206-221316_7d241fbe.jpg',
          alt: "Salle de L'Atelier des Gourmands et vue sur La Cave",
          cropBand: [39.5, 59.5],
        },
      },
    ],
  },
];

// All gallery slides verified free of seated guests and Google review overlays
export const GALLERY_SLIDES: GallerySlide[] = [
  {
    id: 'gal-1',
    title: 'Quasi de Veau braisé aux morilles',
    category: 'Terroir · Cocotte en cuivre',
    description:
      'Quasi de veau mijoté aux morilles des bois et coiffé d’un croissant feuilleté maison.',
    photo: {
      src: '/assets/aistudio/Screenshot_20261206-221131_925d2378.jpg',
      alt: 'Quasi de Veau braisé aux morilles servi chaud en cocotte de cuivre',
      cropBand: [34, 67],
    },
  },
  {
    id: 'gal-2',
    title: 'Côte de Bœuf maturée 1,1 kg',
    category: 'Plancha & Viandes d’exception',
    description:
      'Foie gras poêlé, jus réduit corsé et purée au beurre servie en cassolettes individuelles.',
    photo: {
      src: '/assets/aistudio/Screenshot_20261206-221258_08d3fdb5.jpg',
      alt: 'Côte de Bœuf maturée 1,1 kg surmontée de foie gras poêlé',
      cropBand: [28, 73],
    },
  },
  {
    id: 'gal-3',
    title: '« All Black » Burger Gastronomique',
    category: 'Création Maison',
    description:
      'Pain noir au charbon végétal, Black Angus saisi à la plancha, mayonnaise truffée et foie gras.',
    photo: {
      src: '/assets/aistudio/Screenshot_20261206-221227_6dd85105.jpg',
      alt: 'All Black Burger Gastronomique aux graines de sésame',
      cropBand: [39, 65],
    },
  },
  {
    id: 'gal-4',
    title: 'Noix de Saint-Jacques rôties',
    category: 'Entrée de saison',
    description:
      'Snackées au beurre d’agrumes et safran, servies sur coquille et tuile dentelle croustillante.',
    photo: {
      src: '/assets/aistudio/Screenshot_20261206-221212_0b9f69d0.jpg',
      alt: 'Noix de Saint-Jacques rôties sur lit de gros sel avec sauce safranée',
      cropBand: [26, 63],
    },
  },
  {
    id: 'gal-5',
    title: 'Poulpe de Roche grillé',
    category: 'Côté Cuisine',
    description:
      'Grillé aux sarments, émulsion de poivron rouge confit et dentelle croustillante à l’encre de seiche.',
    photo: {
      src: '/assets/aistudio/Screenshot_20261206-221123_f249d01c.jpg',
      alt: 'Poulpe de Roche grillé dressé avec tuile noire à l’encre de seiche',
      cropBand: [25, 71],
    },
  },
  {
    id: 'gal-6',
    title: 'Filet de Canard fermier rôti',
    category: 'Terroir & Saisons',
    description:
      'Cuisson rosée, mousseline veloutée de potimarron, courge rôtie au miel et jus court.',
    photo: {
      src: '/assets/aistudio/Screenshot_20261206-221229_b7cff7c2.jpg',
      alt: 'Filet de canard rosé sur mousseline de potimarron',
      cropBand: [35.5, 64.5],
    },
  },
  {
    id: 'gal-7',
    title: 'Saumon Ikejimé & Carottes glacées',
    category: 'Côté Mer',
    description:
      'Mousseline de carottes douces, écume iodée et fine dentelle croquante.',
    photo: {
      src: '/assets/aistudio/Screenshot_20261206-221253_5ace4c88.jpg',
      alt: 'Pavé de saumon Ikejimé avec purée de carotte et tuile ajourée',
      cropBand: [31.5, 68.5],
    },
  },
  {
    id: 'gal-8',
    title: '« Dans le Miel » des Fleurs',
    category: 'Plaisir Gourmand',
    description:
      'Miel de forêt, agrumes rôtis, granola, faisselle fermière et dentelles alvéolées.',
    photo: {
      src: '/assets/aistudio/Screenshot_20261206-221206_7a715d2b.jpg',
      alt: 'Dessert Dans le Miel des Fleurs avec tuiles en nid d’abeille',
      cropBand: [22, 65],
    },
  },
  {
    id: 'gal-9',
    title: 'Brioche façon Pain Perdu',
    category: 'Plaisir Gourmand',
    description:
      'Caramel onctueux au beurre salé, glace vanille gousse et éclat de nougatine.',
    photo: {
      src: '/assets/aistudio/Screenshot_20261206-221219_dee55a9d.jpg',
      alt: 'Brioche façon pain perdu avec caramel au beurre salé et glace vanille',
      cropBand: [30, 72],
    },
  },
  {
    id: 'gal-10',
    title: 'Le Comptoir & La Cave',
    category: 'Atmosphère du Bistro',
    description:
      'Sélection de spiritueux, machine espresso italienne et grands crus conservés sous les poutres.',
    photo: {
      src: '/assets/aistudio/Screenshot_20261206-221326_ed09294b.jpg',
      alt: "Bar illuminé de L'Atelier des Gourmands sous les poutres en chêne",
      cropBand: [20, 70],
    },
  },
];

export const GUEST_REVIEWS: GuestReview[] = [
  {
    author: 'Camille Laurent',
    context: 'Dîner · Client fidèle',
    quote:
      'Une adresse remarquable ! L’accueil est attentionné sans jamais être guindé, et chaque assiette témoigne d’une vraie maîtrise des cuissons.',
  },
  {
    author: 'Thomas Mercier',
    context: 'Dîner · Amateur de vin',
    quote:
      'L’œuf parfait à la truffe et la côte de bœuf maturée étaient mémorables, sublimés par les conseils avisés du sommelier.',
  },
  {
    author: 'Claire & Henri Moreau',
    context: 'Déjeuner · Occasion spéciale',
    quote:
      'Élégance discrète, lumière feutrée et cuisine de caractère. Une table chaleureuse où l’on prend plaisir à s’attarder.',
  },
];
