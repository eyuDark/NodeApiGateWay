import express from "express";
import proxyRoutes from "./routes/proxyRoutes.js";


const app = express();

app.get("/", (req,res) => {
  res.send("Hello, World!");
});



app.use('/api', proxyRoutes);

app.listen(3000);

export default app;