// ============================================================
// MINI-PROJET — Carnet de contacts
// 420-245-AH | Programmation Web 1 | Collège Ahuntsic
//
// Équipe :
//   Nom 1 : Yasmina Gabriela Cabrera
//   Nom 2 : ___________________________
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
→ Gérer les états : chargement, succès, erreur
 */



// ⊹︵︵︵⊹𝄞⊹︵︵︵⊹⊹︵︵︵⊹𝄞⊹︵︵︵⊹⊹︵︵︵⊹𝄞⊹︵︵︵⊹

// ============================================================

const API_URL = "http://localhost:3000/api/contacts";

// VOTRE CODE JAVASCRIPT ICI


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
const listeContacts = document.querySelector("#liste-contacts");
const status = document.querySelector("#status");
const champRecherche = document.querySelector("#recherche");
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





// ══════════════════════════════════════════════════════
// ÉTAPE 3 — Construire le HTML d'un contact
// Créer une fonction afficherContact(contact)
// Créer un div pour représenter le contact
// Ajouter le nom, prénom, téléphone, email et catégorie
// Ajouter un bouton Modifier
// Ajouter un bouton Supprimer
// Mettre des eventListener sur les boutons
// Ajouter le div dans la liste des contacts
// ══════════════════════════════════════════════════════


// ══════════════════════════════════════════════════════
// ÉTAPE 4 — Ajouter un contact (CREATE)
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



// ══════════════════════════════════════════════════════
// ÉTAPE 5 — Supprimer un contact (DELETE)
// Créer une fonction async supprimerContact(id)
// Demander une confirmation avec confirm()
// Envoyer un fetch DELETE vers API_URL + "/" + id
// Recharger la liste avec chargerContacts()
// Afficher un message de succès ou d'erreur
// ══════════════════════════════════════════════════════

// → Bouton Supprimer : envoyer la suppression ( DELETE /api/contacts/:id ) et retirer le contact de la page





// ══════════════════════════════════════════════════════
// ÉTAPE 6 — Préparer la modification d'un contact
// Créer une fonction remplirFormulairePourModifier(contact)
// Mettre les valeurs du contact dans les champs du formulaire
// Garder l'id du contact dans contactIdEnModification
// Afficher le bouton Modifier
// Changer le texte du status
// ══════════════════════════════════════════════════════



// ══════════════════════════════════════════════════════
// ÉTAPE 7 — Modifier un contact (UPDATE)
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






// ══════════════════════════════════════════════════════
// ÉTAPE 8 — Validation du formulaire
// Créer une fonction validerFormulaire()
// Vérifier que nom a au moins 2 caractères
// Vérifier que prenom a au moins 2 caractères
// Vérifier que telephone n'est pas vide
// Vérifier que email contient "@"
// Vérifier que categorie n'est pas vide
// Retourner true si tout est valide, sinon false
// ══════════════════════════════════════════════════════

// → Validation : vérifier que tous les champs sont remplis avant l'envo





// ══════════════════════════════════════════════════════
// ÉTAPE 9 — Bonus : recherche
// Ajouter un eventListener input sur le champ recherche
// Filtrer les contacts par nom, prénom ou email
// Réafficher seulement les contacts qui correspondent
// ══════════════════════════════════════════════════════

/*6 Bonus (optionnel)
⭐ Recherche : filtrer les contacts en temps réel (événement input ) par nom, prénom ou email
⭐ Confirmation : afficher une confirmation avant de supprimer un contact ( confirm() )
⭐ Compteur : afficher le nombre total de contacts */





// ══════════════════════════════════════════════════════
// ÉTAPE 10 — Chargement initial
// Appeler chargerContacts() quand la page est prête
// ══════════════════════════════════════════════════════