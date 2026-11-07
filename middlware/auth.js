const jwt = require('jsonwebtoken')


// exports.isAuth = (req,res,next)=>{
//     if(!req.session.userID){
//         return res.redirect('/login')
//     }
//     next()
// }


exports.isLogin = (req,res,next)=>{
    if(req.cookies.authToken){
        return res.redirect('/dashboard')
    }
    next()
}

exports.isAuth = (req,res,next)=>{
    try{
        const token = req.cookies.authToken;
        if(!token){
              return res.redirect('/login')
        }

        const decodeToken = jwt.verify(token, process.env.JWT_SECRECT_KEY)
        req.user=decodeToken;
        next();
    }catch(error){
       return res.clearCookie('authToken').redirect('/login')
    }
}

