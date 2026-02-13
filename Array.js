//Array in JS 
/*An array in JavaScript is a data structure used to store multiple values in a single variable. 
It can hold various data types and allows for dynamic resizing. 
Elements are accessed by their index, starting from 0*/

let marks=[1,2,3,4,5];
console.log(marks);

//array indices
console.log("marks at zero index",marks[0]);

//change value 
console.log(marks[0]=10);
console.log(marks);//updatded array

//looping in array  
let heros=["hulk","thor","batman"];
console.log(heros);
for (let idx=0;idx<heros.length;idx++){
    console.log(heros[idx]);
}

//practice question
//for a given  array with marks of student -> [85,97,44,37,76,60]
// the avg marks of the entire class 

let student=[85,97,44,37,76,60];
let sum=0;
for(let i=0;i<student.length;i++){
    console.log(student[i]);//now we print present element of array
}
for(let val of student){
    sum+=val;
    }
    console.log(sum);//sum of all value present
    let avg=sum/student.length;
    console.log("avg makrs of the class :",avg);
// practice question 2
    /*for a given array with price of 5 items ->[250,645,300,900,50]
   all item have an offer of 10% off on them.change the array to store final price after applying offer.*/
   let items=[250,645,300,900,50];
  for(let i=0;i<items.length;i++){
    let offer=items[i]/10;
    items[i]-=offer;
  }
  console.log(items);

  //array method 
  //1 The push() method adds a new element to an array (at the end):
  let fooditem=["potato","noodles"];
  console.log("before push",fooditem);
  fooditem.push("chips");
  console.log("after push",fooditem);

// 2 The pop() method removes the last element from an array:
const fruits = ["Banana", "Orange", "Apple", "Mango"];
console.log("before pop",fruits);
fruits.pop();
console.log("after pop",fruits);

// 3 The JavaScript method toString() converts an array to a string of (comma separated) array values.
let sweet=["kheer","basundi"];
sweet.toString();
console.log(sweet);

// 4 The concat() method creates a new array by merging (concatenating) existing arrays:
const myGirls = ["Cecilie", "Lone"];
const myBoys = ["Emil", "Tobias", "Linus"];

const myChildren = myGirls.concat(myBoys);

//5 The unshift() method adds a new element to an array (at the beginning), and "unshifts" older elements:
const Fruits = ["Banana", "Orange", "Apple", "Mango"];
Fruits.unshift("Lemon");
console.log(Fruits);

//6 The slice() method slices out a piece of an array into a new array:
const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9]
// Case 1: Extract the first 3 elements of the array
const case1 = arr.slice(0, 3);
console.log("First 3 Array Elements: ", case1);

//7 JavaScript Array.splice() Method The splice() method is used to Insert and Remove elements in between the Array.
// Declare and initialize array
let numArr = [20, 30, 40, 50];
// Removing an adding element at a 
// particular location in an array
// Delete 3 elements starting from index 1
numArr.splice(1, 3);

num=[1,2,3,4]
let c= num.join(" and ")

// practice question putting value in array
let newarr = [1,2,3,4,5]
let a = prompt("enter a number")
a = Number.parseInt(a)
newarr.push(a)
console.log(a)
console.log(newarr)

// practice question putting value in array  