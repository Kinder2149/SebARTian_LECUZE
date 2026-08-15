const translations = {
  fr: {
    hint_text: "Faites défiler",

    s0_eyebrow: "Chapitre I — Nature",
    s0_title: "L'immensité<br>avant le geste",
    s0_text: "Avant chaque toile, il y a un lieu que l'on regarde longtemps.",

    s1_eyebrow: "II",
    s1_title: "La lumière<br>qui traverse",
    s1_text: "Le pinceau ne peint pas l'arbre — il peint ce que la lumière lui fait.",

    s2_eyebrow: "III",
    s2_title: "Le temps<br>ralenti",
    s2_text: "Certaines créatures nous rappellent qu'il n'y a rien à presser.",

    s3_eyebrow: "IV",
    s3_title: "L'instant<br>suspendu",
    s3_text: "Sous la surface, un silence que seule la peinture peut rendre.",

    sep1_label: "Fin du chapitre I",

    div_eyebrow: "Entre deux chapitres",
    div_title: "L'homme<br>derrière la toile",
    div_text: "Sebastien peint depuis toujours ce qui l'entoure — la nature d'abord, puis ceux qu'il aime. Ce deuxième chapitre est un peu plus intime.",

    sep2_label: "Chapitre II — Portraits",

    s4_eyebrow: "Chapitre II — Portraits",
    s4_title: "Un visage<br>dans l'immensité",
    s4_text: "Le paysage se referme, et quelqu'un nous regarde.",

    s5_eyebrow: "VII",
    s5_title: "Ce que le temps<br>sculpte",
    s5_text: "Chaque ride est une lumière que le pinceau refuse d'effacer.",

    s6_eyebrow: "VIII",
    s6_title: "Le lien<br>qui traverse",
    s6_text: "On peint rarement un visage sans peindre ce qu'il nous a donné.",

    s7_eyebrow: "IX",
    s7_title: "Le regard<br>qui reste",
    s7_text: "Un portrait, c'est un instant qu'on refuse de laisser partir.",

    outro_eyebrow: "Fin du parcours",
    outro_title: "Sebastien Lecuze",
    outro_text: "Peintre de la nature et du portrait, Lyon.",
    outro_cta: "Découvrir les œuvres",
  },
  en: {
    hint_text: "Scroll to explore",

    s0_eyebrow: "Chapter I — Nature",
    s0_title: "The vastness<br>before the gesture",
    s0_text: "Before every canvas, there is a place one looks at for a long time.",

    s1_eyebrow: "II",
    s1_title: "The light<br>that passes through",
    s1_text: "The brush doesn't paint the tree — it paints what the light does to it.",

    s2_eyebrow: "III",
    s2_title: "Time,<br>slowed down",
    s2_text: "Some creatures remind us there is nothing to rush.",

    s3_eyebrow: "IV",
    s3_title: "The moment<br>suspended",
    s3_text: "Beneath the surface, a silence only painting can render.",

    sep1_label: "End of chapter I",

    div_eyebrow: "Between two chapters",
    div_title: "The man<br>behind the canvas",
    div_text: "Sebastien has always painted what surrounds him — nature first, then those he loves. This second chapter is a little more intimate.",

    sep2_label: "Chapter II — Portraits",

    s4_eyebrow: "Chapter II — Portraits",
    s4_title: "A face<br>in the vastness",
    s4_text: "The landscape closes in, and someone looks back at us.",

    s5_eyebrow: "VII",
    s5_title: "What time<br>sculpts",
    s5_text: "Every wrinkle is a light the brush refuses to erase.",

    s6_eyebrow: "VIII",
    s6_title: "The bond<br>that carries through",
    s6_text: "One rarely paints a face without painting what it gave us.",

    s7_eyebrow: "IX",
    s7_title: "The gaze<br>that remains",
    s7_text: "A portrait is a moment we refuse to let go of.",

    outro_eyebrow: "End of the journey",
    outro_title: "Sebastien Lecuze",
    outro_text: "Painter of nature and portraits, Lyon.",
    outro_cta: "Discover the works",
  }
};

let currentLang = localStorage.getItem('univers-lang') || 'fr';

function applyLang(lang) {
  currentLang = lang;
  localStorage.setItem('univers-lang', lang);
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-key]').forEach((el) => {
    const key = el.dataset.key;
    if (translations[lang][key]) el.textContent = translations[lang][key];
  });

  document.querySelectorAll('[data-key-html]').forEach((el) => {
    const key = el.dataset.keyHtml;
    if (translations[lang][key]) el.innerHTML = translations[lang][key];
  });

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
}

document.addEventListener('DOMContentLoaded', () => applyLang(currentLang));
