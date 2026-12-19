/* Page boutique : filtres, petits points du carrousel mobile, zoom sur les photos */
(function () {
    const liste = document.querySelector('.bt-liste');
    if (!liste) return;
    const cartes = [...liste.querySelectorAll('li')];
    const boutons = [...document.querySelectorAll('.filtres-bt button')];
    const vide = document.querySelector('.bt-produits .evt-vide');
    const points = document.querySelector('.bt-points');

    const visibles = () => cartes.filter((c) => !c.hidden);

    /* ---------- filtres ---------- */
    boutons.forEach((b) => b.addEventListener('click', () => {
        boutons.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        const f = b.dataset.filtre;
        cartes.forEach((c) => { c.hidden = f !== 'tous' && c.dataset.categorie !== f; });
        vide.hidden = visibles().length > 0;
        liste.scrollTo({ left: 0 });
        faire_points();
    }));

    /* ---------- points du carrousel (mobile) ---------- */
    function faire_points() {
        points.innerHTML = '';
        visibles().forEach(() => points.appendChild(document.createElement('li')));
        maj_points();
    }
    function maj_points() {
        const v = visibles();
        if (!v.length) return;
        const pas = v.length > 1 ? v[1].offsetLeft - v[0].offsetLeft : 1;
        const i = Math.min(v.length - 1, Math.max(0, Math.round(liste.scrollLeft / pas)));
        [...points.children].forEach((p, k) => p.toggleAttribute('aria-current', k === i));
        [...points.children].forEach((p, k) => { if (k === i) p.setAttribute('aria-current', 'true'); });
    }
    liste.addEventListener('scroll', maj_points, { passive: true });
    faire_points();

    /* ---------- zoom ---------- */
    const dialog = document.createElement('dialog');
    dialog.className = 'lightbox';
    dialog.setAttribute('aria-label', 'Produit agrandi');
    dialog.innerHTML =
        '<figure><img alt=""><figcaption></figcaption></figure>' +
        '<button type="button" class="lb-fermer" aria-label="Fermer">✕</button>' +
        '<button type="button" class="lb-prec" aria-label="Produit précédent"><svg aria-hidden="true"><use href="#ico-fleche"></use></svg></button>' +
        '<button type="button" class="lb-suiv" aria-label="Produit suivant"><svg aria-hidden="true"><use href="#ico-fleche"></use></svg></button>';
    document.body.appendChild(dialog);
    const image = dialog.querySelector('img');
    const legende = dialog.querySelector('figcaption');
    let courant = 0;

    function afficher(i) {
        const v = visibles();
        courant = (i + v.length) % v.length;
        const c = v[courant];
        const img = c.querySelector('img');
        image.src = img.currentSrc || img.src;
        image.alt = img.alt;
        legende.textContent = c.querySelector('h3').textContent + ' – ' + c.querySelector('.prix').textContent;
    }
    cartes.forEach((c) => c.querySelector('.produit-voir').addEventListener('click', () => {
        afficher(visibles().indexOf(c));
        dialog.showModal();
    }));
    dialog.querySelector('.lb-fermer').addEventListener('click', () => dialog.close());
    dialog.querySelector('.lb-prec').addEventListener('click', () => afficher(courant - 1));
    dialog.querySelector('.lb-suiv').addEventListener('click', () => afficher(courant + 1));
    dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') afficher(courant - 1);
        if (e.key === 'ArrowRight') afficher(courant + 1);
    });
})();
