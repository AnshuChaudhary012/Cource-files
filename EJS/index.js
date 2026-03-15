import express from "express"
const app = express();
const port = 3000;


app.get("/", (req, res, )=>{
    res.render("/view/index.ejs", {
        dayType: "a weekday" ,
        advice : "it's time to work hard"
    } )
})

app.listen(port, ()=>{
    console.log(`listening to the port ${port}`)
} )