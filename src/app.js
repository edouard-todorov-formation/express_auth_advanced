//import avec import
import express from "express"; // framework pour créer l'application web
import cors from "cors";
import morgan from "morgan";
import authRoutes  from "./routes/auth.routes.js";
import demoRoutes from "./routes/demo.routes.js";
//exemple import avec require
// const express = require("express"); 

// Création de l'app express
const app = express();

// Activation des middlewares
app.use(cors()); //permet aux clients externes (ex: frontend React, Angular...) d'accéder à ton API
app.use(express.json()); //middleware pour parser automatiquement les données JSON envoyées dans les requêtes
app.use(morgan("dev")); //middleware qui affiche dans la console un log propre de chaque requête HTTP
//middleware qui gere les erreurs, capture tout type d'erreur et renvois une reponse
app.use((err, req, res, next) =>{
    console.error(err);
    res.status(err.status || 500).json({
        error: err.mesaage || "erreur serveur"
    });
    
});

//route de test
app.get("/test",(req, res)=>{
    console.log("test de route ok");
    res.send("route ok");
})
//route parent pour l'auth
app.use('/api/auth', authRoutes);

//route parent pour demo
app.use("/api/demo", demoRoutes);

//middleware qui gere les erreurs, capture tout type d'erreur et renvoi une response
app.use((err, req, res, next)=>{
    console.error(err);
    res.status(err.status || 500).json({
        error: err.message || 'erreur serveur'
    });
});

//ici ajout si besoin des dossiers statiques (images, fichiers...)
// Exemple : app.use("/public", express.static("public"));

// Middleware de gestion des routes inexistantes (404 personnalisé)
// app.use(notFound);

// Export de l'application Express pour pouvoir l'utiliser dans server.js
export default app;