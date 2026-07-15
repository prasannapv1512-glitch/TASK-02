let salary = Number(prompt("Enter Current Salary:"));
let incrementPercentage = Number(prompt("Enter Increment Percentage:"));

let incrementAmount = (salary * incrementPercentage) / 100;
let newSalary = salary + incrementAmount;

console.log("Old Salary :", salary);
console.log("Increment Amount :", incrementAmount);
console.log("New Salary :", newSalary);

