const express = require('express');
const bodyParser = require('body-parser');
const reviewRoutes = require('./routes/reviews');

const app = express();
app.use(bodyParser.json());
app.use('/reviews', reviewRoutes);

app.listen(3003, () => console.log("Review service running on port 3003"));
