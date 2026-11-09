const medicals = require("../models/medicalrecords");



exports.getMedicals = async (req,res) => {
    try {
        const medical = await medicals.findAll();
        res.json(medical)
    } catch (error) {
        res.status(500).json({error: error.message})
    }

}



exports.addMedical = async (req,res) => {
    try {
        const {treatment_type,description,treatment_date,vet_name} = req.body;
        const newAnimal = await medicals.create({
            treatment_type,
            description,
            treatment_date,
            vet_name


        })

        res.status(201).json({message:"A kezelés sikeresen hozááadva.", newAnimal})

    } catch (error) {
        res.status(400).json({error:error.message})
    }
}





exports.updateMedical = async (req,res) => {
    try {
        const medical = await medicals.findByPk(req.params.id);
        if (!medical) {
           return res.status(404).json({message:"Nem található ez a kezelés"})
        }

        const {treatment_type,description,treatment_date,vet_name} = req.body;


        await medical.update({
            treatment_type,
            description,
            treatment_date,
            vet_name


        });
        return res.status(200).json({message:'A kezelés sikeresen módosítva'})
        

    } catch (error) {
        res.status(400).json({error:error.message})
    }
}



exports.deleteMedical = async (req,res) => {
 try {
    const medical = await medicals.findByPk(req.params.id);
    if (!medical) {
       return res.status(404).json({message:"Nem található ez a kezelés"})
    }

    await medical.destroy();
    return res.status(200).json({message:"A kezelés sikeresen törölve"})


 } catch (error) {
    res.status(400).json({error:error.message})
 }   
}