const {DataTypes} = require('sequelize');
const sequelize = require('../config/database')


const medrecords = sequelize.define('medicalrecords',{
treatment_type:{type:DataTypes.STRING(100),allowNull:false},
description:{type:DataTypes.TEXT,allowNull:true},
treatment_date:{type:DataTypes.DATEONLY,allowNull:false},
vet_name:{type:DataTypes.STRING(40),allowNull:false},






})

module.exports = medrecords;