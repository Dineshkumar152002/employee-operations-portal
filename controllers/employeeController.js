const Employee = require("../models/Employee");
const{
    employees,
    getNextEmployeeId
} = require("../data/employeesData");

async function getAllEmployees(req,res,next){
  //console.log("2. Inside Route");
try{
    const employees = await Employee.find();
    res.json(employees);
}
catch(error){
    next(error);
}
}
async function getEmployeesbyID(req,res,next){
  try{


const employeeId = req.params.id;
    // Search employee in array
    const employee = await Employee.findById(employeeId);



    // Employee not found
    if (!employee) {

        return res.status(404).json({
            message: "Employee not found"
        });

    }

    // Employee found
    res.json(employee);
}

catch(error){
    next(error);
}
}

async function createEmployee(req,res,next){
    
    
    try{
      const createnewEmployee = await Employee.create(req.body);
    
      res.status(201).json(createnewEmployee);
    }
    catch(error){

    next(error);
}

}
async function updateEmployeebyID(req,res,next){

    try{

    const employeeId= req.params.id;

    const updatedEmployee = await Employee.findByIdAndUpdate(employeeId, req.body, {
        new: true,
        runValidators: true
    });

    if (!updatedEmployee) {
        return res.status(404).json({
            message: "Employee not found"
        });
    }
    res.json(updatedEmployee);
}
catch(error){
    next(error);
}
}
async function deleteEmployeebyID(req,res,next){
  
  try{

  
    const employeeId = req.params.id;

    
    const deletedEmployee = await Employee.findByIdAndDelete(employeeId);

    // Employee not found
    if (!deletedEmployee) {

        return res.status(404).json({
            message: "Employee not found"
        });

    }
    res.json({
        message:"Employee deleted successfully"
    });
}
catch(error){
    next(error);
}
}

module.exports={
  getAllEmployees,
  getEmployeesbyID,
  createEmployee,
  updateEmployeebyID,
  deleteEmployeebyID

}