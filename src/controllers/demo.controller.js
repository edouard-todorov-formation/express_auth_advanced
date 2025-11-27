//outil qu'on a crée pour se connecter a la DB
import { pool } from "../db/index.js";

/***********************************
 ***test post man : GET    http://localhost:3777/api.demo/search/safe?email=emaildeDB
                    GET    http://localhost:3777/api.demo/search/safe?email=emaildeDB
    requete sql qui recupere tout les users: SELECT id, email, created_at FROM users WHERE email = "" OR "1"="1"
 */

// fonction de recherche avec request sql préparée
export async function searchUserSafe(req, res, next) {
    try {
        const {email} = req.query; //!!!!!!!!!!!!!!!!!!!! verif difference entre query et body
        console.log("get email", email);
        

        const [rows] = await pool.execute(
            "SELECT id, email, created_at FROM users WHERE email = ?",
            [email]
        );


        console.log("result request", rows);


        return res.json({
            message: "requete safe avec execute",
            data: rows
        });

    } catch (error) {
        console.log("erreur", error);
        next(error);
        
    }
}

export async function searchUserUnsafe(req, res) {
    try {
        const {email} = req.query;
        console.log("get email", email);

        const sql = "SELECT id, email, created_at FROM users WHERE email = '" + email + "'";
        // autre type de concatenation:
        //`SELECT id, email, created_at FROM users WHERE email = '${email}'`
        console.log(sql);

        const [rows] = await pool.query(sql);

        return res.json({
            message: "requete sans execute",
            data: rows
        })
        
    } catch (error) {
        console.log("erreur", error);
        next(error);        
    }
}