const express = require('express')

const {employeeFetch,employeeCreate,employeeUpdate,employeeDelete} = require('../App/Controllers/EmployeeController')
const {isAuth,isLogin,refreshToken} = require('../middlware/auth')
const {upload} = require('../middlware/upload')
const {registerForm,registerUser,loginForm,loginAuthUser,logout} = require('../App/Controllers/AuthController')
let router = express.Router();
  
 router.get('/',registerForm)
 router.get('/login',isLogin,loginForm)
 //router.post('/register',upload.single('profile'),registerUser)
//router.post('/register',upload.array('profile',5),registerUser)
router.post('/register',upload.fields([
    {name:'profile',maxCount:1},
    {name:'documents',maxCount:3}
]),registerUser)

 router.post('/login-auth',loginAuthUser)
 router.get('/refresh-token',refreshToken)

 router.get('/dashboard',isAuth,(req,res)=>{
     res.render('dashboard')
 })

 
 router.get('/logout',logout)
 router.get('/api/employees',employeeFetch)
 router.post('/api/create-emp',employeeCreate)
 router.put('/api/update-emp/:id',employeeUpdate)
 router.delete('/api/delete-emp/:id',employeeDelete)

 module.exports=router;