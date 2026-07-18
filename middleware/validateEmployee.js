function validateEmployee(req,res,next){
    if(!req.body.name || !req.body.name.trim()){
    return res.status(400).json({
        message: "Name is required"
    });
}
if (!req.body.department || !req.body.department.trim()) {

    return res.status(400).json({
        message: "Department is required"
    });

}

if (req.body.age === undefined || req.body.age === null) {

    return res.status(400).json({
        message: "Age is required"
    });

}
if(typeof req.body.age !== "number"){
    return res.status(400).json({
        message: "Age must be a number"
    });
}
if(req.body.age<=0){
    return res.status(400).json({
        message: "Age should be above 0"
    });
}
next();

}
module.exports = validateEmployee;