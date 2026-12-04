const express = require('express');
const cors = require('cors');


const app = express();

const PORT = 5200;

app.use(cors());


app.listen(PORT,()=>{
    console.log(`server started on port ${PORT}`);
});