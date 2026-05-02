
const express = require('express');

const cors =require('cors');

const db = require('./utils/db-connection');
const User = require('./models/user');
const userRoutes = require('./routes/userRoutes');
const app= express();


app.use(cors());

 app.use(express.json());

app.use(userRoutes);



db.sync({force:true})
.then(()=>{

    console.log('Database is connected and tables created')

    app.listen(5000,()=>{ 
        console.log('Server is running');
    })
})
.catch(err=> console.log('Sync error:', err))