import express from "express";
import connectDB from "./config/database.js";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.routes.js";
import homeRoutes from "./routes/home.routes.js";
import userRoutes from "./routes/user.routes.js";
import { errorMiddleware } from "./middleware/error.middleware.js";
import figlet from "figlet";

dotenv.config();
const app = express();
const port = Number(process.env.PORT) || 1997;

app.use(express.json());

app.get("/api/health", (req, res) => {
  res.status(200).send("Hello Mr Parth Panchal. This is a Backend server.");
});
app.use("/api/home", homeRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use(errorMiddleware);

const startServer = async () => {
  await connectDB();

  app.listen(port, () => {
    console.log(`Your backend app listening on port ${port}`);

    figlet("Welcome, Mr Parth Panchal", function (err, data) {
      if (err) {
        console.log("Something went wrong....");
        console.dir(err);
        return;
      }
      console.log(data);
    });

    console.log(
      `You can open the link to verify: http://localhost:${port}/api/health`,
    );
  });
};
startServer();
