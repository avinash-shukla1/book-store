import "dotenv/config";
import mongoose from "mongoose";
import app from "./app.js";

try {
  await mongoose.connect(
    process.env.MongoDBURI || "mongodb://127.0.0.1:27017/bookstore",
    { serverSelectionTimeoutMS: 5000 },
  );
  const port = process.env.PORT || 4000;
  app.listen(port, () => console.log("Book API listening on " + port));
} catch {
  console.error(
    "Cannot connect to MongoDB. Check MongoDBURI and start your database.",
  );
  process.exitCode = 1;
}
