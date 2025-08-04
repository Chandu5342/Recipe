const express=require('express')
const mongoose=require('mongoose')
const cors=require('cors')
const authroute=require('./routes/authroute')

const app=express()
app.use(express.json())
app.use(cors())
app.use('/auth',authroute);

mongoose.connect('mongodb://127.0.0.1:27017/test1')
app.get('/',(req,res)=>{
    res.status(200).json({msg:'hello'})
})
app.listen(500,()=>{
    console.log('server is running at port 500');
})
