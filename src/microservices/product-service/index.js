require("dotenv").config();
const morgan = require("morgan");
const express = require("express");
const bodyParser = require("body-parser");
const mongoose = require("mongoose");
const productRoutes = require("./routes/products");

const app = express();
app.use(bodyParser.json());

app.use(morgan("dev"));
app.use("/products", productRoutes);
const PORT = process.env.PORT || 3001;

mongoose
  .connect(process.env.MONGO_URL)
  .then(() => {
    console.log("MongoDB connected");
    app.use((req, res, next) => {
      console.log(`${req.method} ${req.url}`);
      next();
    });
    app.listen(PORT, () =>
      console.log("Product Service running on port ", PORT)
    );
  })
  .catch((err) => console.error("DB error:", err));
