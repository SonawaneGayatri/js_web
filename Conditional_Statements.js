//conditinal statement 
// 1 if Statement - is used to evaluate a particular condition.
let y = 20;

if (y % 2 === 0) {
    console.log("Even");
}

// 2 if-else Statement - in which the else statement is written after the if statement and it has no condition in their code block.

let age = 25;

if (age >= 18) {
    console.log("Adult")
} else {
    console.log("Not an Adult")
};

// 3  else if Statement - in JavaScript allows handling multiple possible conditions and outputs, evaluating more than two options based on whether the conditions are true or false.
const x = 0;

if (x > 0) {
    console.log("Positive.");
} else if (x < 0) {
    console.log("Negative.");
} else {
    console.log("Zero.");
};


// 4 Ternary Operator ( ?: ) The conditional operator, also referred to as the ternary operator (?:), is a shortcut for expressing conditional statements in JavaScript.
let year = 21;

const result =
    (year >= 18) ? "You are eligible to vote."
        : "You are not eligible to vote.";

console.log(result);

/*5 . Using Switch Statement (JavaScript Switch Case)
As the number of conditions increases, you can use multiple else-if statements in JavaScript. but when we dealing with many conditions, the switch statement may be a more preferred option.*/

const marks = 85;

let Branch;

switch (true) {
    case marks >= 90:
        Branch = "Computer science engineering";
        break;
    case marks >= 80:
        Branch = "Mechanical engineering";
        break;
    case marks >= 70:
        Branch = "Chemical engineering";
        break;
    case marks >= 60:
        Branch = "Electronics and communication";
        break;
    case marks >= 50:
        Branch = "Civil engineering";
        break;
    default:
        Branch = "Bio technology";
        break;
}

console.log(`Student Branch name is : ${Branch}`);

 //user input with popup
let name = prompt("hello");
console.log(name);

//practice question 
//get user to input a number using prompt("enter a number : ") check if the number is a multiple of 5 or not.  
let number = prompt("enter a number");
if (number % 5 == 0){
console.log(number,"is multiple of 5");
} else{
    console.log(number,"is  not multiple of 5");
}



