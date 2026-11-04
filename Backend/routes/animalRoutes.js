const express = require('express')
const router = express.Router()
const animalController = require('../controllers/animalController')




router.get('/animals',animalController.getAnimals)
router.post('/animals',animalController.addAnimal)
router.put('/animals/:id',animalController.requestAdoption)
router.get('admin/animals',animalController.getAnimalsAdmin)
router.put('admin/animals/:id',controller.deleteAnimal)


module.exports = router;
