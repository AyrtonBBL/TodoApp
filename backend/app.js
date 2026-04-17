const express = require('express');
const cors = require('cors');
const todoRoutes = require('./routes/todoRoutes');

const app = express();
const port = 3000; 

app.use(cors({origin: '*'})); 
app.use(express.json()); // ca c'est Indispensable pour lire le req.body des requêtes POST et PUT "je crois"

// L'utilisation des routes
app.use('/api', todoRoutes); 

app.listen(port, () => console.log(`Serveur démarré sur le port ${port}`)); 