const sequelize = require('../config/database');
const User = require('./Users');
const Animal = require('./Animal');
const Medicalrecords = require('./medicalrecords')

User.hasMany(Animal,{
    foreignKey:{
        name:'userId',
        allowNull:true,
    },
    as:'animals',
    onDelete:'SET NULL'
})


Animal.belongsTo(User,{
    foreignKey:{
        name:'userId',
        allowNull:true,
    },
    as:'owner',
})




Animal.hasMany(Medicalrecords,{
    foreignKey:{
        name:'animalId',
        allowNull:false,
    },
    as:'medicalrecords',
    onDelete:'CASCADE'
})



Medicalrecords.belongsTo(Animal,{
    foreignKey:{
        name:'animalId',
        allowNull:false,
    },
    as:'animal'
})


module.exports = {
  sequelize,
  User,
  Animal,
  Medicalrecords,
};