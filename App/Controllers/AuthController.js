const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const employeeModel = require('../Models/employee.model')

const { name } = require('ejs')

exports.registerForm = (req,res)=>{
    res.render('registerForm')
}
 
exports.loginForm = (req,res)=>{
    res.render('loginForm')
}

exports.registerUser = async(req,res)=>{
    try{
        // const {name,email,password} = req.body;
        // const passHash = await bcrypt.hash(password,12)
        // await employeeModel.create({
        //     name,email,password:passHash
        // })
       
        req.body.password = await bcrypt.hash(req.body.password,12) 
        //req.body.profile = req.file ? req.file.filename : null
       //  req.body.profile = req.files.map(file=>file.filename)       
        req.body.profile = req.files.profile ? req.files.profile[0].filename : null
        req.body.documents = req.files.documents ? req.files.documents.map(file=>file.filename) : null
        await employeeModel.create(req.body)
           res.redirect('/')
       }catch(error){
           res.status(400).json({
               success:false,
               message:error.message
           })
       }
}
 
exports.loginAuthUser = async(req,res)=>{
    try{
        const {email,password} = req.body;
        const user = await employeeModel.findOne({email})
        if(!user){
            return res.status(401,res.send("Invalid user"))
        }

        const isMatch = await bcrypt.compare(password,user.password)

        if(!isMatch){
              return res.status(401,res.send("Invalid email or password"))
        }

       // req.session.userID = user._id;
        const token = jwt.sign(
            {userID: user._id},
            process.env.JWT_SECRECT_KEY,
            {expiresIn:'10s'} //1 day
        )
        
        res.cookie('authToken',token,{
             maxAge:10* 1000,
             httpOnly:false
        })

        const refreshToken = jwt.sign(
            {userID: user._id},
            process.env.REFRESHJWT_SECRECT_KEY,
            {expiresIn:'7d'} //1 day
        )
        
        res.cookie('refreshToken',refreshToken,{
             maxAge:7 * 24 * 60 * 60 * 1000, //7 days
             httpOnly:false
        })

        res.redirect('/dashboard')
    }catch(error){
           res.status(400).json({
               success:false,
               message:error.message
           })
       }
}


exports.logout = (req,res)=>{
     res.clearCookie('authToken')
     res.clearCookie('refreshToken')
     return res.redirect('/login')
    // req.session.destroy((error)=>{
    //     if(error){
    //         return res.status(500).send('Logout failed')
    //     }

       
    // })
}