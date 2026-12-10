(() => {
  const STORAGE_KEY = "siteLanguage";

  const translations = {
    Home: "Accueil",
    Bio: "À propos",
    Recordings: "Enregistrements",
    Projects: "Projets",
    Contact: "Contact",
    About: "À propos",
    Albums: "Albums",
    "My Master's Recital Recording:":
      "Enregistrement de mon récital de maîtrise :",
    "Sean is an in-demand upright and electric bass player currently based in Montreal.":
      "Sean est un contrebassiste et bassiste électrique formidable, actuellement établi à Montréal.",
    "He has been playing relentlessly since his early teens, going on to study with such teachers as Buster Williams, Jay Anderson, and Quincy Davis during his Master's studies at Manhattan School of Music and his undergraduate studies at University of Manitoba.":
      "Il joue régulièrement depuis son adolescence et a étudié auprès de professeurs tels que Buster Williams, Jay Anderson et Quincy Davis au cours de ses études au University of Manitoba et à la Manhattan School of Music.",
    "A versatile bassist, he is also known for his melodicism, groove and dedication to serving the music. This has led to countless performance and recording opportunities with awarding winning artists throughout Canada, the USA, Georgia, and a tour in Colombia. He is also a prolific composer and an enthusiastic educator.":
      "Bassiste polyvalent, il est également reconnu pour son sens mélodique, son groove et son engagement au service de la musique. Cela lui a valu de nombreuses occasions de performance et d’enregistrement avec des artistes primés au Canada, aux États-Unis, en Géorgie et une tournée en Colombie. Il est aussi un compositeur prolifique et un pédagogue enthousiaste.",
    "He is currently developing is own trio project, and co-leading an instrumental project with guitarist David Lemyre. He is also a band member of Salome Perli, Peter Madsen, Sun Fantasia, Kuluse Souriante, Santiago Ferrer Trio and Jomale.":
      "Il développe actuellement son propre projet de trio et co-dirige un projet instrumental avec le guitariste David Lemyre. Il est également membre des formations de Salome Perli, Peter Madsen, Sun Fantasia, Kuluse Souriant, Santiago Ferrer Trio et Jomale.",
    "Upright Bassist • Electric Bassist • Composer • Educator":
      "Contrebassiste • Bassiste électrique • Compositeur • Professeur",
    "Ear Training": "Formation musicale",
    "Interactive web app for harmony ear training and algorithmic music generation based on chess notation":
      "Application web interactive pour l’entraînement auditif harmonique et la génération algorithmique de musique à partir de la notation échiquéenne",
    Live: "En ligne",
    "Jazz Trio": "Trio de jazz",
    "A piano trio exploring my compositions and extensive improvisation and interplay":
      "Un trio avec piano explorant mes compositions ainsi que l’improvisation et l’interaction approfondies",
    "Coming Soon": "Bientôt disponible",
    "Duo with David Lemyre": "Duo avec David Lemyre",
    "An instrumental duo influenced by our shared appreciation of jazz, rock, folk and classical music":
      "Un duo instrumental influencé par notre appréciation commune du jazz, du rock, de la musique folk et de la musique classique",
    Name: "Nom",
    Email: "Courriel",
    Subject: "Sujet",
    Message: "Message",
    "Send Message": "Envoyer le message",
  };

  const reverseTranslations = Object.fromEntries(
    Object.entries(translations).map(([english, french]) => [french, english]),
  );

  let language = localStorage.getItem(STORAGE_KEY) === "fr" ? "fr" : "en";
  const originalText = new WeakMap();

  function translateTextNode(node) {
    if (
      !node.parentElement ||
      node.parentElement.closest("[data-language-toggle]")
    )
      return;

    if (!originalText.has(node)) {
      originalText.set(node, node.textContent);
    }

    const fullOriginal = originalText.get(node);
    const original = fullOriginal.trim();
    if (!original) return;

    const translated = language === "fr" ? translations[original] : null;
    const desired = translated
      ? (fullOriginal.match(/^\s*/)?.[0] || "") +
        translated +
        (fullOriginal.match(/\s*$/)?.[0] || "")
      : fullOriginal;

    if (node.textContent !== desired) {
      node.textContent = desired;
    }
  }

  function applyLanguage() {
    document.documentElement.lang = language === "fr" ? "fr" : "en";

    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT,
    );
    let node;
    while ((node = walker.nextNode())) translateTextNode(node);

    document.querySelectorAll("[data-language-toggle]").forEach((button) => {
      if (language === "fr") {
        if (button.textContent !== "English") button.textContent = "English";
        button.setAttribute("aria-label", "Changer le site en anglais");
      } else {
        if (button.textContent !== "Français") button.textContent = "Français";
        button.setAttribute("aria-label", "Translate website to French");
      }
    });

    const pageTitle = document.querySelector("title");
    if (pageTitle) {
      if (!originalText.has(pageTitle))
        originalText.set(pageTitle, pageTitle.textContent);
      const titleOriginal = originalText.get(pageTitle);
      const titleTranslation =
        language === "fr" ? translations[titleOriginal] : null;
      const titleDesired = titleTranslation || titleOriginal;
      if (pageTitle.textContent !== titleDesired)
        pageTitle.textContent = titleDesired;
    }
  }

  function toggleLanguage() {
    language = language === "fr" ? "en" : "fr";
    localStorage.setItem(STORAGE_KEY, language);
    applyLanguage();
  }

  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-language-toggle]");
    if (button) toggleLanguage();
  });

  const observer = new MutationObserver(() => applyLanguage());
  observer.observe(document.body, {
    childList: true,
    subtree: true,
    characterData: true,
  });

  applyLanguage();
})();
