let a="hii";
a="hello";
console.log(a);

let title = "Frontend Bootcamp"; 
let score = 90; 
let isActive = true; 
let noValue = null; 
let notSet; 

//Arthimetic operator
let sum = 10 + 5;
let diff = 10 - 5;
let mul = 10 * 5;
let div = 10 / 5;

//Comparision operator
5 > 2; // true
5 === "5"; // false (strict equality)
5 == "5"; // true  (avoid)

//logical
true && false; // false
true || false; // true
!true; // false

//if-else
let marks = 85;

if (marks >= 90) {
  console.log("A Grade");
} else if (marks >= 75) {
  console.log("B Grade");
} else {
  console.log("C Grade");
}

//switch
let role = "admin";

switch (role) {
  case "admin":
    console.log("Full access");
    break;
  case "user":
    console.log("Limited access");
    break;
  default:
    console.log("No access");
}

//For loop
for (let i = 1; i <= 5; i++) {
  console.log(i);
}

//while loop
let i=1
while(i<=3){
    console.log(i)
    i++
}

//function
function greet() {
  console.log("Hello Developer!");
}

greet();

//funtion with parameters
function add(a, b) {
  return a + b;
}

console.log(add(10, 20));

//arrow function
const multiply = (x, y) => x * y;

console.log(multiply(5, 4));

//array
const fruits = ["Apple", "Banana", "Mango"];

console.log(fruits[0]); // Apple

//operation in  array
fruits.push("Orange"); // add to end
fruits.pop(); // remove last
fruits.shift(); // remove first
fruits.unshift("Kiwi"); // add first
fruits.includes("Mango"); // true

//object
const student = {
  name: "Arjun",
  age: 22,
  course: "Frontend",
};

console.log(student.name); // Arjun

//add/update/delete 
student.city = "Mumbai"; // add
student.age = 23; // update
delete student.course; // delete

//nested object
const user = {
  name: "Riya",
  address: {
    city: "Delhi",
    pin: 110001,
  },
};

console.log(user.address.city);
