import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./database_folder/db.js";
import leadrouter from "./leadRoute/leadRoute.js";
dotenv.config();

const app = express();

app.use(express.json());
app.use(cors(
  {
    origin: "https://lead-management-system-eta-nine.vercel.app",
    credentials: true,
  }
));

app.use('/lead',leadrouter)

app.get('/',(req,res)=>{
    res.status(200).send("Welcome to the  Lead Management System ");
})
const startServer = async () => {
  try {
    await pool.connect();

    console.log("Database Connected");

    app.listen(process.env.PORT || 5000, () => {
      console.log(`Server running on ${process.env.PORT || 5000}`);
    });

  } catch (error) {
    console.log(error.message);
  }
};

startServer();