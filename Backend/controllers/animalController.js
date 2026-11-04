const Animal = require('../models/Animal');


exports.getAnimals = async (req,res) => {
    try {
        const animals = await Animal.findAll({where:{status:'orokbefogadhato'}});
        res.json(animals);
    } catch (error) {
        res.status(500).json({error: error.message})
    }
}





exports.addAnimal = async (req,res) => {
    try {
    const {name , species, breed,age,gender,description, image_url} = req.body;
    const newAnimal = await Animal.create(
        {
            name,
            species,
            breed,
            age,
            gender,
            description,
            image_url,
            status:'orokbefogadhato'

        }
    );
    res.status(201).json({message:'Állat sikeresen feltöltve',newAnimal});
}catch(error){
    res.status(400).json({error: error.message})
}
}



exports.requestAdoption = async (req,res) => {
    try {
        const animal = await Animal.findByPk(req.params.id);
        if (!animal) {
            return res.status(404).json({error:'Nem található állat ezzel az azonosítóval!'})
        }

        if (animal.status !== 'orokbefogadhato') {
            return res.status(400).json({error:'Az állat nem örökbefogadható'})
        }

        

    

        await animal.update({status:'kezelesallatt'});
        res.json(animal)
    } catch (error) {
        res.status(400).json({error:error.message})
    }
}

exports.getAnimalsAdmin = async (req,res) => {
    try {
        const animals = await Animal.findAll({where:{status:'kezelesallatt'}});
        res.json(animals);
    } catch (error) {
        res.status(500).json({error: error.message})
    }
}






exports.adminDecision = async (req,res) => {
    try {
        const { id } = req.params;
        const { decision } = req.body;

        const animal = await Animal.findByPk(id);

        if (!animal) {
            return res.status(404).json({message:'az állat nem található'})
        }


        let newStatus;

        if (decision === 'aproved') {
            newStatus = 'orokbefogadva'
        }
        else if (decision === 'rejected') {
            newStatus = 'orokbefogadhato'
        }else{
            return res.status(400).json({message:'Érvénytelen döntés'})
        }

        await animal.update({status: newStatus})
        res.json({message:'sikeres döntés'})

    } catch (error) {
        res.status(500).json({message:'Hiba a döntés során' , error:error.message})
    }

}
