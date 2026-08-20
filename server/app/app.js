const express=require('express');
const healthRoute=require('./routes/healthRoutes')
const PORT=8080;

const app=express();

app.use(express.json());
app.use('/api',healthRoute)

module.exports=app;
