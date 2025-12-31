require("dotenv").config();
const morgan = require("morgan");
const express = require("express");
const bodyParser = require("body-parser");
const routes = require("./routes/orders");

const app = express();
app.use(bodyParser.json());
app.use(morgan("combined"));
app.use("/orders", routes);
const PORT = process.env.PORT || 3002;

app.listen(PORT, () => console.log("Order Service running on port ", PORT));
