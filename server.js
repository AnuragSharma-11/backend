const express = require('express')

const app = express()

app.get('/', (req,res)=>{
    res.send('Hello Welcome page')
});



app.listen(3001);
