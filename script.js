// ----------------------(Chapter 31-34: Date Methods)---------------------------------

// Q1
var date = new Date();

document.write(date + "<br><br>");

// Q2
var currentMonth = new Date();
var Months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

document.write("Current Month: " + Months[currentMonth.getMonth()] + "<br><br>");

// Q3
var today = new Date();
var dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

alert("Today is " + dayNames[today.getDay()]);

// Q4
var currentDays = new Date();
var day = currentDays.getDay();

if (day === 0 || day === 6) {
  alert("It's Fun day");
} else {
  alert("It's Working Days");
}

// Q5
var today = new Date();
var date1 = today.getDate();

if (date1 <= 15) {
  document.write("First fifteen days of the month" + "<br><br>");
} else {
  document.write("Last days of the month" + "<br><br>");
}

// Q6
var now = new Date();

var milliseconds = now.getTime();

var minutes1970 = milliseconds / (1000 * 60);

document.write("Current Date: " + now + "<br>");
document.write("Elapsed milliseconds since January 1, 1970: " + milliseconds + "<br>");
document.write("Elapsed minutes since January 1, 1970: " + minutes1970 + "<br><br>");

// Q7
var Meridiem = new Date();
var hours = Meridiem.getHours(); // 0–23

if (hours < 12) {
  alert("It's AM");
} else {
  alert("It's PM");
}

// Q8
var laterDate = new Date(2020, 11, 31);

document.write("Later date: " + laterDate + "<br><br>");

// Q9
var ramadanStart = new Date("June 18, 2015");
var now = new Date();
var diffMilli = now - ramadanStart;
var diffDays = Math.floor(diffMilli / (1000 * 60 * 60 * 24));

alert(diffDays + " days have passed since 1st Ramadan, 2015");

// Q10
var referenceDate = new Date("Dec 05, 2015 22:50:16");
var beginning2015 = new Date("Jan 01, 2015 00:00:00");
var diffMilli = referenceDate - beginning2015;
var diffSeconds = Math.floor(diffMilli / 1000);

document.write("On reference date " + referenceDate + ", " + diffSeconds + " seconds had passed since beginning of 2015" + "<br><br>");

// Q11
var currentDate1 = new Date();
document.write("current date: " + currentDate1 + "<br>");

currentDate1.setHours(currentDate1.getHours() - 1);
document.write("1 hour ago, it was " + currentDate1 + "<br><br>");

// Q13
var age = prompt("Enter your age:");
var now = new Date();
var years1970 = Math.floor(now.getTime() / (1000 * 60 * 60 * 24 * 365));
var birthYear = 1970 + (years1970 - age);

document.write("Your age is " + age + "<br>");
document.write("Your birth year is " + birthYear + "<br><br>");

// Q14
var customerName = "M.Ashfaq";
var currentMonth1 = "September";
var numberOfUnits = 410;
var chargesPerUnits = 16;
var latePayment = 350;

var netAmountPayable = numberOfUnits * chargesPerUnits;
var grossAmountPayable = netAmountPayable + latePayment;

document.write("<h1>K-Electric Bill</h1> <br>");
document.write("Customer Name: " + customerName + "<br>");
document.write("Month: " + currentMonth1 + "<br>");
document.write("Number Of Units: " + numberOfUnits + "<br>");
document.write("Charges Per Units: " + chargesPerUnits + "<br><br>");
document.write("Net Amount Payable (Within Due date): " + netAmountPayable + "<br>");
document.write("Late Payment Surcharge: " + latePayment + "<br>");
document.write("Gross Amount Payable (After Due Date): " + grossAmountPayable + "<br>");
