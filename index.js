const express = require("express");
const path = require("path");
const filesRouter = require("./routes/files");

const app = express();

app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.set("view engine", "ejs");
app.set("views", path.resolve("./view"));

app.get("/", (req, res) => {
  return res.render("homePage");
});
app.use("/files", filesRouter);

app.listen(8000, () => {
  console.log("server started on port 8000");
});
