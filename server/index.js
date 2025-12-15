import express from 'express'
import mongoose from 'mongoose'
import morgan from 'morgan'
import cors from 'cors'

mongoose.connect('mongodb://127.0.0.1:27017/ecom');
const app = express()
const PORT = 3000

const Produit = mongoose.model('Produit', {
    nom: String,
    description: String,
    prix: Number,
    stock: Number
});

const Utilisateur = mongoose.model('Utilisateur', {
    nom: String,
    email: String,
    password: String,
    role: String
})

const Commande = mongoose.model('Commande', {
    libel: String,
    etat: String,
    client: String
});

app.use(cors({
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'HEAD', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Origin', 'X-Requested-With', 'Accept', 'x-client-key', 'x-client-token', 'x-client-secret', 'Authorization'],
    credentials: true
}))

app.use(express.json())


app.post("/produits", (req, res) => {
    const produit = new Produit({nom: req.body.nom, description: req.body.description, prix: req.body.prix, stock: req.body.stock})
    produit.save().then(() => console.log('product are saved !'));
    res.json(produit)
})

app.post("/utilisateurs", (req, res) => {
    const utilisateur = new Utilisateur({nom: req.body.nom, email: req.body.email, password: req.body.password, role: req.body.role})
    utilisateur.save().then(() => console.log('user are saved !'));
    res.json(utilisateur)
})

app.get("/utilisateurs", async (req, res) => {
    const utilisateurs = await Utilisateur.find({})
    console.log(utilisateurs)
    res.json(utilisateurs)
})

app.post("/commandes", async (req, res) => {
    const commande = new Commande({libel: req.body.libel, etat: req.body.etat, client: req.body._id})
    commande.save().then(() => console.log('commande are saved !'));
    res.json(commande)
})

app.get("/commandes/:clientID", async (req, res) => {
    const commandes = await Commande.find({client: req.params.clientID})
    res.json(commandes)
})

app.listen(PORT, () => console.log('http://localhost:'+PORT))