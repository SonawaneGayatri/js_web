/*An object in JavaScript is a data structure used to store related data collections. 
It stores data as key-value pairs, where each key is a unique identifier for the associated value. 
Objects are dynamic, which means the properties can be added, modified, or deleted at runtime.*/

/*Classes in JavaScript are a blueprint for creating objects, introduced in ES6. 
They encapsulate data and behavior by defining properties and methods, enabling object-oriented programming. 
Classes simplify the creation of objects and inheritance, making code more organized and reusable.*/
 
class Car{ //class created
    start(){
        console.log("start");

    }
    stop(){
        console.log("stop");
    }
}

let fortuner = new Car(); //object craetion
