alert ("Withdraw amount should be multiple of 100!")
let balance = prompt("Enter Current Balance:");
let withdraw = prompt("Enter Withdraw Amount:");

if (withdraw <= balance && withdraw % 100 === 0) {
    balance = balance - withdraw;

    console.log("Transaction Successful");
    console.log("Remaining Balance :", balance);
} else {
    console.log("Transaction Failed");
}


