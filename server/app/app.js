const express=require('express');
const healthRoute=require('./routes/healthRoutes')
const userRoute=require('./routes/userRoutes')

const app=express();

app.use(express.json());
app.use('/api',healthRoute)
app.use('/api/users',userRoute)

app.use((error, req, res, next) => {
	if (error.code === 11000) {
		return res.status(409).json({ success: false, message: 'Email already exists' });
	}

	if (error.name === 'ValidationError') {
		return res.status(400).json({ success: false, message: error.message });
	}

	console.error(error);
	return res.status(500).json({ success: false, message: 'Internal server error' });
});

module.exports=app;
