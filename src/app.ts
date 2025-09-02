import express, { Express } from "express";
import dotenv from "dotenv";

dotenv.config();

const PORT = process.env.PORT ?? 3000;

const app: Express = express();

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
