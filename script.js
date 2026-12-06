/* ==========================================================================
   PORTFOLIO STYLE APPLE — JAVASCRIPT VANILLA
   Contient 4 fonctionnalités simples et faciles à comprendre :
   1. Le défilement fluide (smooth scroll) quand on clique sur le menu.
   2. Une petite animation d'apparition des sections au défilement.
   3. Le bouton Jour / Nuit avec sauvegarde de votre préférence.
   4. L'agrandissement des cartes Expériences au clic (modale style Apple).
   ========================================================================== */

// On attend que toute la page HTML soit chargée avant d'exécuter le script
document.addEventListener('DOMContentLoaded', () => {

  /* ------------------------------------------------------------------------
     1. DÉFILEMENT FLUIDE (SMOOTH SCROLL) SUR LES LIENS DU MENU
     ------------------------------------------------------------------------ */
  const menuLinks = document.querySelectorAll('a[href^="#"]');
  const navbar = document.querySelector('.navbar');

  menuLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      // On récupère l'identifiant de la section ciblée (ex: "#experiences")
      const targetId = link.getAttribute('href');
      const targetSection = document.querySelector(targetId);

      // Si la section existe bien sur la page
      if (targetSection) {
        event.preventDefault(); // Empêche le saut brutal par défaut

        // On décale légèrement vers le haut pour que la barre fixe ne cache pas le titre
        const navbarHeight = navbar ? navbar.offsetHeight : 0;
        const targetPosition = targetSection.offsetTop - navbarHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  /* ------------------------------------------------------------------------
     2. ANIMATION D'APPARITION DES SECTIONS AU SCROLL
     ------------------------------------------------------------------------ */
  const elementsToReveal = document.querySelectorAll('.reveal');

  // IntersectionObserver détecte automatiquement quand un élément entre à l'écran
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // On ajoute la classe CSS "visible" qui déclenche la transition
          entry.target.classList.add('visible');

          // Une fois apparue, on n'a plus besoin d'observer cette section
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1 // Déclenche l'animation dès que 10 % de la section est visible
    }
  );

  // On lance l'observation sur chaque bloc portant la classe ".reveal"
  elementsToReveal.forEach((element) => {
    observer.observe(element);
  });

  /* ------------------------------------------------------------------------
     3. MODE JOUR / NUIT (INTERRUPTEUR STYLE APPLE)
     ------------------------------------------------------------------------ */
  const themeToggle = document.getElementById('theme-toggle');

  // Fonction utilitaire pour appliquer le thème choisi
  const applyTheme = (isDark) => {
    document.body.classList.toggle('dark-mode', isDark);

    if (themeToggle) {
      themeToggle.setAttribute('aria-pressed', String(isDark));
      themeToggle.setAttribute(
        'aria-label',
        isDark ? 'Passer en mode jour' : 'Passer en mode nuit'
      );
    }
  };

  // Au chargement, on vérifie si l'utilisateur avait déjà choisi le mode nuit
  const savedTheme = localStorage.getItem('portfolio-theme');
  if (savedTheme === 'dark') {
    applyTheme(true);
  }

  // Au clic sur la petite encoche, on inverse le thème et on le mémorise
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const willBeDark = !document.body.classList.contains('dark-mode');
      applyTheme(willBeDark);
      localStorage.setItem('portfolio-theme', willBeDark ? 'dark' : 'light');
    });
  }

  /* ------------------------------------------------------------------------
     4. AGRANDISSEMENT DES CARTES EXPÉRIENCES AU CLIC (MODALE STYLE APPLE)
     ------------------------------------------------------------------------ */
  const clickableCards = document.querySelectorAll('.card-clickable[data-modal]');
  const modals = document.querySelectorAll('.exp-modal');

  // Ouvre la fiche agrandie correspondant à l'identifiant (ex: "modal-bde")
  const openModal = (modalId) => {
    const modal = document.getElementById(modalId);
    if (!modal) return;

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open'); // Empêche l'arrière-plan de défiler
  };

  // Ferme toutes les fiches agrandies ouvertes
  const closeAllModals = () => {
    modals.forEach((modal) => {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
    });
    document.body.classList.remove('modal-open');
  };

  // Ouverture au clic ou à la touche Entrée / Espace sur une carte Expérience
  clickableCards.forEach((card) => {
    const modalId = card.getAttribute('data-modal');

    card.addEventListener('click', () => openModal(modalId));

    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openModal(modalId);
      }
    });
  });

  // Fermeture via la croix "×" ou en cliquant sur le fond flouté autour de la carte
  modals.forEach((modal) => {
    const closeBtn = modal.querySelector('.modal-close');

    if (closeBtn) {
      closeBtn.addEventListener('click', closeAllModals);
    }

    modal.addEventListener('click', (event) => {
      if (event.target === modal) {
        closeAllModals();
      }
    });
  });

  // Fermeture rapide avec la touche Échap (Escape)
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeAllModals();
    }
  });

});
