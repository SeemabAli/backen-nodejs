import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.send("Welcome to Basecampy!");
});



export default app;