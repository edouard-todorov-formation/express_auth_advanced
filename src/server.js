// // Charge les variables d'environnement depuis le fichier .env
// import app from "./app.js"
// import {env} from "./config/env.js"
// import { testConnection, pool } from "./db/index.js";

// // Importe l'application Express définie dans app.js
// // const app = require("./app");

// // PORT du server
// const PORT = env.port;

//  //Verifie que le PORT a bien été récuperé
//  if(!PORT){
//     console.log("Le PORT n'existe pas. Completer le fichier .env");
//     process.exit(1);
//  }

// app.listen(PORT, ()=>{
//     console.log("Server lancé sur le PORT:" +PORT);   
//  });

//___________________________________________________________
//NOUVELLE VERSION
//___________________________________________________________
// import app from "./app.js";
// import { env } from "./config/env.js";
// import { testConnection, pool } from "./db/index.js";


// async function start(){
//     try{
//         await testConnection();
//         app.listen(env.port, ()=>{
//             console.log(`le server est pret et lancé sur le port suivant ${env.port}`);
            
//         })
//     }catch(error){
//         console.error('lancement server impossible', error);
//         process.exit(1);
//     }
// }


// if (import.meta.url === `file://${process.argv[1]}`) {
//     testConnection.then(()=>{
//         console.log('test terminé');
//         return pool.end();
        
//     })

//     .catch((error)=>{
//         console.error('test manuel echoué', error);
//         process.exit(1)
//     })
// }

// start();

//___________________________________________________________
//NOUVELLE VERSION SIMPLIFIé
//___________________________________________________________

import app from './app.js';
import { env } from './config/env.js';
import { testConnection } from './db/index.js';

async function start() {
    await testConnection();

    app.listen(env.port, ()=>{
        console.log(`serveur lancé sur le port ${env.port}`);
    })
}

start();