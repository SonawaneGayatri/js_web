/*JavaScript inheritance is the method through which the objects inherit the properties and the methods from the other objects.
 It enables code reuse and structuring of relationships between objects, creating a hierarchy where a child object can access features of its parent object*/
 class parent{
helllo(){
    console.log("hello");
}
 }

 class child extends parent{}
    let obj = new child() ;
 
 class Person{
    eat(){
        console.log("eat");
    }
    sleep(){
        console.log("sleep")
    }
 }
class Engg extends Person {
    work(){
        console.log("solve problem");
    }
}

class Dr extends Person { //inherit property of parent
    work(){
        console.log("traet patient");
    }
}
let gayatriobj = new Engg();

//practice question
/* you are creating a website for your college. create a class user with 2 properties,name & email. 
it also has method called viewdata() that allow user to view website data.*/

let DATA = "secret information";
class User{
    constructor(name,email){
        this.name = name;
        this.email = email; 
    }
    viewData(){
        console.log("Mydata",DATA);

    }
}


let student1 = new User("gayatri","abc@gmail.com");
let student2 = new User("Sonawane","Sona@gmail.com");

let teacher = new User("Dean","Dean@college.com");


class Admin extends User{
    constructor(name,email){
        super(name,email);
    }
    editdata(){
        DATA = "some new value";
    }
}
let admin = new Admin("admin","admin@com");