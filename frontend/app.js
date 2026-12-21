const api = 'http://127.0.0.1:8000/api/livres';

const formulaire = document.querySelector('#form-livre');
const tableau = document.querySelector('#liste-livres');
const message = document.querySelector('#message');
const titreFormulaire = document.querySelector('#form-titre');
const boutonEnregistrer = document.querySelector('#enregistrer');
const boutonAnnuler = document.querySelector('#annuler');

let livreEnModification = null;

async function appelerApi(url, methode = 'GET', donnees) {
    const options = {
        method: methode,
        headers: { Accept: 'application/json' }
    };

    if (donnees !== undefined) {
        options.headers['Content-Type'] = 'application/json';
        options.body = JSON.stringify(donnees);
    }

    const reponse = await fetch(url, options);

    if (reponse.status === 204) {
        return;
    }

    const resultat = await reponse.json();

    if (!reponse.ok) {
        const erreurs = Object.values(resultat.errors ?? {}).flat();
        throw new Error(erreurs.join(' ') || resultat.message || `Erreur ${reponse.status}`);
    }

    return resultat;
}

function afficherMessage(texte, type) {
    message.textContent = texte;
    message.className = `alert alert-${type}`;
}

function reinitialiserFormulaire() {
    livreEnModification = null;
    formulaire.reset();
    titreFormulaire.textContent = 'Ajouter un livre';
    boutonEnregistrer.textContent = 'Ajouter';
    boutonAnnuler.classList.add('d-none');
}

function preparerModification(livre) {
    livreEnModification = livre.id;
    formulaire.elements.titre.value = livre.titre;
    formulaire.elements.auteur.value = livre.auteur;
    formulaire.elements.prix.value = livre.prix;
    formulaire.elements.quantite.value = livre.quantite;
    titreFormulaire.textContent = 'Modifier le livre';
    boutonEnregistrer.textContent = 'Enregistrer';
    boutonAnnuler.classList.remove('d-none');
    formulaire.elements.titre.focus();
}

function ajouterBouton(cellule, texte, style, action) {
    const bouton = document.createElement('button');
    bouton.type = 'button';
    bouton.className = `btn btn-sm ${style}`;
    bouton.textContent = texte;
    bouton.addEventListener('click', action);
    cellule.append(bouton);
}

async function afficherCatalogue() {
    const livres = await appelerApi(api);
    tableau.replaceChildren();

    if (livres.length === 0) {
        const cellule = tableau.insertRow().insertCell();
        cellule.colSpan = 6;
        cellule.textContent = 'Aucun livre enregistré.';
        return;
    }

    for (const livre of livres) {
        const ligne = tableau.insertRow();

        for (const valeur of [livre.id, livre.titre, livre.auteur, livre.prix, livre.quantite]) {
            ligne.insertCell().textContent = valeur;
        }

        const actions = ligne.insertCell();
        ajouterBouton(actions, 'Modifier', 'btn-outline-primary me-2', () => {
            preparerModification(livre);
        });
        ajouterBouton(actions, 'Supprimer', 'btn-outline-danger', () => {
            supprimerLivre(livre);
        });
    }
}

async function actualiserApresAction(texteSucces) {
    try {
        await afficherCatalogue();
        afficherMessage(texteSucces, 'success');
    } catch (erreur) {
        afficherMessage(`${texteSucces} Le tableau n’a pas pu être actualisé. ${erreur.message}`, 'warning');
    }
}

async function supprimerLivre(livre) {
    if (!confirm(`Supprimer « ${livre.titre} » ?`)) {
        return;
    }

    try {
        await appelerApi(`${api}/${livre.id}`, 'DELETE');
    } catch (erreur) {
        afficherMessage(erreur.message, 'danger');
        return;
    }

    if (livreEnModification === livre.id) {
        reinitialiserFormulaire();
    }

    await actualiserApresAction('Livre supprimé.');
}

formulaire.addEventListener('submit', async (evenement) => {
    evenement.preventDefault();

    const id = livreEnModification;
    const champs = new FormData(formulaire);
    const donnees = {
        titre: champs.get('titre').trim(),
        auteur: champs.get('auteur').trim(),
        prix: Number(champs.get('prix')),
        quantite: Number(champs.get('quantite'))
    };

    boutonEnregistrer.disabled = true;

    try {
        if (id === null) {
            await appelerApi(api, 'POST', donnees);
        } else {
            await appelerApi(`${api}/${id}`, 'PUT', donnees);
        }

        reinitialiserFormulaire();
        await actualiserApresAction(id === null ? 'Livre ajouté.' : 'Livre modifié.');
    } catch (erreur) {
        afficherMessage(erreur.message, 'danger');
    } finally {
        boutonEnregistrer.disabled = false;
    }
});

boutonAnnuler.addEventListener('click', reinitialiserFormulaire);

afficherCatalogue().catch((erreur) => {
    afficherMessage(`Impossible de charger le catalogue. ${erreur.message}`, 'danger');
});éè````````aàç6aa6a6A^^AÂÂaa