const mongoose = require('mongoose')

const UserModel=new mongoose.Schema({
   username:{type:String,unique:true,required:true},
   password:{type:String,required:true}
})

const UserSchema=mongoose.model('Users',UserModel)
module.exports=UserSchema
