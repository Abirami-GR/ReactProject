const express = require("express");
const app = express();
const path = require("path");
const dotenv = require("dotenv");
const productsRouter = require("./routes/product");
const orderRouter = require("./routes/order");
const connectDatabase = require("./Config/connectDatabase");
const cors = require("cors");

dotenv.config({ path: path.join(__dirname, "config", "config.env") });

connectDatabase();
app.use(express.json());
app.use(cors());
app.use("/api/v1", productsRouter);
app.use("/api/v1", orderRouter);

app.listen(process.env.PORT, () => {
  console.log(
    `Server listening to port ${process.env.PORT} in ${process.env.NODE_ENV}`
  );
});
