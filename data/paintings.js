// PLACEHOLDER — titres, catégories, dimensions et statuts à confirmer avec le client.
// Les anciens fichiers asset/ ont été remplacés par de nouveaux (session 6) ;
// ce mapping est une hypothèse de départ basée sur le nom de fichier, à valider.
const paintings = [
  {
    id: 1,
    slug: "arbre",
    category: "nature",
    title_fr: "[Titre à confirmer] — Arbre",
    title_en: "[Title to confirm] — Tree",
    medium_fr: "Huile sur toile",
    medium_en: "Oil on canvas",
    dimensions: "À confirmer",
    year: 2024,
    status: "disponible",
    imgs: [
      { src: "asset/Arbre.jpg", label_fr: "Vue de face", label_en: "Front view", placeholder: false },
      { src: "", label_fr: "Vue de détail", label_en: "Detail view", placeholder: true },
      { src: "", label_fr: "Vue d'ensemble", label_en: "Overall view", placeholder: true },
      { src: "", label_fr: "Vue encadrée", label_en: "Framed view", placeholder: true }
    ]
  },
  {
    id: 2,
    slug: "montagne",
    category: "nature",
    title_fr: "[Titre à confirmer] — Montagne",
    title_en: "[Title to confirm] — Mountain",
    medium_fr: "Huile sur toile",
    medium_en: "Oil on canvas",
    dimensions: "À confirmer",
    year: 2024,
    status: "disponible",
    imgs: [
      { src: "asset/montagne.jpg", label_fr: "Vue de face", label_en: "Front view", placeholder: false },
      { src: "", label_fr: "Vue de détail", label_en: "Detail view", placeholder: true },
      { src: "", label_fr: "Vue d'ensemble", label_en: "Overall view", placeholder: true },
      { src: "", label_fr: "Vue encadrée", label_en: "Framed view", placeholder: true }
    ]
  },
  {
    id: 3,
    slug: "plongee",
    category: "nature",
    title_fr: "[Titre à confirmer] — Plongée",
    title_en: "[Title to confirm] — Dive",
    medium_fr: "Huile sur toile",
    medium_en: "Oil on canvas",
    dimensions: "À confirmer",
    year: 2024,
    status: "disponible",
    imgs: [
      { src: "asset/plongé.jpg", label_fr: "Vue de face", label_en: "Front view", placeholder: false },
      { src: "", label_fr: "Vue de détail", label_en: "Detail view", placeholder: true },
      { src: "", label_fr: "Vue d'ensemble", label_en: "Overall view", placeholder: true },
      { src: "", label_fr: "Vue encadrée", label_en: "Framed view", placeholder: true }
    ]
  },
  {
    id: 4,
    slug: "tortue",
    category: "animaux",
    title_fr: "[Titre à confirmer] — Tortue",
    title_en: "[Title to confirm] — Turtle",
    medium_fr: "Huile sur toile",
    medium_en: "Oil on canvas",
    dimensions: "À confirmer",
    year: 2024,
    status: "disponible",
    imgs: [
      { src: "asset/tortue.jpg", label_fr: "Vue de face", label_en: "Front view", placeholder: false },
      { src: "", label_fr: "Vue de détail", label_en: "Detail view", placeholder: true },
      { src: "", label_fr: "Vue d'ensemble", label_en: "Overall view", placeholder: true },
      { src: "", label_fr: "Vue encadrée", label_en: "Framed view", placeholder: true }
    ]
  },
  {
    id: 5,
    slug: "femme-du-desert",
    category: "portraits",
    title_fr: "[Titre à confirmer] — Femme du désert",
    title_en: "[Title to confirm] — Desert woman",
    medium_fr: "Huile sur toile",
    medium_en: "Oil on canvas",
    dimensions: "À confirmer",
    year: 2024,
    status: "disponible",
    imgs: [
      { src: "asset/femme du désert.jpg", label_fr: "Vue de face", label_en: "Front view", placeholder: false },
      { src: "", label_fr: "Vue de détail", label_en: "Detail view", placeholder: true },
      { src: "", label_fr: "Vue d'ensemble", label_en: "Overall view", placeholder: true },
      { src: "", label_fr: "Vue encadrée", label_en: "Framed view", placeholder: true }
    ]
  },
  {
    id: 6,
    slug: "maman",
    category: "portraits",
    title_fr: "[Titre à confirmer] — Maman",
    title_en: "[Title to confirm] — Mother",
    medium_fr: "Huile sur toile",
    medium_en: "Oil on canvas",
    dimensions: "À confirmer",
    year: 2024,
    status: "disponible",
    imgs: [
      { src: "asset/maman.jpg", label_fr: "Vue de face", label_en: "Front view", placeholder: false },
      { src: "", label_fr: "Vue de détail", label_en: "Detail view", placeholder: true },
      { src: "", label_fr: "Vue d'ensemble", label_en: "Overall view", placeholder: true },
      { src: "", label_fr: "Vue encadrée", label_en: "Framed view", placeholder: true }
    ]
  },
  {
    id: 7,
    slug: "mamie",
    category: "portraits",
    title_fr: "[Titre à confirmer] — Mamie",
    title_en: "[Title to confirm] — Grandmother",
    medium_fr: "Huile sur toile",
    medium_en: "Oil on canvas",
    dimensions: "À confirmer",
    year: 2024,
    status: "disponible",
    imgs: [
      { src: "asset/mamie.jpg", label_fr: "Vue de face", label_en: "Front view", placeholder: false },
      { src: "", label_fr: "Vue de détail", label_en: "Detail view", placeholder: true },
      { src: "", label_fr: "Vue d'ensemble", label_en: "Overall view", placeholder: true },
      { src: "", label_fr: "Vue encadrée", label_en: "Framed view", placeholder: true }
    ]
  },
  {
    id: 8,
    slug: "monsieur",
    category: "portraits",
    title_fr: "[Titre à confirmer] — Monsieur",
    title_en: "[Title to confirm] — Man",
    medium_fr: "Huile sur toile",
    medium_en: "Oil on canvas",
    dimensions: "À confirmer",
    year: 2024,
    status: "disponible",
    imgs: [
      { src: "asset/monsieur.jpg", label_fr: "Vue de face", label_en: "Front view", placeholder: false },
      { src: "", label_fr: "Vue de détail", label_en: "Detail view", placeholder: true },
      { src: "", label_fr: "Vue d'ensemble", label_en: "Overall view", placeholder: true },
      { src: "", label_fr: "Vue encadrée", label_en: "Framed view", placeholder: true }
    ]
  }
];

paintings.forEach(p => {
  p.img = p.imgs[0].src;
  p.price_fr = p.price_fr || "Prix sur demande";
  p.price_en = p.price_en || "Price on request";
  p.description_fr = p.description_fr || "[Description du tableau à venir — à fournir par le client]";
  p.description_en = p.description_en || "[Painting description to come — to be provided by the client]";
  p.artist_note_fr = p.artist_note_fr || "[Petit mot de l'artiste sur ce tableau — à venir]";
  p.artist_note_en = p.artist_note_en || "[A short note from the artist about this painting — to come]";
});
