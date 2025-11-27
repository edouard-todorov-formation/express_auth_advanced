import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { pool } from '../db/index.js';
import { env } from '../config/env.js';



export async function register({email, password}) {
    // validation basique (si les champs sont présent)
    if(!email || !password) {
       const error = new Error('email et mdp obligatoire');
       error.status = 400;
       throw error;
    }
    //hash du mdp
    const hash = await bcrypt.hash(password, 10); 
    //enregistrer l'utilisateur dans la db
    const query = `INSERT INTO users (email, password_hash) VALUES (?,?)`;
    const [result] = await pool.execute(query, [email, hash]);

    return {
        id: result.insertId,
        email, 
        created_at: new Date()
    }
}

// export async function login({email, password}) {
//     //on recupere email et mdp
//     const { email, password} = req.body;
//     //on cherche le user dans db
//     const [rows] = await pool.execute('SELECT * FROM users WHERE email = ?', [email]);
//     const user = rows[0];
//     //on gere le cas ou on ne trouve pas de user
//     if(!user) {
//         const error = new Error("utilisateur inexitant");
//         error.status = 401;
//         throw error;
//     }
//     //on compare le mdp fournis avec le mdp hash de la db
//     const match = await bcrypt.compare(password, user.password_hash);
//     if(!match) {
//         console.log('mdp incorrect');
//         return res.status(401).json({error:'mdp incorrect'});
//     }
//     //on genere un token avec jwt
//     const token = jwt.sign(
//         {sub: user.id, email: user.email}, //payload (dans mini du token)
//         env.jwtSecret, //clé secret de mon .env que je recupere via mon fichier env.js
//         { expiresIn: '1h'} //durée de validité du token
//     )
//     //on prepare la response (avec le token)
//     res.json({token})
// }