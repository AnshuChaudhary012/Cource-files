import express from 'express';
const app = express();
const port = 3000;
// always remember useing methods i foget most of the time 

app.get("/", (req , res)=>{
res.send (`<h1><center>Heading here </center></h1>`);
});

app.get("/about", (req, res)=> {
 res.send(`<h1> this is about page`)
})
app.get("/home", (req, res)=> {
 res.send(`<h1> this is home page`)
})



app.listen(port, ()=>{
    console.log ("local host is working on port 3000")
})