const express = require("express");

const app = express();
console.log(app)


app.get("/hello", (req, res) => {
  res.send("<h1>Hello World</h1>");
});

app.get("/", (req, res) => {
  res.send("APPLICATION IS RUNNING");
});
app.listen(3000, () => {
  console.log("server is runnig on port 3000");
});
