//operator 
//arithmetic operator
let a = 5;
let b = 2;
console.log("a = ", a, " b =",b);
console.log("a + b =", a + b);//addition
console.log("a - b =", a - b);//subtraction
console.log("a * b =", a * b);//multiplication
console.log("a / b =", a / b);//division
console.log("a % b =", a % b);//modulus
console.log("a ** b =", a ** b);//exponential

//operator 
//unary operator
let x =10;
x++;
let y =15;
y--;
console.log("x++ =",x);//increment
console.log("b-- =",y);//decrement

// Assignment Operator
let c = 10; // Simple Assignment Operator assigns a value to a variable.
console.log("c=",c)
let d = 10;
console.log("d +=", d);//The Addition Assignment Operator adds a value to a variable.
let e = 10;
e -= 5; //Subtraction Assignment Operator subtracts a value from a variable.
console.log("e -= ",e)

//comparison Operator
let f = 20;
let g = 13;
console.log("f == g", f == g);//The Equality operator is used to compare the equality of two operands.
console.log("f != g", f != g);//The Inequality Operator is used to compare the inequality of two operands.
let comp1 = 6;
let comp2 = "6";
console.log("comp1 === comp2 is ",comp1 === comp2) //give false output Strict Equality (===): Checks if two operands have the same value and the same data type, without performing type coercion. This is generally preferred to avoid unexpected behavior.
 
//logical operator
let h = 30;
let i = 40;
let j =50;
console.log("h < i && i < j",h < i && i < j);
console.log("h < i || i > j",h < i || i > j);
console.log("!(h < i ) = ",!(h < i ));
