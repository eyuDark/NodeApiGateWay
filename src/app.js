import express from "express";
import proxyRoutes from "./routes/proxyRoutes.js";
import logger from "./middlewares/logger.js";


const app = express();

app.get("/", (req,res) => {
  res.send("Hello, World!");
});


app.use(logger)
app.use('/api', proxyRoutes);
app.listen(3000);

export default app;