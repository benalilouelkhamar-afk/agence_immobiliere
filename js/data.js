/* =========================================================
   Données du site — modifier ici les logements et contacts
   ========================================================= */
const AGENCE = {
  nom: "Agence Immobilière Marrakech",
  tel: "0625741005",
  telAffiche: "06 25 74 10 05",
  whatsapp: "212777251830",
  whatsappAffiche: "07 77 25 18 30",
  email: "haddadik129@gmail.com",
  adresse: "Guéliz, Marrakech, Maroc",
  instagram: "https://www.instagram.com/agence_immobiliere_marrakech/",
  instagramNom: "@agence_immobiliere_marrakech"
};

/* prix: nombre en MAD par nuit, ou null => "Prix sur demande" */
const LOGEMENTS = [
  {
    id: "villa-ourika",
    type: "villa",
    nom: "Villa de luxe avec piscine",
    lieu: "Route de l'Ourika, Marrakech",
    zone: "ourika",
    prix: 1800,
    badge: "Coup de cœur",
    voyageurs: 10,
    chambres: 5,
    sdb: 4,
    surface: "Jardin + piscine",
    resume: "Villa contemporaine avec grande piscine, jardin de palmiers et salons spacieux. Idéale pour les familles et les groupes.",
    description: [
      "Une villa d'architecte au calme, à quelques minutes de Marrakech sur la route de l'Ourika. Grandes baies vitrées, sols en marbre et décoration soignée : tout est pensé pour un séjour confortable.",
      "À l'extérieur, une grande piscine bordée de transats et de parasols, un jardin planté de palmiers et de cactus, et plusieurs coins salon pour profiter du soleil."
    ],
    equipements: ["Piscine privée", "Jardin & palmiers", "Wi-Fi", "Climatisation", "Cuisine équipée", "Parking privé", "Salon marocain", "Linge de maison fourni"],
    images: [
      "images/villa-piscine.jpg",
      "images/villa-sejour.jpg",
      "images/villa-salon-marocain.jpg",
      "images/villa-chambre.jpg",
      "images/villa-piscine-jardin.jpg",
      "images/villa-facade.jpg",
      "images/villa-jardin.jpg",
      "images/villa-deco.jpg",
      "images/villa-entree.jpg"
    ]
  },
  {
    id: "abwab-gueliz",
    type: "appartement",
    nom: "Appartement Abwab Guéliz",
    lieu: "Résidence Abwab, Guéliz",
    zone: "gueliz",
    prix: null,
    badge: "Résidence sécurisée",
    voyageurs: 4,
    chambres: 2,
    sdb: 1,
    surface: "Location à la nuit ou au mois",
    resume: "Appartement meublé dans une résidence sécurisée, salon confortable, cuisine équipée et chambre lumineuse.",
    description: [
      "Un appartement pratique et bien entretenu dans la résidence Abwab, au cœur de Guéliz. Idéal pour un séjour court ou une location au mois.",
      "Salon avec canapé, cuisine équipée (plaques, micro-ondes, machine à laver), chambre avec lit double et salle d'eau moderne."
    ],
    equipements: ["Wi-Fi", "Climatisation", "Cuisine équipée", "Machine à laver", "Résidence sécurisée", "Ascenseur", "Linge de maison fourni", "Proche commerces"],
    images: [
      "images/appart-salon.jpg",
      "images/appart-chambre.jpg",
      "images/appart-cuisine.jpg",
      "images/gueliz-residence.jpg"
    ]
  },
  {
    id: "appartement-gueliz",
    type: "appartement",
    nom: "Appartement Guéliz",
    lieu: "Guéliz, Marrakech",
    zone: "gueliz",
    prix: null,
    badge: "Centre-ville",
    voyageurs: 5,
    chambres: 2,
    sdb: 1,
    surface: "Haut standing",
    resume: "Appartement meublé haut standing, salon spacieux et cuisine équipée, à deux pas des cafés et boutiques.",
    description: [
      "Appartement lumineux en plein Guéliz, le quartier moderne de Marrakech. Restaurants, boutiques et transports sont accessibles à pied.",
      "Parfait pour les familles ou les amis qui veulent profiter de la ville."
    ],
    equipements: ["Wi-Fi", "Climatisation", "Cuisine équipée", "Télévision", "Balcon", "Linge de maison fourni"],
    images: [
      "images/gueliz-residence.jpg",
      "images/appart-salon.jpg",
      "images/appart-chambre.jpg",
      "images/appart-cuisine.jpg"
    ]
  },
  {
    id: "studio-gueliz",
    type: "studio",
    nom: "Studio Guéliz",
    lieu: "Guéliz, Marrakech",
    zone: "gueliz",
    prix: null,
    badge: "Idéal couple",
    voyageurs: 2,
    chambres: 1,
    sdb: 1,
    surface: "Studio meublé",
    resume: "Studio moderne et confortable, parfait pour un couple ou un voyage d'affaires.",
    description: [
      "Un studio moderne, propre et bien équipé, idéal pour un couple ou un déplacement professionnel.",
      "Situé à Guéliz, proche de tout : cafés, gare, centres commerciaux et Médina en quelques minutes."
    ],
    equipements: ["Wi-Fi", "Climatisation", "Coin cuisine", "Télévision", "Linge de maison fourni", "Arrivée autonome possible"],
    images: [
      "images/appart-chambre.jpg",
      "images/appart-cuisine.jpg",
      "images/gueliz-residence.jpg"
    ]
  }
];
