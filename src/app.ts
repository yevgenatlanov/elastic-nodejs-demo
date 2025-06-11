import express from "express";
import router from "./routes/posts";

const app = express();
app.use(express.json());

app.use("/posts", router);

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
