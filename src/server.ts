import express from "express";
import connectDB from "./config/database";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.routes.js";
dotenv.config();
const app = express();
const port = Number(process.env.PORT) || 1997;

app.use(express.json());

app.get("/api/health", (req, res) => {
  res.status(200).send("Hello Mr Parth Panchal. This is a Backend server.");
});

app.use("/api/auth", authRoutes);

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
