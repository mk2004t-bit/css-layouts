import express from "express";
const app = express();
const port = 3000;

app.use(express.static("public"));

app.get("/",(req, res) => {
  res.render("./index.ejs");
});
app.get("/tablelayout", (req, res) => {
  res.render("./tablelayout.ejs");
});
app.get("/displaylayout", (req, res) => {
  res.render("./displaylayout.ejs");
});
app.get("/floatlayout", (req, res) => {
  res.render("./floatlayout.ejs");
});


app.listen(port, ()=>{
  console.log(`server is running on port ${port}`);
})
