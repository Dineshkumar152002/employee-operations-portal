require("dotenv").config();
const express = require("express");
const validateEmployee = require("./middleware/validateEmployee");
const employeeController = require("./controllers/employeeController");
const employeeData= require("./data/employeesData");
const employeeRoutes = require("./routes/employeeRoutes");
const errorHandler = require("./middleware/errorHandler");
const connectDB = require("./config/database");
const app = express();




function logger(req, res, next) {

    console.log("Time:", new Date());

    console.log("Method:", req.method);

    console.log("URL:", req.url);

    console.log("IP:", req.ip);

    next();

}
// Middleware
app.use(express.json());

const PORT = process.env.PORT;

app.get("/", (req, res) => {
    res.send("Welcome to Employees Portal");
});

app.get("/health", (req, res) => {
    res.send("Application is healthy");
});

app.get("/about", (req, res) => {
    res.send("Employee Operations Portal Version 1.0");
});

app.use("/employees", employeeRoutes);
app.use(errorHandler);


async function startServer(){
    await connectDB();
app.listen(PORT, () => {

    console.log(`Server is running on http://localhost:${PORT}`);

});
}
startServer();
