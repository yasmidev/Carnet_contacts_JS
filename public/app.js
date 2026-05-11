// ============================================================
// MINI-PROJET — Carnet de contacts (JavaScript)
// 420-245-AH | Programmation Web 1 | Collège Ahuntsic
//
// Équipe :
//   Nom 1 : Yasmina Gabriela Cabrera
//   Nom 2 : Jaynelle Latortue-Raymond
//
// Date : 2026-05-07

// ⊹︵︵︵⊹𝄞⊹︵︵︵⊹⊹︵︵︵⊹𝄞⊹︵︵︵⊹⊹︵︵︵⊹𝄞⊹︵︵︵⊹

/* CONSIGNES :
Côté client (app.js)
→ Utiliser fetch() pour toutes les communications avec l'API
→ Utiliser addEventListener pour les événements (pas de onclick dans le HTML)
→ Utiliser querySelector pour sélectionner les éléments
→ Valider les champs avant l'envoi :
Nom : obligatoire, minimum 2 caractères
Prénom : obligatoire, minimum 2 caractères
Téléphone : obligatoire
Courriel : obligatoire, doit contenir @
Catégorie : obligatoire, une option doit être sélectionnée (pas "" )
→ Gérer les états : chargement, succès, erreur */

// ⊹︵︵︵⊹𝄞⊹︵︵︵⊹⊹︵︵︵⊹𝄞⊹︵︵︵⊹⊹︵︵︵⊹𝄞⊹︵︵︵⊹

// ============================================================

const API_URL = "http://localhost:3000/api/contacts";

// ══════════════════════════════════════════════════════
// ÉTAPE 1 — Sélection des éléments du DOM
// Sélectionnez tous les éléments nécessaires avec querySelector
// et les attributs data-js fournis dans le HTML
// ══════════════════════════════════════════════════════

const formulaire = document.querySelector("#form-contact");

// ------ champs ----------
const champNom = document.querySelector("#nom");
const champPrenom = document.querySelector("#prenom");
const champTelephone = document.querySelector("#telephone");
const champEmail = document.querySelector("#email");
const champCategorie = document.querySelector("#categorie");

const btnModifier = document.querySelector('[data-js="btn-modifier"]');
const btnAnnuler = document.querySelector('[data-js="btn-annuler"]');
const listeContacts = document.querySelector("#liste-contacts");
const status = document.querySelector("#status");
const champRecherche = document.querySelector("#recherche");
const compteur = document.querySelector("#compteur");

let contactIdEnModification = null;
let contacts = [];

// ══════════════════════════════════════════════════════
// ÉTAPE 2 — Charger et afficher les contacts (READ)
// Créer une fonction async chargerContacts()
// Faire un fetch GET vers API_URL
// Convertir la réponse en JSON
// Vider la liste des contacts
// Parcourir les contacts avec une boucle
// Pour chaque contact, appeler afficherContact(contact)
// Gérer les erreurs avec try/catch
// ══════════════════════════════════════════════════════

// → Au chargement : récupérer tous les contacts ( GET /api/contacts ) et les afficher dans la liste

async function chargerContacts() {
    try {
        let res = await fetch(API_URL);
        if (!res.ok) throw new Error("Erreur serveur");
        let contacts = await res.json();

        listeContacts = "";
        listeContacts.forEach(contact => afficherContacts(contact));

        status.textContent = "Contacts chargés.";

    } catch (error) {
        status.textContent = "Erreur lors du chargement des contacts."
    }
}

// ══════════════════════════════════════════════════════
// ÉTAPE 3 — Construire le HTML d'un contact🎀
// Créer une fonction afficherContact(contact)
// Créer un div pour représenter le contact
// Ajouter le nom, prénom, téléphone, email et catégorie
// Ajouter un bouton Modifier
// Ajouter un bouton Supprimer
// Mettre des eventListener sur les boutons
// Ajouter le div dans la liste des contacts
// ══════════════════════════════════════════════════════

