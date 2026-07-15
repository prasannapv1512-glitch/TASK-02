
let burger = (150);
let pizza = (300);
let juice = (80);

let subtotal = burger + pizza + juice;

let gst = subtotal * 0.18;

let grandTotal = subtotal + gst;

console.log("Burger Price :", burger);
console.log("Pizza Price :", pizza);
console.log("Juice Price :", juice);
console.log("Subtotal :", subtotal);
console.log("GST (18%) :", gst);
console.log("Grand Total :", grandTotal);