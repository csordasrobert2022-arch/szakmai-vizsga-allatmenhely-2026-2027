const express = require('express')
const cors = require('cors')
const { sequelize } = require('./models');
const animalRoutes = require('./routes/animalRoutes')
const usersRoutes = require('./routes/usersRoutes')
const medicalRecordsRoutes = require('./routes/medicalRecordsRoutes');


const app = express()

const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use('/api/animals', animalRoutes);
app.use('/api/users' , usersRoutes);
app.use('/api/medicalrecords' , medicalRecordsRoutes)



async function startServer() {
    try {
        await sequelize.authenticate();
        await sequelize.sync({alter: true});
        console.log("adatbazis szinkronizalva")
        app.listen(PORT, () => console.log(`A backend fut a ${PORT}-es porton.`));
    } catch (error) {
        console.log("Hiba a szerver indulásakor ", error)

    }
}


startServer();