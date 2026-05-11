// ============================================================
// MINI-PROJET — Carnet de contacts (Serveur)
// 420-245-AH | Programmation Web 1 | Collège Ahuntsic
//
// Équipe :
//   Nom 1 : Yasmina Gabriela Cabrera
//   Nom 2 : Jaynelle Latortue-Raymond
//
// Date : 2026-05-07
// ============================================================

// 1. Importer les modules nécessaires
//    - express
//    - mongoose
//    - cors
//    - Le modèle Contact depuis ./models/Contact.js

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Contact = require("./modules/Contact");


// 2. Créer l'application Express et configurer les middlewares
//    - express.json() pour parser le body des requêtes
//    - cors() pour autoriser les requêtes du client

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));


// 3. Connexion à MongoDB
//    - URL : mongodb://localhost:27017/carnet_contacts

async function connexionDBContact() {
    try {
        mongoose.connect("mongodb://localhost:27017/carnet_contacts");
        console.log("Connexion réussie! :)");

    } catch (error) {
        console.log("Connexion échouée :(", error.message);
    }
}

connexionDBContact();

// 4. Routes API

// GET /api/contacts — Récupérer tous les contacts

app.get("/api/contacts", async (req, res) => {
    try {
        const contacts = await Contact.find();
        res.json(contacts);

    } catch (error) {
        res.status(500).json({ message: "Erreur GET contacts." });
    }
});

// GET /api/contacts/:id — Récupérer un contact par son id

app.get("/api/contacts/:id", async (req, res) => {
    try {
        const contact = await Contact.findById(req.params.id);

        if (contact) {
            res.json(contact);
        } else {
            res.status(404).json({ message: "Erreur GET contact" });
        }

    } catch (error) {
        res.status(500).json({ message: "Erreur serveur" });
    }
});

// POST /api/contacts — Ajouter un nouveau contact

app.post("/api/contacts", async (req, res) => {
    try {
        let nouveauContact = await new Contact({
            nom: req.body.nom,
            prenom: req.body.prenom,
            telephone: req.body.telephone,
            email: req.body.email,
            categorie: req.body.categorie
        }).save();

        res.status(201).json(nouveauContact);

    } catch (error) {
        res.status(400).json({ message: "Champ manquant" });
    }
});

// PUT /api/contacts/:id — Modifier un contact existant

app.put("/api/contacts/:id", async (req, res) => {
    try {
        const contact = await Contact.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        if (contact === null) {
            res.status(404).json({ message: "Contact non trouvé PUT" });
        } else {
            res.json(contact);
        }

    } catch (error) {
        res.status(500).json({ message: "Erreur serveur PUT" });
    }
});

// DELETE /api/contacts/:id — Supprimer un contact

app.delete("/api/contacts/:id", async (req, res) => {
    try {
        const contact = await Contact.findByIdAndDelete(req.params.id);
        if (!contact) {
            res.status(404).json({ message: "Contact non trouvé DELETE" });
        } else {
            res.json(contact);
        }

    } catch (error) {
        res.status(500).json({ message: "Erreur serveur DELETE" });
    }
});

// 5. Démarrer le serveur sur le port 3000

app.listen(3000, () => console.log("Serveur démarré sur : http://localhost:3000"));
