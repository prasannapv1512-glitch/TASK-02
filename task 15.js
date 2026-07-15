
let employees = {
    Rahul: "Present",
    Arun: "Absent",
    Kamal: "Present",
    Priya: "Present",
    Divya: "Absent"
};

let presentCount = 0;
let absentCount = 0;

console.log("Present Employees:");
for (let employee in employees) {
    if (employees[employee] === "Present") {
        console.log(employee);
        presentCount++;
    }
}

console.log("\nAbsent Employees:");
for (let employee in employees) {
    if (employees[employee] === "Absent") {
        console.log(employee);
        absentCount++;
    }
}

console.log("\nTotal Present :", presentCount);
console.log("Total Absent :", absentCount);   