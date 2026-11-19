let mongoose = require('mongoose')

let employeeModel = new mongoose.Schema({
        name:{
            type:String,
            required:true
        },
        email:{
            type:String,
            required:true,
            unique:true
        },
        password:{
            type:String,
            required:true,
        },
        profile:{
            type:String
        },
        documents:{
            type:[String]
        }
    },{
        timestamps:true
    }
)

module.exports=mongoose.model("employee",employeeModel)
 