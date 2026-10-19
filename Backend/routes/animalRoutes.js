const express = require('express')
const router = express.Router()
const controller = require('../controllers/animalController')




router.get('/',controller.getAnimals)
router.post('/',controller.addAnimal)
router.put('/:id',controller.updateAnimal)
router.delete('/:id',controller.deleteAnimal)


module.exports = router;
