const Animal = require('../models/Animal');


exports.getAnimals = async (req,res) => {
    try {
        const animals = await Animal.findAll();
        res.json(animals);
    } catch (error) {
        res.status(500).json({error: error.message})
    }
}





exports.addAnimal = async (req,res) => {
    try {
    const newAnimal = await Animal.create(req.body);
    res.status(201).json(newAnimal);
}catch(error){
    res.status(400).json({error: error.message})
}
}



exports.updateAnimal = async (req,res) => {
    try {
        const animal = await Animal.findByPk(req.params.id);
        if (!animal) {
            return res.status(404).json({error:'Nem található állat ezzel az azonosítóval!'})
        }


        await animal.update(req.body);
        res.json(animal)
    } catch (error) {
        res.status(400).json({error:error.message})
    }
}



exports.deleteAnimal = async (req,res) => {
    try {
        const animal = await Animal.findByPk(req.params.id);

        if (!animal) {
           return res.status(400).json({error:'Nem található állat ezzel az azonosítóval!'})
        }

        await animal.destroy();
        res.json({message:"Sikeres törlés"})

    } catch (error) {
         res.status(500).json({error:error.message})
    }
}
