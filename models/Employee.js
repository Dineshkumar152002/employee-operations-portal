const mongoose = require("mongoose");
const employeeSchema = new mongoose.Schema({

    name: {

        type: String,

        required: true,

        trim: true,

        minlength: 3

    },

    department: {

        type: String,

        required: true,

        enum: ["DevOps", "Testing", "HR", "Development", "Dev"]

    },

    age: {

        type: Number,

        required: true,

        min: 18,

        max: 60

    }

});

const Employee = mongoose.model("Employee", employeeSchema);

module.exports = Employee;