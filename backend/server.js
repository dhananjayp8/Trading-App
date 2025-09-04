import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { OpenAI } from "openai";
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 6001;

app.get("/", (req, res) => {
  res.json({ message: "Hello there!" });
});

app.listen(PORT, () => {
  console.log(`Server running at port ${PORT}`);
});
