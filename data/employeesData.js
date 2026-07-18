const employees = [];

let nextEmployeeId = 101;

module.exports = {

    employees,

    getNextEmployeeId() {

        return nextEmployeeId++;

    }

};