async function afficherContacts(contacts) {
    let html = "";

    contacts.forEach(contact => {
        html += `
            <div class="contact-card" data-id="${contact._id}">
                <div class="contact-info">
                    <h2>"${contact.prenom}">${contact.nom}</h2>
                        <p>${contact.telephone}</p>
                        <p>${contact.email}</p>
                        <span class="contact-categorie">${contact.categorie}</span>
                    </div>
                </div>
                <div class="contact-actions">
                    <button class="btn-edit data-id="${contact._id}"> ✏️</button>
                    <button class="btn-delete data-id="${contact._id}">" 🗑️</button>
                </div>
            </div>
        `;
    });
    listeContacts.innerHTML = html;

    listeContacts.querySelectorAll(".btn-edit").forEach(btn => {
        btn.addEventListener("click", () => {
            // TODO
        });
    });

    listeContacts.querySelectorAll(".btn-delete").forEach(btn => {
        btn.addEventListener("click", () => {
            supprirmerContact();
        });
    });
}

// ══════════════════════════════════════════════════════
// ÉTAPE 4 — Ajouter un contact (CREATE)🎀
// Ajouter un eventListener submit sur le formulaire
// Empêcher le rechargement de la page avec preventDefault()
// Vérifier que les champs sont remplis
// Créer un objet contact avec les valeurs du formulaire
// Envoyer un fetch POST vers API_URL
// Recharger la liste avec chargerContacts()
// Réinitialiser le formulaire
// Afficher un message de succès ou d'erreur
// ══════════════════════════════════════════════════════

//→ Formulaire — Ajouter : au submit, envoyer les données ( POST /api/contacts ) et rafraîchir la liste

formulaire.addEventListener("submit", (e) => {
    e.preventDefault();

    if (!validerFormulaire()) return;

    const nouveauContact = {
        nom: champNom.value,
        prenom: champPrenom.value,
        telephone: champTelephone.value,
        email: champEmail.value,
        categorie: champCategorie.value,
    };

    try {
        const res = await fetch(`${API_URL}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(nouveauContact)
        });

        if (!res.ok) throw new Error();
        await chargerContacts();
        
        // TODO: Réinitialiser le formulaire
        status.textContent = "Contact ajouté :D";

    } catch {
        status.textContent = "Une erreur s'est produite xI";
    }
});

// ══════════════════════════════════════════════════════
// ÉTAPE 5 — Supprimer un contact (DELETE)🎀
// Créer une fonction async supprimerContact(id)
// Demander une confirmation avec confirm()
// Envoyer un fetch DELETE vers API_URL + "/" + id
// Recharger la liste avec chargerContacts()
// Afficher un message de succès ou d'erreur
// ══════════════════════════════════════════════════════

// → Bouton Supprimer : envoyer la suppression ( DELETE /api/contacts/:id ) et retirer le contact de la page

async function supprirmerContact(id) {
    // TODO
}

// ══════════════════════════════════════════════════════
// ÉTAPE 6 — Préparer la modification d'un contact🎀
// Créer une fonction remplirFormulairePourModifier(contact)
// Mettre les valeurs du contact dans les champs du formulaire
// Garder l'id du contact dans contactIdEnModification
// Afficher le bouton Modifier
// Changer le texte du status
// ══════════════════════════════════════════════════════

function remplirFormulairePourModifier(contact) {

    champNom.value = contact.nom;
    champPrenom.value = contact.prenom;
    champTelephone.value = contact.telephone;
    champEmail.value = contact.email;
    champCategorie.value = contact.categorie;

    contactIdEnModification = contact._id;
    // TODO: Afficher le bouton Modifier
    status.textContent = "";
}

// ══════════════════════════════════════════════════════
// ÉTAPE 7 — Modifier un contact (UPDATE)🎀
// Ajouter un eventListener click sur le bouton Modifier
// Vérifier que contactIdEnModification n'est pas null
// Vérifier que les champs sont remplis
// Créer un objet contact avec les nouvelles valeurs
// Envoyer un fetch PUT vers API_URL + "/" + contactIdEnModification
// Recharger la liste avec chargerContacts()
// Réinitialiser le formulaire
// Remettre contactIdEnModification à null
// Cacher le bouton Modifier
// Afficher un message de succès ou d'erreur
// ══════════════════════════════════════════════════════

// → Bouton Modifier : pré-remplir le formulaire avec 
// les données du contact, puis envoyer la modification ( PUT /api/contacts/:id )

btnModifier.addEventListener("click", () => {

    if (!contactIdEnModification) return;
    if (!validerFormulaire()) return;

    const nouveauContact = {
        nom: champNom.value,
        prenom: champPrenom.value,
        telephone: champTelephone.value,
        email: champEmail.value,
        categorie: champCategorie.value,
    };

    try {
        const res = await fetch(`${API_URL}/${contactIdEnModification}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(nouveauContact)
        });
        if (!res.ok) throw new Error();
        await chargerContacts();
        // TODO: Réinitialiser le formulaire
        contactIdEnModification = null;
        // TODO: Cacher le bouton Modifier
        status.textContent = "Contact modifié :D";
    } catch {
        status.textContent = "Une erreur s'est produite xI";
    }
});

