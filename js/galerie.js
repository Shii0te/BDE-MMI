/* Galerie d'une fiche événement : clic sur une photo = zoom (lightbox) */
(function () {
    const photos = [...document.querySelectorAll('.galerie-evt li img')];
    if (!photos.length) return;

    // chaque photo devient un bouton (accessible au clavier)
    photos.forEach((img, i) => {
        const bouton = document.createElement('button');
        bouton.type = 'button';
        bouton.className = 'zoom-photo';
        bouton.setAttribute('aria-label', 'Agrandir la photo ' + (i + 1));
        img.replaceWith(bouton);
        bouton.appendChild(img);
        bouton.addEventListener('click', () => ouvrir(i));
    });

    const dialog = document.createElement('dialog');
    dialog.className = 'lightbox';
    dialog.setAttribute('aria-label', 'Photo agrandie');
    dialog.innerHTML =
        '<figure><img alt=""><figcaption></figcaption></figure>' +
        '<button type="button" class="lb-fermer" aria-label="Fermer">✕</button>' +
        '<button type="button" class="lb-prec" aria-label="Photo précédente"><svg aria-hidden="true"><use href="#ico-fleche"></use></svg></button>' +
        '<button type="button" class="lb-suiv" aria-label="Photo suivante"><svg aria-hidden="true"><use href="#ico-fleche"></use></svg></button>';
    document.body.appendChild(dialog);

    const image = dialog.querySelector('img');
    const legende = dialog.querySelector('figcaption');
    let courant = 0;

    function afficher(i) {
        courant = (i + photos.length) % photos.length;
        image.src = photos[courant].currentSrc || photos[courant].src;
        image.alt = photos[courant].alt;
        legende.textContent = (courant + 1) + ' / ' + photos.length;
    }
    function ouvrir(i) {
        afficher(i);
        dialog.showModal();
    }

    dialog.querySelector('.lb-fermer').addEventListener('click', () => dialog.close());
    dialog.querySelector('.lb-prec').addEventListener('click', () => afficher(courant - 1));
    dialog.querySelector('.lb-suiv').addEventListener('click', () => afficher(courant + 1));
    // clic à côté de la photo = fermer
    dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') afficher(courant - 1);
        if (e.key === 'ArrowRight') afficher(courant + 1);
    });
    // glisser au doigt sur mobile
    let x0 = null;
    dialog.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    dialog.addEventListener('touchend', (e) => {
        if (x0 === null) return;
        const dx = e.changedTouches[0].clientX - x0;
        if (Math.abs(dx) > 50) afficher(courant + (dx < 0 ? 1 : -1));
        x0 = null;
    });
})();
