let h2 = document.querySelector("h2"); // The querySelector() method returns the first element that matches a CSS selector.
console.dir(h2.innerText);
h2.innerText = h2.innerText + "from studnet";
let divs = document.querySelectorAll(".box"); //return all matches (not only the first), use the querySelectorAll() instead.
console.log(divs);
divs[0]=innerText = "unique name 0 "; 
divs[1]=innerText = "unique name 1";
divs[2]=innerText = "unique name 2";

let newButton = document.createElement("button"); //createElement() method creates an element node.
newButton.innerText = "click me ";
console.log(newButton);

let div = document.querySelector("div");
div.append(newButton);  //The appendChild() method appends a node (element) as the last child of an element.

