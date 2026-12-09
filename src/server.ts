import express from "express";
import connectDB from "./config/database";
import dotenv from "dotenv";
dotenv.config();
const app = express();
const port = 1997;

app.get("/api/health", (req, res) => {
  res.status(200).send("Hello Mr Parth Panchal. This is a Backend server.");
});

const startServer = async () => {
  await connectDB();
  app.listen(port, () => {
    console.log(`Your backend app listening on port ${port}`);
    console.log(
      `You can open the link to verify: http://localhost:${port}/api/health`,
    );
  });
};
startServer();
