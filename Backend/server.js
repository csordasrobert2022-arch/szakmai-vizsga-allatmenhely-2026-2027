const express = require('express')
const cors = require('cors')
const sequelize = require('./config/database')
const animalRoutes = require('./routes/animalRoutes')



const app = express()

const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use('/api/animals', animalRoutes);


async function startServer() {
    try {
        await sequelize.sync({alter: true});
        console.log("adatbazis szinkronizalva")
        app.listen(PORT, () => console.log(`A backend fut a ${PORT}-es porton.`));
    } catch (error) {
        console.log("Hiba a szerver indulásakor ", error)

    }
}


startServer();