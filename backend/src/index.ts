import "reflect-metadata";
import express from "express";
import cors from "cors";
import router from "./route";
import { AppDataSource } from "./data-source";

const app = express();

const PORT = 5000;

app.use(
  express.json({
    limit: "1mb",
  })
);

app.use(
  cors({
    origin: ["http://localhost:5173"],
    credentials: true,
  })
);

app.get("/", (req, res) => {
  res.status(200).send({
    code: 200,
    success: true,
    message: "server get test ok",
  });
});

app.use("/api", router);

AppDataSource.initialize()
  .then(() => {
    console.log("✅ Connected to MySQL");

    app.listen(PORT, () => {
      console.log(`Server is running at http://localhost:${PORT}`);
    });
  })
  .catch((error) => console.error("❌ Error connecting to DB:", error));