// ══════════════════════════════════════════════════════
// ÉTAPE 8 — Validation du formulaire🎀
// Créer une fonction validerFormulaire()
// Vérifier que nom a au moins 2 caractères
// Vérifier que prenom a au moins 2 caractères
// Vérifier que telephone n'est pas vide
// Vérifier que email contient "@"
// Vérifier que categorie n'est pas vide
// Retourner true si tout est valide, sinon false
// ══════════════════════════════════════════════════════

// → Validation : vérifier que tous les champs sont remplis avant l'envoi

function validerFormulaire() {

    // TODO: Réinitialiser les erreurs dans les champs

    let isValid = true;

    if (champNom.value.length < 2) {
        isValid = false;
        champNom.classList.add("erreur");
        status.textContent = "Le nom doit avoir au moins 2 caractères.";
    }
    else if (champPrenom.value.length < 2) {
        isValid = false;
        champPrenom.classList.add("erreur");
        status.textContent = "Le nom doit avoir au moins 2 caractères.";
    }
    else if (champTelephone.value === "") {
        isValid = false;
        champTelephone.classList.add("erreur");
        status.textContent = "Le nom doit avoir au moins 2 caractères.";
    }
    else if (!champEmail.value.includes("@")) {
        isValid = false;
        champEmail.classList.add("erreur");
        status.textContent = "Le nom doit avoir au moins 2 caractères.";
    }
    else if (champCategorie.value === "") {
        isValid = false;
        champCategorie.classList.add("erreur");
        status.textContent = "Le nom doit avoir au moins 2 caractères.";
    }
    return isValid;
}

// ══════════════════════════════════════════════════════
// ÉTAPE 9 — Bonus : recherche🎀
// Ajouter un eventListener input sur le champ recherche
// Filtrer les contacts par nom, prénom ou email
// Réafficher seulement les contacts qui correspondent
// ══════════════════════════════════════════════════════

/*6 Bonus (optionnel)
⭐ Recherche : filtrer les contacts en temps réel (événement input ) par nom, prénom ou email
⭐ Confirmation : afficher une confirmation avant de supprimer un contact ( confirm() )
⭐ Compteur : afficher le nombre total de contacts */

champRecherche.addEventListener("input", () => {
    const saisie = champRecherche.value.toLowerCase();
    const filtre = contacts.filter(contact => {
        contact.nom.toLowerCase().includes(filtre) ||
            contact.prenom.toLowerCase().includes(filtre) ||
            contact.email.toLowerCase().includes(filtre)
    });
    afficherContacts(filtre);
});

// TODO: Confirmation de supression

compteur.textContent = `${listeContacts.length}`;

// ══════════════════════════════════════════════════════
// ÉTAPE 10 — Chargement initial
// Appeler chargerContacts() quand la page est prête
// ══════════════════════════════════════════════════════

chargerContacts();