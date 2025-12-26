// index.js
const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Serve static files (CSS, JS, images)
app.use(express.static(path.join(__dirname, "public")));

// Tell Express where views are located
app.set("views", path.join(__dirname, "views"));

// Routes
const homeRoutes = require("./routes/home.routes");
const productRoutes = require("./routes/products.routes");

app.use("/", homeRoutes);
app.use("/products", productRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
