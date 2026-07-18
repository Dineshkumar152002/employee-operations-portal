const express = require("express");
const router = express.Router();

const validateEmployee = require("../middleware/validateEmployee");

const {
    getAllEmployees,
    getEmployeesbyID,
    createEmployee,
    updateEmployeebyID,
    deleteEmployeebyID
} = require("../controllers/employeeController");

router.get("/", getAllEmployees);

router.get("/:id", getEmployeesbyID);

router.post("/", validateEmployee,createEmployee);

router.put("/:id", updateEmployeebyID);

router.delete("/:id", deleteEmployeebyID);

module.exports = router;