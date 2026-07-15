let Age = prompt("Enter your Age:");

let ID = confirm("Do you have employee ID:");

let Attendance = prompt("Enter your attendance persentage");

if (Age >=18 && ID && Attendance >=75)
{
    console.log("Access Granted");
    alert("Access Granted")

}
else{
    console.log("Access Denied");
    alert("Access Denied")
}
