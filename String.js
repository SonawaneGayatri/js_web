// String in js 
// create  a string 
let str="apna sapna";
console.log("str =",str);
console.log("length",str.length);

//template literals 
const n = "Alice";
const res = `Hello, ${n}!`;
console.log(res);

//String method
// 1 toUpperCase() - converts all the characters present in the String to upper case and returns a new String with all characters in upper case.
let str1 = 'geeksforgeeks';
let string1 = str1.toUpperCase();
console.log(string1);

// 2 The JavaScript toLowerCase() - method converts all characters in a string to lowercase, returning a new string without modifying the original.
let str2 = 'GEEKSFORGEEKS';
// Convert to lowercase
let string2 = str2.toLowerCase();
console.log(string2); 

// 3 The trim() - method is used to remove the whitespace from both sides of a string. It does not change the original string. It is used for trimming unnecessary spaces from strings or user input data.
// String with trailing what spaces
let s = "       GeeksforGeeks     ";
let s1 = s.trim();// trim() method to remove while spaces
console.log(s1);

// 4  The slice()  - method is used to extract a portion of a string and create a new string without modifying the original string.
let A = 'Geeks for Geeks';
b = A.slice(0, 5);
c = A.slice(6, 9);
d = A.slice(10);

console.log(b);
console.log(c);
console.log(d);

// 5 The concat() method in JavaScript join or concatenate two or more strings together. It does not change the existing strings and returns a new string. This method efficiently combines multiple strings into one, ensuring the original strings remain unchanged.
// JavaScript String concat() method
// to merge strings together

// First string
let str3 = "Welcome";
let concatStr = str3.concat(" Geeks");// Joining the strings together
console.log(concatStr);

// 6 The JavaScript String charAt() method retrieves the character at a specified index in a string. The index is passed as an argument to the method, and it returns the character at that position.
function func() {
    // Original string
    let str = 'JavaScript is object oriented language';

    // Finding the character at given index
    let value = str.charAt(0);
    let value1 = str.charAt(4);
    console.log(value);
    console.log(value1);
}
func();

// 7 avaScript replace() method is used for manipulating strings. It allows you to search for a specific part of a string, called a substring, and then replace it with another substring.
let string = 'GeeksForGeeks';
let newstring = string.replace('GeeksForGeeks', 'GfG');
console.log(newstring);