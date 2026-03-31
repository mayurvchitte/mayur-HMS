const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());

const route = require("./routes/routes");

mongoose
  .connect("mongodb://mongo:27017/HospitalData")
  .then(() => {
    console.log("MongoDB Connected");
  })
  .catch((err) => {
    console.log(err);
  });

app.use("/api", route);

app.listen(5000, "0.0.0.0", () => {
  console.log("Server Running on port 5000");
});

