import express from 'express';
const app = express();
const port = 3000;

app.get("/", (req, res)=>{
    res.send(`<h1> this is the main area </h1>`)
})
app.get("/about", (req, res)=>{
    res.send(`<h1> this is about section </h1>`)
})
app.get("/contact", (req, res)=>{
    res.send(`<h1> this is the contact </h1>`)
})
app.get("/details", (req, res)=>{
    res.send(`<h1>  details here </h1>`)
})

app.listen(port , ()=>{
    console.log (`server is running in the port no. ${port}`)
})