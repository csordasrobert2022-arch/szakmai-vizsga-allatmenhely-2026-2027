const {DataTypes} = require('sequelize');
const sequelize = require('../config/database');

const User = sequelize.define('User',{
name:{type:DataTypes.STRING,allowNull:false},
email:{type:DataTypes.STRING,unique:true,allowNull:false},
password:{type:DataTypes.STRING,allowNull:false},
phone:{type:DataTypes.STRING(30),allowNull:false},
role:{type:DataTypes.ENUM('admin','user'), allowNull:false, defaultValue:'user'},





})

module.exports = Users