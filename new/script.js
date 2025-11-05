// Fonction qui s'exécute lorsque la page est entièrement chargée
window.onload = function () {
    console.log("La page a bien été chargée !");

    // Ajouter le tabindex à chaque figure (si ce n'est pas déjà fait dans le HTML)
    document.querySelectorAll('figure').forEach((figure, index) => {
        figure.setAttribute('tabindex', index + 1);
    });

    // Ajouter les événements focus et blur aux figures
    document.querySelectorAll('figure').forEach((figure) => {
        figure.addEventListener('focus', (e) => {
            console.log('Focus sur la figure:', e.target);
            e.target.style.border = '2px solid #ff9800';  // Indicateur de focus
        });

        figure.addEventListener('blur', (e) => {
            console.log('Perte de focus sur la figure:', e.target);
            e.target.style.border = '';  // Retirer l'indicateur de focus
        });
    });
};

