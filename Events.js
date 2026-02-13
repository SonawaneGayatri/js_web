// JavaScript Events
//  are actions or occurrences that happen in the browser. They can be triggered by various user interactions or by the browser itself.

// practice 
// create a toggle button that changes the screen to dark mode when clicked & light mode when cliked again.

modebtn = document.querySelector("#mode");
body=document.querySelector("body");
let currMode = "light";


modebtn.addEventListener("click",() =>{
    if(currMode === "light"){
        currMode = "dark";
    body.classList.add("dark");
    body.classList.remove("light");

            } else{
                currMode = "light";
                body.classList.add("light");
                body.classList.remove("dark");

            }
    console.log(currMode);
});