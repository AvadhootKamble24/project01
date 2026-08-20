const express=require('express');

const PORT=8080;

const app=express();

app.use(express.json());

app.get('/api/health',(req,res)=>{
    return res.status(200).json({
        success:true,
        message:"API is healthy and running"
    })
})

app.listen(PORT,()=>{
    console.log(`Server is running on port: ${PORT}`)
})