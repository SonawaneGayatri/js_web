//Loops in javascript 

// for loopThe for loop repeats a block of code a specific number of times. It contains initialization, condition, and increment/decrement in one line.
for (let i = 0; i < 5; i++) {
    
        console.log("Hello World!");
    
    }
  
//2 while Loop executes as long as the condition is true. It can be thought of as a repeating if statement. 
let j = 0;
while (j < 3) {
    console.log("Number:", j);
    j++;
}

//3 do-while Loop The do-while loop is similar to while loop except it executes the code block at least once before checking the condition.
let k = 0;
do {
    console.log("Iteration:", k);
    k++;
} while (k < 3);

//4. JavaScript for-in Loop - used to iterate over the properties of an object. It only iterate over keys of an object which have their enumerable property set to “true”.

const obj = { name: "Ashish", age: 25 }
for (let key in obj) {
    console.log("key=",key, ":","value=", obj[key]);
};

//practice question 1 
// print all even nu from 0 to 100
for (let num=0;num<=10;num++){
if(num%2==0){
    console.log("num = ",num);
    }
}
//practice question 2
//create a game where you start with any random game number. ask the user to keep guessing the game number until the user enter correct value.
let gameNum=25;
let userNum = prompt("guess the game number :");
while(userNum != gameNum){
    userNum = prompt(" you entered wrong number.guess the number again  :");
}
console.log("congratulation,you entered the right number");
