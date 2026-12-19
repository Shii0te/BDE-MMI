/* Barre de menu : trait qui glisse sous le lien survolé + menu burger (mobile) */
(function () {
    /* ---------- trait sous les liens (ordinateur) ---------- */
    const liste = document.querySelector('header nav ul');
    if (liste) {
        const trait = document.createElement('span');
        trait.className = 'nav-trait';
        trait.setAttribute('aria-hidden', 'true');
        liste.appendChild(trait);

        const courant = () => liste.querySelector('a[aria-current="page"]');

        // place le trait sous un lien : en trait (survol) ou en point (page courante)
        function placer(lien, mode) {
            if (!lien) { trait.style.opacity = '0'; return; }
            const li = lien.closest('li');
            const largeur = mode === 'point' ? 6 : li.offsetWidth;
            const x = li.offsetLeft + (li.offsetWidth - largeur) / 2;
            trait.style.setProperty('--x', x + 'px');
            trait.style.setProperty('--w', largeur + 'px');
            trait.style.setProperty('--h', mode === 'point' ? '6px' : '3px');
            trait.style.opacity = '1';
        }
        const repos = () => placer(courant(), 'point');

        liste.querySelectorAll('a').forEach((a) => {
            a.addEventListener('mouseenter', () => placer(a, 'trait'));
            a.addEventListener('focus', () => placer(a, 'trait'));
        });
        liste.addEventListener('mouseleave', repos);
        liste.addEventListener('focusout', (e) => { if (!liste.contains(e.relatedTarget)) repos(); });
        window.addEventListener('resize', repos);
        // le trait apparaît sans glisser depuis la gauche au chargement
        trait.style.transition = 'none';
        repos();
        requestAnimationFrame(() => requestAnimationFrame(() => { trait.style.transition = ''; }));
        if (document.fonts && document.fonts.ready) document.fonts.ready.then(repos);
    }

    /* ---------- menu burger (mobile) ---------- */
    const bouton = document.querySelector('.menu-burger');
    const menu = document.getElementById('menu-mobile');
    if (!bouton || !menu) return;
    let ferme;

    function ouvrir() {
        clearTimeout(ferme);
        menu.hidden = false;
        // on laisse le navigateur afficher le menu avant de lancer la transition
        requestAnimationFrame(() => requestAnimationFrame(() => { menu.dataset.ouvert = 'true'; }));
        bouton.setAttribute('aria-expanded', 'true');
        bouton.setAttribute('aria-label', 'Fermer le menu');
    }
    function fermer(rendreFocus) {
        menu.dataset.ouvert = 'false';
        bouton.setAttribute('aria-expanded', 'false');
        bouton.setAttribute('aria-label', 'Ouvrir le menu');
        clearTimeout(ferme);
        ferme = setTimeout(() => { menu.hidden = true; }, 300);
        if (rendreFocus) bouton.focus();
    }
    const estOuvert = () => bouton.getAttribute('aria-expanded') === 'true';

    bouton.setAttribute('aria-label', 'Ouvrir le menu');
    bouton.addEventListener('click', () => (estOuvert() ? fermer(false) : ouvrir()));
    menu.addEventListener('click', (e) => { if (e.target.closest('a')) fermer(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && estOuvert()) fermer(true); });
    // clic en dehors du menu
    document.addEventListener('click', (e) => {
        if (estOuvert() && !menu.contains(e.target) && !bouton.contains(e.target)) fermer(false);
    });
    // si on agrandit la fenêtre, le menu mobile n'a plus lieu d'être
    window.matchMedia('(min-width: 1024px)').addEventListener('change', (e) => { if (e.matches && estOuvert()) fermer(false); });
})();
