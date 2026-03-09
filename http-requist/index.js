import express from 'express';
const app = express();
const port = 3000;
// always remember useing methods i foget most of the time 

app.get("/", (req , res)=>{
console.log(req.rawHeaders);
});



app.listen(port, ()=>{
    console.log ("local host is working on port 3000")
})