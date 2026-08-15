const translations = {
  fr: {
    // NAV
    nav_home: "Accueil",
    nav_gallery: "Galerie",
    nav_about: "En savoir +",
    nav_contact: "Contact",

    // WORKS
    works_eyebrow: "Collection",
    works_title: "Œuvres originales",
    works_subtitle: "Chaque toile est une pièce unique. Huile sur toile, réalisme lisse, lumière souveraine.",
    filter_all: "Tout",
    filter_nature: "Nature",
    filter_portraits: "Portraits",
    filter_animaux: "Animaux",

    // PAINTING (detail)
    painting_flip_hint: "Cliquer sur le tableau pour voir la description",
    painting_note_label: "Mot de l'artiste",
    painting_medium_label: "Technique",
    painting_dimensions_label: "Dimensions",
    painting_year_label: "Année",

    // CONTACT
    contact_eyebrow: "Contact",
    contact_title: "Parlons de votre projet.",
    contact_subtitle: "Une réponse personnelle sous 48 heures.",
    contact_form_name: "Votre nom",
    contact_form_email: "Votre adresse e-mail",
    contact_form_subject: "Sujet",
    contact_subject_opt1: "Achat d'une œuvre",
    contact_subject_opt2: "Commande privée",
    contact_subject_opt3: "Autre",
    contact_form_message: "Votre message",
    contact_form_placeholder: "Décrivez votre projet, votre œuvre préférée, ou posez simplement une question…",
    contact_send_btn: "Envoyer",
    contact_reply_note: "Réponse sous 48h",

    // FOOTER
    footer_tagline: "Peintre à l'huile · Lyon, France",
    footer_nav_title: "Navigation",
    footer_contact: "Contact",
    footer_newsletter_title: "Restez informé",
    footer_newsletter_text: "Nouvelles œuvres, disponibilités de commande — en avant-première.",
    footer_newsletter_placeholder: "Votre e-mail",
    footer_newsletter_btn: "OK →",
    footer_copy: "© 2026 SebARTian Lecuze — Tous droits réservés",
  },
  en: {
    // NAV
    nav_home: "Home",
    nav_gallery: "Gallery",
    nav_about: "About",
    nav_contact: "Contact",

    // WORKS
    works_eyebrow: "Collection",
    works_title: "Original Works",
    works_subtitle: "Each canvas is a unique piece. Oil on canvas, smooth realism, sovereign light.",
    filter_all: "All",
    filter_nature: "Nature",
    filter_portraits: "Portraits",
    filter_animaux: "Animals",

    // PAINTING (detail)
    painting_flip_hint: "Click the painting to see the description",
    painting_note_label: "A word from the artist",
    painting_medium_label: "Medium",
    painting_dimensions_label: "Dimensions",
    painting_year_label: "Year",

    // CONTACT
    contact_eyebrow: "Contact",
    contact_title: "Let's talk about your project.",
    contact_subtitle: "A personal response within 48 hours.",
    contact_form_name: "Your name",
    contact_form_email: "Your email address",
    contact_form_subject: "Subject",
    contact_subject_opt1: "Purchasing a work",
    contact_subject_opt2: "Private commission",
    contact_subject_opt3: "Other",
    contact_form_message: "Your message",
    contact_form_placeholder: "Describe your project, your favourite work, or simply ask a question…",
    contact_send_btn: "Send",
    contact_reply_note: "Response within 48h",

    // FOOTER
    footer_tagline: "Oil painter · Lyon, France",
    footer_nav_title: "Navigation",
    footer_contact: "Contact",
    footer_newsletter_title: "Stay informed",
    footer_newsletter_text: "New works, commission availability — first to know.",
    footer_newsletter_placeholder: "Your email",
    footer_newsletter_btn: "OK →",
    footer_copy: "© 2026 SebARTian Lecuze — All rights reserved",
  }
};

let currentLang = localStorage.getItem('lang') || 'fr';

function applyLang(lang) {
  currentLang = lang;
  localStorage.setItem('lang', lang);
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-key]').forEach(el => {
    const key = el.dataset.key;
    if (translations[lang][key]) el.textContent = translations[lang][key];
  });

  document.querySelectorAll('[data-key-placeholder]').forEach(el => {
    const key = el.dataset.keyPlaceholder;
    if (translations[lang][key]) el.placeholder = translations[lang][key];
  });

  document.querySelectorAll('[data-key-html]').forEach(el => {
    const key = el.dataset.keyHtml;
    if (translations[lang][key]) el.innerHTML = translations[lang][key];
  });

  // Update lang toggle button states
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  // Update select options if present
  document.querySelectorAll('select[data-key-select]').forEach(sel => {
    const keys = sel.dataset.keySelect.split(',');
    sel.querySelectorAll('option:not([value=""])').forEach((opt, i) => {
      const key = keys[i];
      if (key && translations[lang][key]) opt.textContent = translations[lang][key];
    });
  });

  // Re-render les grilles d'œuvres (cartes générées en JS)
  if (typeof renderWorksGrid === 'function') renderWorksGrid();
  if (typeof renderFeaturedWork === 'function') renderFeaturedWork();
  if (typeof renderPaintingDetail === 'function') renderPaintingDetail();
}

document.addEventListener('DOMContentLoaded', () => applyLang(currentLang));
