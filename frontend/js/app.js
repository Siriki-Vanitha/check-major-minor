//variable
// let name="vanitha";
// let age=20;
// const pi=3.14;
// console.log(name);
// console.log("external js file is loaded!");
// console.log("this is the professional way to write js");

// alert("welcome to javascript class!")


// let name=prompt("what is your name")
// console.log(name);

// let result=coonfirm("are you ready to learn js?");
// console.log(result);



//  let A=10;
//  let B=20;
// console.log("enter your name");
// console.log("what is your fav subject");
// age=A=B;
// console.log(age);
// 
// let result=10+5*2;
// console.log(result);
// console.log("5"+2);
// console.log("5"-2);


// 


// console.log(true+1);
// console.log(false +1);

// console.log(boolean(1));
// console.log(boolean(0))


// task1 29/4/26

// let name = "Vanitha";
// let age = 18;
// let favSubject = "Web Development";

// let result = 5 * 10;

// console.log("Name:", name);
// console.log("Age:", age);
// console.log("Favourite Subject:", favSubject);
// console.log("5 * 10 =", result);

// task2 29/4/26

// 

//pre increment

// 
//post increment

// let i = 0;

// while (i < 5) {
//   console.log(i++);
// }

//pre decrement
// let i = 6;

// while (i > 1) {
//   console.log(--i);
// }

//post decrement

// let i = 5;

// while (i > 0) {
//   console.log(i--);
// }

// console.log("5"+2);
// console.log("5"-2);


//convert string to number
// let str = "25";
// let num = Number(str);

// console.log(num);
// console.log(typeof num);

//convert string to number

// let number = 50;
// let stringValue = String(number);

// console.log(stringValue);
// console.log(typeof stringValue);

// Boolean conversion
// let value1 = 1;
// let value2 = 0;

// console.log(Boolean(value1));
// console.log(Boolean(value2));

//addition with string

// console.log("5" + 2);
// substraction with string
// console.log("5" - 2);
// boolean with math
// console.log(true + 1);
// console.log(false + 1);


// let name="vanitha";
// let age=20;

// let users={
//     name:"vanitha",
//     age=20,
// }


// function createuser(){
//     let name=document.getElementById("name input").value;
//     let age=document.getElementById("age input").value;


//     if (name===""|| age==="")return;

//     let user=[{
//         name:name,
//         age:age
//     }];


// console.log("user fuction called");
   
// }
// function displayusers( user){
//     let result=` <p>Name: $(user.name)</p>,
//     <p>Age:$(user.age)</p>
//     `;

    
//     document.getElementById("output").innerHTML=result;
// }

// function expression
// const greet=function(name){
//     return'hello'+name;

// }
// console.log(greet);

// arrow function

// const greet=(name) =>{
//     return 'hello'+nsme;
// }

// console.log(greet("vanitha"));

const nameInput = document.getElementById('nameInput');
const ageInput = document.getElementById('ageInput');
const createBtn = document.getElementById('createBtn');
const result = document.getElementById('result');

createBtn.addEventListener('click', function() {
    const name = nameInput.value;
    const age = parseInt(ageInput.value);

    // Clear previous classes
    result.classList.remove('major', 'minor');

    if (name === '' || isNaN(age)) {
        result.textContent = 'Please enter name and valid age';
        result.style.color = 'black';
        return;
    }

    if (age >= 18) {
        result.textContent = `${name} is a Major`;
        result.classList.add('major'); // Green
    } else {
        result.textContent = `${name} is a Minor`;
        result.classList.add('minor'); // Red
    }
});



// 1. FUNCTION DECLARATION / Named Function
// function greet(name) {
//     return "Hello " + name;
// }
// console.log(greet("Vanitha")); // Output: Hello Vanitha

// // 2. FUNCTION EXPRESSION / Anonymous Function
// const sayHi = function(name) {
//     return "Hi " + name;
// };
// console.log(sayHi("Ravi")); // Output: Hi Ravi

// // 3. ARROW FUNCTION - ES6
// const welcome = (name) => {
//     return "Welcome " + name;
// };
// console.log(welcome("Priya")); // Output: Welcome Priya

// // 3a. Arrow Function - Short Syntax (1 parameter, 1 line)
// const shout = name => "Hey " + name + "!";
// console.log(shout("Vanitha")); // Output: Hey Arjun!

// // 4. IIFE - Immediately Invoked Function Expression
// (function() {
//     console.log("IIFE runs immediately"); // Output: IIFE runs immediately
// })();

// // 5. CONSTRUCTOR FUNCTION
// function Person(name, age) {
//     this.name = name;
//     this.age = age;
// }
// const user1 = new Person("Kiran", 25);
// console.log(user1.name, user1.age); // Output: Kiran 25

// // 6. GENERATOR FUNCTION
// function* countUp() {
//     yield 1;
//     yield 2;
//     yield 3;
// }
// const counter = countUp();
// console.log(counter.next().value); // Output: 1
// console.log(counter.next().value); // Output: 2

// // 7. ASYNC FUNCTION
// async function fetchData() {
//     return "Data fetched";
// }
// fetchData().then(data => console.log(data)); // Output: Data fetched

// // 8. METHOD IN OBJECT
// const calculator = {
//     add: function(a, b) {
//         return a + b;
//     },
//     // Method shorthand ES6
//     subtract(a, b) {
//         return a - b;
//     }
// };
// console.log(calculator.add(5, 3)); // Output: 8
// console.log(calculator.subtract(10, 4)); // Output: 6

// // 9. CALLBACK FUNCTION
// function processUser(name, callback) {
//     console.log("Processing...");
//     callback(name);
// }
// processUser("Sara", function(name) {
//     console.log("Callback executed for " + name); // Output: Callback executed for Sara
// });

// // 10. HIGHER ORDER FUNCTION
// function multiply(x) {
//     return function(y) {
//         return x * y;
//     };
// }
// const multiplyBy2 = multiply(2);
// console.log(multiplyBy2(5)); // Output: 10

// // Your example from notebook:
// function greet() {
//     return "In JS the fun is very easy";
// }
// console.log(greet()); // Output: In JS the fun is very easy