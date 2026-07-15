let Name = prompt("Enter your Name:");
let age = prompt("Enter your Age:");
let acceptTerms = confirm("Do you accept the Terms and Conditions?");

if (acceptTerms) {
    alert("Registered Successfully");
    
    console.log("Name:", Name);
    console.log("Age:", age);
    console.log("Terms Accepted:", acceptTerms);
} else {
    alert("Registration Cancelled. Please accept the Terms and Conditions.");
}