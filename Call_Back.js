/*callback is a function passed to another function to execute after an asynchronous operation completes. 
Callback hell refers to the problematic situation where multiple nested 
callbacks create a “pyramid of doom,” making the code difficult to read, 
debug, and maintain.*/

function getData(dataId){
    setTimeout(() =>{ //function where data came after 2s
        console.log("data",dataId);
        
    },2000);
       
}
getData(1,getData(2));

// Main function
const mainFunction = (callback) => {
    setTimeout(() => {
        callback([2, 3, 4]);
    }, 2000)
}

// Add function
const add = (array) => {
    let sum = 0;
    for (let i of array) {
        sum += i;
    }
    console.log(sum);
}

// Calling main function
mainFunction(add);


/*A JavaScript Promise object can be:

Pending
Fulfilled
Rejected
The Promise object supports two properties: state and result.

While a Promise object is "pending" (working), the result is undefined.

When a Promise object is "fulfilled", the result is a value.

When a Promise object is "rejected", the result is an error object.*/

let myPromise = new Promise(function(myResolve, myReject) {
    // "Producing Code" (May take some time)
    
      myResolve(); // when successful
      myReject();  // when error
    });
    
    // "Consuming Code" (Must wait for a fulfilled Promise)
    myPromise.then(
      function(value) { /* code if successful */ },
      function(error) { /* code if some error */ }
    );
/*"async and await make promises easier to write"

async makes a function return a Promise

await makes a function wait for a Promise*/

    async function myFunction() {
        return "Hello";
      }
      myFunction().then(
        function(value) {myDisplayer(value);},
        function(error) {myDisplayer(error);}
      );


