import express from "express";
import cors from "cors";
import type { Request, Response } from "express";
import AuthRoutes from "../routes/authRoutes.js" ;
import PaiementRoutes from "../routes/authRoutes.js" ;
import mongoose from "mongoose";


const app = express();

app.use(cors());
app.use(express.json());

// routes
app.use("/api/auth", AuthRoutes);
app.use("/api/auth", PaiementRoutes);

// mongoDB
mongoose.connect("mongodb://localhost:27017/sante_mobile", {})
   .then(() => console.log("MongoDB connecté "))
   .catch((err) => console.log("Erreur MongoDB :", err))


app.listen(3000, () => console.log("Serveur lancé sur http://localhost:3000"));