const express = require("express");
const cors = require("cors");

const users = require("./routes/users");
const cars = require("./routes/cars");
const sell = require("./routes/sell");
const buy = require("./routes/buy");
const brands = require("./routes/brands");
const filters = require("./routes/filters");
const models = require("./routes/models");
const contact = require("./routes/contact");
const inspectionRoutes = require("./routes/inspect");
const login = require("./routes/login");
const signup = require("./routes/signup");
const booking = require("./routes/booking");
const testDrive =require("./routes/testdrive");
const contactSeller = require("./routes/contactSeller");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/users", users);
app.use("/cars", cars);
app.use("/sell", sell);
app.use("/buy", buy);
app.use("/brands", brands);
app.use("/filters", filters);
app.use("/models", models);
app.use("/contact", contact);
app.use("/api", inspectionRoutes);
app.use("/login", login);
app.use("/signup", signup);
app.use("/api", booking);
app.use("/api", testDrive);
app.use("/api", contactSeller);
app.get("/", (req, res) => {
    res.send("Redrive Backend Running 🚀");
});

app.listen(5000, () => {
    console.log("Server Running on Port 5000");
});