const express = require("express");
const cors = require("cors");
const routes = require("./routes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api",routes);

// serveur en mode dev + stack trace visibles
app.listen(3001,()=>console.log("API lancée"));
