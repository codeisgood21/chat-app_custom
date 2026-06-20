const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./config/connectDB");
const router = require("./routes/index");
const cookiesParser = require("cookie-parser");
const { app, server } = require("./socket/index");

//middleware -> everytime the requests gets checked by any routing function that is a middleware
// const app = express()
app.use(
  //Only allow requests from this specific frontend URL ,and allow it to include cookies and authorization headers 
  cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
  })
);
//these are middlewares
app.use(express.json()); // json type data ko accesseble type form me convert krdeta hai 
app.use(cookiesParser());// cookies ko accesible form me convert krna 

const PORT = process.env.PORT || 8080;

app.get("/", (request, response) => {
  response.json({
    message: "Server running at " + PORT,
  });
});

//api endpoints
app.use("/api", router);

connectDB().then(() => {
  server.listen(PORT, () => {
    console.log("server running at " + PORT);
  });
});
