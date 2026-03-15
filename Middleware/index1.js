import bodyParser from "body-parser";
import express from "express";
import { dirname } from "path";
import { fileURLToPath } from "url";
const __dirname = dirname(fileURLToPath(import.meta.url));

export const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({extended:true}));

app.post("/submit", (req, res , next)=>{
  console.log("running successfully")
  console.log(req.body)
})

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/public/index.html");
  console.log(__dirname + "/public/index.html");
  console.log(__dirname);
  console.log(fileURLToPath(import.meta.url));
});

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});
