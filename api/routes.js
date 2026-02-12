const express = require("express");
const router = express.Router();
const db = require("./db");

router.post("/login", (req,res)=>{

  const {username,password} = req.body;


  // ici on concatène direct l'input utilisateur
  // quelqu'un peut envoyer : ' OR 1=1 --
  const query = `SELECT * FROM users WHERE username='${username}' AND password='${password}'`;

  db.all(query,(err,rows)=>{
    if(err){

      // on envoie l'erreur brute → mauvais
      return res.send(err);
    }

    if(rows.length>0){
      res.send("connecté");
    } else {
      res.send("refusé");
    }
  });

});


router.get("/products",(req,res)=>{
  db.all("SELECT * FROM products",(err,rows)=>{
    res.json(rows);
  });
});


router.post("/add-product",(req,res)=>{

  const {name} = req.body;

  // aucun check admin ici
  // n'importe qui peut ajouter produit

  db.run(`INSERT INTO products(name) VALUES ('${name}')`);

  res.send("produit ajouté");
});

module.exports = router;
