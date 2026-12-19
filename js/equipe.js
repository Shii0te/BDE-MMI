// Carrousel infini de l'équipe (mobile). La présidente est la 1re carte et sert
// de point de départ / de retour : on tourne dans les deux sens sans fin.
// Technique : la liste est copiée avant et après (3 séries identiques) ; quand
// on s'arrête sur une copie, on saute sans animation sur la vraie carte.
// Sur tablette / ordinateur, la liste est une grille : copies, flèches et
// points sont masqués en CSS.
(() => {
    const liste = document.querySelector('.equipe-liste');
    if (!liste) return;

    const ul = liste.querySelector('ul');
    const cartes = [...ul.children];           // les vraies cartes
    const n = cartes.length;
    const section = liste.parentElement;
    const mobile = window.matchMedia('(max-width: 767px)');
    const reduit = window.matchMedia('(prefers-reduced-motion: reduce)');

    // ---- copies avant / après (ignorées des lecteurs d'écran et du clavier)
    const copie = (carte) => {
        const c = carte.cloneNode(true);
        c.dataset.clone = '';
        c.setAttribute('aria-hidden', 'true');
        c.inert = true;
        return c;
    };
    cartes.forEach((carte, i) => { carte.dataset.i = i; });
    const avant = cartes.map(copie);
    const apres = cartes.map(copie);
    avant.forEach((c, i) => { c.dataset.i = i; });
    apres.forEach((c, i) => { c.dataset.i = i; });
    ul.prepend(...avant);
    ul.append(...apres);
    const toutes = [...ul.children];           // [copies | vraies cartes | copies]

    ul.dataset.carrousel = '';
    ul.tabIndex = 0;
    ul.setAttribute('aria-label', "Membres de l'équipe : faire défiler pour voir les autres");

    // ---- mesures
    const centreDe = (el) => {
        const r = el.getBoundingClientRect();
        return r.left + r.width / 2;
    };
    const centreListe = () => centreDe(ul);

    const plusProche = () => {
        const milieu = centreListe();
        let meilleur = n;
        let ecart = Infinity;
        toutes.forEach((carte, i) => {
            const d = Math.abs(centreDe(carte) - milieu);
            if (d < ecart) { ecart = d; meilleur = i; }
        });
        return meilleur;
    };

    // positionnement instantané, calculé sur la mise en page (insensible aux
    // transformations / animations en cours des cartes)
    function placer(carte) {
        ul.scrollLeft = carte.offsetLeft - ul.offsetLeft - (ul.clientWidth - carte.offsetWidth) / 2;
    }

    function centrer(carte, doux) {
        if (!doux) { placer(carte); return; }
        ul.scrollBy({
            left: centreDe(carte) - centreListe(),
            behavior: reduit.matches ? 'auto' : 'smooth',
        });
    }

    // ---- flèches
    const creerFleche = (sens) => {
        const bouton = document.createElement('button');
        bouton.type = 'button';
        bouton.className = `carrousel-fleche carrousel-fleche--${sens > 0 ? 'suivant' : 'precedent'}`;
        bouton.setAttribute('aria-label', sens > 0 ? 'Membre suivant' : 'Membre précédent');
        bouton.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" ' +
            'stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">' +
            `<path d="${sens > 0 ? 'M9 5l7 7-7 7' : 'M15 5l-7 7 7 7'}"/></svg>`;
        bouton.addEventListener('click', () => {
            const cible = Math.max(0, Math.min(toutes.length - 1, plusProche() + sens));
            centrer(toutes[cible], true);
        });
        return bouton;
    };
    liste.append(creerFleche(-1), creerFleche(1));

    // ---- barre de points : la couronne remplace le point de la présidente (1re carte)
    const barre = document.createElement('div');
    barre.className = 'carrousel-points';
    // ordre d'affichage : la présidente au centre de la barre, comme dans la boucle
    // (à sa gauche les dernières cartes, à sa droite les premières)
    const avantPresidente = Math.floor((n - 1) / 2);   // 5 points à gauche pour 12 cartes
    const indices = cartes.map((_, i) => i);
    const ordre = [...indices.slice(n - avantPresidente), ...indices.slice(0, n - avantPresidente)];
    const points = [];
    ordre.forEach((i) => {
        const carte = cartes[i];
        const point = document.createElement('button');
        point.type = 'button';
        point.className = i === 0 ? 'couronne' : '';
        point.setAttribute('aria-label', `Voir ${carte.querySelector('h3').textContent}`);
        point.addEventListener('click', () => {
            // on prend la copie de cette personne la plus proche : chemin le plus court
            const milieu = centreListe();
            const candidates = toutes.filter((c) => Number(c.dataset.i) === i);
            candidates.sort((a, b) => Math.abs(centreDe(a) - milieu) - Math.abs(centreDe(b) - milieu));
            centrer(candidates[0], true);
        });
        barre.append(point);
        points[i] = point;
    });
    section.append(barre);

    // ---- état affiché (carte centrale, point actif)
    function majEtat() {
        if (!mobile.matches) return;
        const idx = plusProche();
        const courant = Number(toutes[idx].dataset.i);
        toutes.forEach((carte, i) => carte.classList.toggle('actif', i === idx));
        points.forEach((point, i) => {
            point.classList.toggle('actif', i === courant);
            if (i === courant) point.setAttribute('aria-current', 'true');
            else point.removeAttribute('aria-current');
        });
    }

    // ---- boucle : arrêté sur une copie -> saut invisible sur la vraie carte
    let doigt = false;
    let minuteur;
    function recaler() {
        if (!mobile.matches || doigt) return;
        const idx = plusProche();
        if (idx < n || idx >= 2 * n) centrer(cartes[idx % n], false);
        majEtat();
    }
    const planifier = () => {
        clearTimeout(minuteur);
        minuteur = setTimeout(recaler, 150);
    };

    let attente = false;
    ul.addEventListener('scroll', () => {
        planifier();
        if (attente) return;
        attente = true;
        requestAnimationFrame(() => { attente = false; majEtat(); });
    }, { passive: true });
    ul.addEventListener('touchstart', () => { doigt = true; }, { passive: true });
    const finDoigt = () => { doigt = false; planifier(); };
    ul.addEventListener('touchend', finDoigt, { passive: true });
    ul.addEventListener('touchcancel', finDoigt, { passive: true });

    // ---- départ sur la présidente ; on la recentre si l'écran change de taille
    const demarrer = () => {
        if (!mobile.matches) return;
        centrer(cartes[0], false);
        majEtat();
    };
    window.addEventListener('resize', () => { majEtat(); planifier(); });
    mobile.addEventListener('change', demarrer);
    demarrer();
    window.addEventListener('load', demarrer, { once: true });
})();
