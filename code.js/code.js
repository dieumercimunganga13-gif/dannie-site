document.addEventListener('DOMContentLoaded', () => {
    // 1. Fonction réutilisable pour afficher/masquer les éléments (Galerie & Vidéos)
  function setupToggle(buttonId, itemSelector) {
    const btn = document.getElementById(buttonId);

    if (btn) {
      btn.addEventListener('click', (e) => {
        e.preventDefault();

        const extraItems = document.querySelectorAll(itemSelector);
        if (extraItems.length === 0) return;

        const isHidden = extraItems[0].classList.contains('hidden');

        extraItems.forEach(item => {
          if (isHidden) {
            item.classList.remove('hidden');
          } else {
            item.classList.add('hidden');
          }
        });

        btn.innerHTML = isHidden ? 'RÉDUIRE &rarr;' : 'VOIR TOUT &rarr;';
      });
    }
  }

  // Activer le toggle pour les photos
  setupToggle('btn-see-all-galerie', '.extra-photo');

  // Activer le toggle pour les vidéos
  setupToggle('btn-see-all-videos', '.extra-video');


  // 2. Gestion de la lecture/pause au clic sur les vidéos (Play / Stop)
  document.querySelectorAll('.video-item').forEach(item => {
    const video = item.querySelector('video');
    const playBtn = item.querySelector('.play-btn');
    if (!video) return;

    function togglePlay() {
      if (video.paused) {
        // Stopper les autres vidéos en cours de lecture
        document.querySelectorAll('.video-item video').forEach(v => {
          if (v !== video) {
            v.pause();
            v.currentTime = 0;
            const parent = v.closest('.video-item');
            if (parent) parent.classList.remove('playing');
          }
        });

        video.play();
        item.classList.add('playing');
      } else {
        video.pause();
        item.classList.remove('playing');
      }
    }

    // Clic sur le bouton play s'il existe
    if (playBtn) {
      playBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        togglePlay();
      });
    }

    // Clic directement sur la vidéo
    video.addEventListener('click', togglePlay);

    // Réinitialiser la vidéo une fois terminée
    video.addEventListener('ended', () => {
      item.classList.remove('playing');
    });
  });


  // 3. ScrollSpy : Activer le lien du menu lors du défilement
  const sections = document.querySelectorAll('header[id], section[id]');
  const navLinks = document.querySelectorAll('nav ul li a');

  function activeMenuOnScroll() {
    let scrollY = window.scrollY;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 150; // Marge pour la navbar
      const sectionId = current.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', activeMenuOnScroll);
  activeMenuOnScroll(); // Exécuter une fois au chargement
});