const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

app.use(express.json());


app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/products", require("./routes/productRoutes"));
app.use("/api/orders", require("./routes/orderRoutes"));


mongoose.connect(process.env.MONGO_URI)
.then(() => {
  console.log("DB connected");
  app.listen(5000, () => console.log("Server running"));
})
.catch(err => console.log(err));