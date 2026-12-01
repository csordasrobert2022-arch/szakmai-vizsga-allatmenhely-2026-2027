const bcrypt = require('bcrypt')
const Users = require('../models/Users');
const jwt = require('jsonwebtoken');

exports.register = async (req ,res) => {
    try {
        const {name , email , password , phone , role} = req.body;

        const existUser = await Users.findOne({ where : {email}});

        if (existUser) {
            return res.status(400).json({error: 'Ez az email cím már regisztrálva van!'})
        }


        const hashpassword = await bcrypt.hash(password,10);


        const newUser = await Users.create({
            name,email,password:hashpassword,phone,role: role || 'user'
        })


       res.status(201).json({message: 'Sikeres regisztracio' , 

            user:{
                id:newUser.id,
                name:newUser.name,
                email:newUser.email,
                role:newUser.role
            }
        })


    } catch (error) {
       return res.status(400).json({error:error.message})
    }
    
}


exports.login = async (req,res) => {
    try {
        const {email , password} = req.body;

    const existUser = await Users.findOne({where:{email}})

    if (!existUser) {
       return res.status(404).json({error: 'Nem található a fiók'})
    }


    const validpassword = await bcrypt.compare(password, existUser.password)


    if (!validpassword) {
       return res.status(401).json({error:'Helytelen jelszó'})
    }



    const token = jwt.sign(
            { id: existUser.id, role: existUser.role },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );

    res.json({
        message:'Sikeres Bejelentkezés',
        token,

        user:{
            id:existUser.id,
            name:existUser.name,
            email:existUser.email,
            role: existUser.role
        }
    })

} catch (error) {
        res.status(500).json({error:error.message})
    }


}
    
    