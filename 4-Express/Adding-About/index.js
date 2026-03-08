import express from "express"
const app = express();
const port = 3000 ;

app.get("/", (req , res)=>{
    res.send(" <h1> Hello World!! </h1>")
});
app.get("/about", (req , res)=>{
    res.send(" <h1> this is about </h1>")
});
app.get("/contact", (req , res)=>{
    res.send(" <h1> 8708991980 this is my phone number </h1>")

});





app.listen(port, ()=> {
    console.log(`server running on port ${port}`)
});
