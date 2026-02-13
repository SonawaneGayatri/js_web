/*Functions in JavaScript are reusable blocks of code designed to perform specific tasks. 
They allow you to organize, reuse, and modularize code. 
It can take inputs, perform actions, and return outputs.*/

//create own function
function myfunction(){
    console.log("hello learn JS");
}
myfunction(); //function calling 
myfunction();

// Function add 2 number
function sum(x,y){ //function with parameter
    sum=x+y; //local variable 
    console.log(sum);
}
sum(2,3);

 // arrow function 
 /*They don’t have their own this. They inherit this from the surrounding context.
For functions with a single expression, the return is implicit, making the code more concise.
Arrow functions do not have access to the arguments object, which is available in regular functions.*/
 const arrowSum = (a,b) =>{
    console.log(a+b);
 };
 //practice question
 /* create a function using the function keyword that takes a string as an arguments & 
 return the number of vowel in the string*/
 function countVowel(str){
    let count = 0;
    for(const char of str){
    if(char =='a' || char == 'e' || char =='o' || char =='o' || char =="u"){ 
        count++;
    }
}
    
        console.log(count);
    
 }
 // practice question 
 //craete an arrow function to perform the same task
const countVowel = (str) =>{
    let count = 0;
    for(const char of str){
    if(char =='a' || char == 'e' || char =='o' || char =='o' || char =="u"){ 
        count++;
    }
}
   
        console.log(count);
}
/*The forEach() method calls a function for each element in an array. 
The forEach() method is not executed for empty elements.*/
let sum = 0;
const numbers = [65, 44, 12, 4];
numbers.forEach(myFunction);

function myFunction(item) {
  sum += item;
}