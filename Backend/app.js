import express from "express";
import cors from "cors";
import books from "./route/book.route.js";
import readers from "./route/user.route.js";

const app = express();
app.disable("x-powered-by");
app.use(cors({ origin: process.env.CLIENT_ORIGIN || "http://localhost:5173" }));
app.use(express.json({ limit: "16kb" }));
app.use("/book", books);
app.use("/user", readers);
export default app;
