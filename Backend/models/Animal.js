const {DataTypes} = require('sequelize');
const sequelize = require('../config/database');


const Animal = sequelize.define('Animal',{
name:{type:DataTypes.STRING,Allownull:false},
species:{type:DataTypes.STRING,Allownull:false},
age:{type:DataTypes.INTEGER,Allownull:false}




})


module.exports = Animal