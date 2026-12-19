/* Page événements : filtres Tous / À venir / Passés (d'après la date de chaque <li data-date>) */
(function () {
    const boutons = document.querySelectorAll('.filtres button');
    const cartes = document.querySelectorAll('.evt-grille li');
    const vide = document.querySelector('.evt-vide');
    if (!boutons.length || !cartes.length) return;

    const aujourdhui = new Date();
    aujourdhui.setHours(0, 0, 0, 0);
    const estAVenir = (li) => new Date(li.dataset.date + 'T00:00:00') >= aujourdhui;

    function filtrer(filtre) {
        let visibles = 0;
        cartes.forEach((li) => {
            const ok = filtre === 'tous' || (filtre === 'avenir') === estAVenir(li);
            li.hidden = !ok;
            if (ok) visibles++;
        });
        if (vide) vide.hidden = visibles > 0;
        boutons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filtre === filtre)));
    }

    boutons.forEach((b) => b.addEventListener('click', () => filtrer(b.dataset.filtre)));
})();
