console.log("hello world");//use to print anything
// variable  to declare
let name_="gayatri"; console.log(name_)// Once you’ve used let to define a variable, you cannot declare it again within the same block.
var age =25; console.log(age)//var was the sole keyword for variable declaration,
const rollNo=21; console.log(rollNo) //The const keyword in JavaScript is used to create variables that cannot be redeclared or changed after their first assignment.

//Data types 
//primitive Data type 
let price=100;
console.log("price: "+price);//Numbers are always stored in double-precision 64-bit binary format

let Full_name="Sonawane";
console.log("Full_name: "+Full_name);//Strings are made up of a list of characters, essentially an array of characters.

let isFollow=true;  //Boolean - Represents a logical entity and can have two values: true or false.
console.log(isFollow);

let x; // undefined- A variable that has not been assigned a value is undefined.
console.log(x);

let x_=null;  //This type has only one value: null.
console.log(x_);

let _x=BigInt("123"); //BigInt is a built-in object providing a way to represent whole numbers larger than 253-1.
console.log(_x);

let y=Symbol("Hello");
console.log(y);

//Non primitives Data type 
//object  - store multiple data. store in key value pair
const Student = {
    fullName:"Gayatri Sonawane",
    age:21,
    isPass:8.0,
};
console.log(Student);
console.log(Student["fullName"]); //one more way to call object individul value
console.log(Student.age); //here it calling function by . dot operater.

Student["fullName"]="Gayatri";

console.log(Student["fullName"]);


//practice questions 1
 
const product={
    Name:"Ballpen",
    rating:4,
    offer: 5,
    price:250,
};
console.log(product);

//practice question 2 
const profile={
    name:"Gayatri",
    post:10,
    followers:1000,
    following:4,
    isFollow:true,


};