const express=require('express')
const UserModel=require('../models/User')
const bcrypt=require('bcrypt')
const route=express.Router();


route.post('/register',async (req,res)=>{
    const {username,password}=req.body;
    const user= await UserModel.findOne({username})
    if(user)
    {
        return res.status(401).json({msg:"user existed"});
    }
const hashpassword = await bcrypt.hash(password, 10);
    const newuser=new UserModel({username,password:hashpassword})
    await newuser.save()
    return res.status(200).json({msg:"user success registerd"})
})

route.get('/test',(req,res)=>{
    res.status(200).json({msg:"calling"})
})

module.exports=route