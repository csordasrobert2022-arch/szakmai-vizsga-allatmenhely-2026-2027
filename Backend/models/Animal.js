const {DataTypes} = require('sequelize');
const sequelize = require('../config/database');


const Animal = sequelize.define('Animal',{
name:{type:DataTypes.STRING,allowNull:false},
species:{type:DataTypes.ENUM('kutya','macska','egyeb'),allowNull:false},
breed:{type:DataTypes.STRING,allowNull:true},
age:{type:DataTypes.INTEGER,defaultValue: 0},
gender:{type:DataTypes.ENUM('Him','Nosteny'),allowNull:false},
description:{type:DataTypes.TEXT,allowNull:true},
image_url:{type:DataTypes.STRING,allowNull:true},
status:{type:DataTypes.ENUM('orokbefogadhato','gondozasalatt','orokbefogadva'),defaultValue:'orokbefogadhato',allowNull: false},









})


module.exports = Animal