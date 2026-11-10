const express = require('express');
const router = express.Router();
const medicalrecordsController = require('../controllers/medicalRecordsController');


router.get('/',medicalrecordsController.getMedicals);
router.post('/', medicalrecordsController.addMedical);
router.put('/:id',medicalrecordsController.updateMedical);
router.delete('/:id',medicalrecordsController.deleteMedical)


module.exports = router