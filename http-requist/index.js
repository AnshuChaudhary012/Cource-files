import express from 'express';
const app = express();
const port = 3000;
// always remember useing methods i foget most of the time 
app.get("/", (req , res)=>{
    res.send(`<body>

  <h1>Welcome to My Website</h1>
  <p>This is a simple paragraph to show some text on the page.</p>

  <h2>My Favorite Languages</h2>
  <ul>
    <li>HTML</li>
    <li>CSS</li>
    <li>JavaScript</li>
  </ul>

  <h2>Login Form</h2>
  <form>
    <label>Name:</label>
    <input type="text" placeholder="Enter your name"><br><br>

    <label>Email:</label>
    <input type="email" placeholder="Enter your email"><br><br>

    <button type="submit">Submit</button>
  </form>

</body>`);

});



app.listen(port, ()=>{
    console.log ("local host is working on port 3000")
})