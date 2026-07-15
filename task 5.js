let purchase = Number(prompt("Enter Purchase Amount:"));
let premiumUser = confirm("Are you a Premium User?");

let discount;
let finalPrice;

if (purchase > 5000 && premiumUser) {
    discount = purchase * 0.20; 
} else {
    discount = purchase * 0.10; 
}

finalPrice = purchase - discount;

console.log("Original Price :", purchase);
console.log("Discount :", discount);
console.log("Final Price :", finalPrice);