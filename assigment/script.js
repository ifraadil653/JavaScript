// Take a number in a variable
letnum = 5; // apna number yahan change kar sakte ho

console.log("The number is: " + num);
console.log("Addition (num + 5): " + (num + 5));
console.log("Subtraction (num - 3): " + (num - 3));
console.log("Multiplication (num * 2): " + (num * 2));
console.log("Division (num / 2): " + (num / 2));

let a = 2, b = 1;
let result = --a - --b + ++b + b--;

console.log("Final values:");
console.log("a = " + a);      // 1
console.log("b = " + b);      // 0
console.log("result = " + result); // 2

// Step by step explanation
a = 2; b = 1;
console.log("--a = " + (--a)); // a becomes 1

a = 1; b = 1;
console.log("--a - --b = " + (--a - --b)); // a=0, b=0 → 0-0=0

a = 0; b = 0;
console.log("--a - --b + ++b = " + (a - b + ++b)); // b=1 → 0-0+1=1

a = 0; b = 1;
console.log("--a - --b + ++b + b-- = " + (a - b + b + b--)); 
// b=1 (used), then b becomes 0 → 0-0+1+1=2
// Program to take input name and greet user
let userName = prompt("Enter your name:");
document.write("Hello " + userName + "! Welcome to JavaScript.<br>");
// Program to take input number and show multiplication table
let num = prompt("Enter a number for multiplication table:", 5); 
// agar user kuch na likhe to default 5 hoga

document.write("<h3>Multiplication Table of " + num + "</h3>");
for (let i = 1; i <= 10; i++) {
  document.write(num + " x " + i + " = " + (num * i) + "<br>");
}

// a) Take three subjects name
let subject1 = prompt("Enter first subject name:");
let subject2 = prompt("Enter second subject name:");
let subject3 = prompt("Enter third subject name:");

// b) Total marks for each subject
let totalMarks = 100;

// c) Obtained marks for each subject
let obtained1 = parseInt(prompt("Enter obtained marks for " + subject1));
let obtained2 = parseInt(prompt("Enter obtained marks for " + subject2));
let obtained3 = parseInt(prompt("Enter obtained marks for " + subject3));

// d) Calculate total and percentage
let totalObtained = obtained1 + obtained2 + obtained3;
let grandTotal = totalMarks * 3;
let percentage = (totalObtained / grandTotal) * 100;

// e) Show result in table
document.write("<table border='1' cellspacing='0' cellpadding='5'>");
document.write("<tr><th>Subject</th><th>Total Marks</th><th>Obtained Marks</th></tr>");
document.write("<tr><td>" + subject1 + "</td><td>" + totalMarks + "</td><td>" + obtained1 + "</td></tr>");
document.write("<tr><td>" + subject2 + "</td><td>" + totalMarks + "</td><td>" + obtained2 + "</td></tr>");
document.write("<tr><td>" + subject3 + "</td><td>" + totalMarks + "</td><td>" + obtained3 + "</td></tr>");
document.write("</table><br>");

document.write("Total Obtained Marks: " + totalObtained + " out of " + grandTotal + "<br>");
document.write("Percentage: " + percentage.toFixed(2) + "%");