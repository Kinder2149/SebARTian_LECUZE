const paintings = [
  {
    id: 1,
    slug: "kata-tjuta",
    category: "nature",
    title_fr: "Les Kata Tjuta",
    title_en: "The Kata Tjuta",
    medium_fr: "Huile sur toile",
    medium_en: "Oil on canvas",
    dimensions: "60 × 30 cm",
    year: 2023,
    status: "vendu",
    imgs: [
      { src: "asset/1782477208988.jpg", label_fr: "Vue de face", label_en: "Front view", placeholder: false },
      { src: "", label_fr: "Vue de détail", label_en: "Detail view", placeholder: true },
      { src: "", label_fr: "Vue d'ensemble", label_en: "Overall view", placeholder: true },
      { src: "", label_fr: "Vue encadrée", label_en: "Framed view", placeholder: true }
    ]
  },
  {
    id: 2,
    slug: "saule-pleureur",
    category: "nature",
    title_fr: "Le Saule Pleureur",
    title_en: "The Weeping Willow",
    medium_fr: "Huile sur toile",
    medium_en: "Oil on canvas",
    dimensions: "50 × 60 cm",
    year: 2023,
    status: "vendu",
    imgs: [
      { src: "asset/1782477015244.jpg", label_fr: "Vue de face", label_en: "Front view", placeholder: false },
      { src: "", label_fr: "Vue de détail", label_en: "Detail view", placeholder: true },
      { src: "", label_fr: "Vue d'ensemble", label_en: "Overall view", placeholder: true },
      { src: "", label_fr: "Vue encadrée", label_en: "Framed view", placeholder: true }
    ]
  },
  {
    id: 3,
    slug: "immersion",
    category: "nature",
    title_fr: "Immersion",
    title_en: "Immersion",
    medium_fr: "Huile sur toile",
    medium_en: "Oil on canvas",
    dimensions: "60 × 80 cm",
    year: 2024,
    status: "disponible",
    imgs: [
      { src: "asset/1782477015275.jpg", label_fr: "Vue de face", label_en: "Front view", placeholder: false },
      { src: "", label_fr: "Vue de détail", label_en: "Detail view", placeholder: true },
      { src: "", label_fr: "Vue d'ensemble", label_en: "Overall view", placeholder: true },
      { src: "", label_fr: "Vue encadrée", label_en: "Framed view", placeholder: true }
    ]
  },
  {
    id: 4,
    slug: "regard-touareg",
    category: "portraits",
    title_fr: "Regard Touareg",
    title_en: "Tuareg Gaze",
    medium_fr: "Huile sur toile",
    medium_en: "Oil on canvas",
    dimensions: "40 × 50 cm",
    year: 2023,
    status: "vendu",
    imgs: [
      { src: "asset/1782477015212.jpg", label_fr: "Vue de face", label_en: "Front view", placeholder: false },
      { src: "", label_fr: "Vue de détail", label_en: "Detail view", placeholder: true },
      { src: "", label_fr: "Vue d'ensemble", label_en: "Overall view", placeholder: true },
      { src: "", label_fr: "Vue encadrée", label_en: "Framed view", placeholder: true }
    ]
  },
  {
    id: 5,
    slug: "un-temple-un-pilier",
    category: "portraits",
    title_fr: "Un temple, un pilier, une perle",
    title_en: "A Temple, a Pillar, a Pearl",
    medium_fr: "Huile sur toile",
    medium_en: "Oil on canvas",
    dimensions: "50 × 70 cm",
    year: 2023,
    status: "vendu",
    imgs: [
      { src: "asset/1782476758958.jpg", label_fr: "Vue de face", label_en: "Front view", placeholder: false },
      { src: "", label_fr: "Vue de détail", label_en: "Detail view", placeholder: true },
      { src: "", label_fr: "Vue d'ensemble", label_en: "Overall view", placeholder: true },
      { src: "", label_fr: "Vue encadrée", label_en: "Framed view", placeholder: true }
    ]
  },
  {
    id: 6,
    slug: "tortue-de-mer",
    category: "nature",
    title_fr: "Tortue de mer",
    title_en: "Sea Turtle",
    medium_fr: "Huile sur toile",
    medium_en: "Oil on canvas",
    dimensions: "40 × 50 cm",
    year: 2024,
    status: "disponible",
    imgs: [
      { src: "asset/1782476759017.jpg", label_fr: "Vue de face", label_en: "Front view", placeholder: false },
      { src: "", label_fr: "Vue de détail", label_en: "Detail view", placeholder: true },
      { src: "", label_fr: "Vue d'ensemble", label_en: "Overall view", placeholder: true },
      { src: "", label_fr: "Vue encadrée", label_en: "Framed view", placeholder: true }
    ]
  },
  {
    id: 7,
    slug: "dualite",
    category: "portraits",
    title_fr: "Dualité",
    title_en: "Duality",
    medium_fr: "Huile sur toile",
    medium_en: "Oil on canvas",
    dimensions: "50 × 50 cm",
    year: 2024,
    status: "disponible",
    imgs: [
      { src: "asset/1782476758989.jpg", label_fr: "Vue de face", label_en: "Front view", placeholder: false },
      { src: "", label_fr: "Vue de détail", label_en: "Detail view", placeholder: true },
      { src: "", label_fr: "Vue d'ensemble", label_en: "Overall view", placeholder: true },
      { src: "", label_fr: "Vue encadrée", label_en: "Framed view", placeholder: true }
    ]
  },
  {
    id: 8,
    slug: "portrait-mere-enfant",
    category: "portraits",
    title_fr: "Portrait — Mère et enfant",
    title_en: "Portrait — Mother and Child",
    medium_fr: "Huile sur toile",
    medium_en: "Oil on canvas",
    dimensions: "À confirmer",
    year: 2023,
    status: "vendu",
    imgs: [
      { src: "asset/1782477015170.jpg", label_fr: "Vue de face", label_en: "Front view", placeholder: false },
      { src: "", label_fr: "Vue de détail", label_en: "Detail view", placeholder: true },
      { src: "", label_fr: "Vue d'ensemble", label_en: "Overall view", placeholder: true },
      { src: "", label_fr: "Vue encadrée", label_en: "Framed view", placeholder: true }
    ]
  }
];

paintings.forEach(p => { p.img = p.imgs[0].src; });
