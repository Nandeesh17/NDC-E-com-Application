const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const productRoutes = require("./routes/product.routes");
const cartRouters = require("./routes/cart.routes");

const app = express();

//Middlewares

app.use(cors());
app.use(express.json());

//connection
connectDB();

//Routing

app.use("/api/products",productRoutes)
app.use("/api/cart",cartRouters)

const PORT = process.removeListener.PORT || 5000;
app.listen(PORT, () => console.log(`server is running on port ${PORT}`))
