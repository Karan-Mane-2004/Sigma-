class Person{
    constructor(name,age){
        console.log("Person class constructor");
        this.name= name;
        this.age= age;
    }
    talk(){
        console.log(`Hi, I am ${this.name}`)
    }
}

class Student extends Person{
    constructor(name,age,marks){
        console.log("Student class constructot");
        super(name,age);// Parent class constructor being called
        this.marks = marks;
    }
}

class Teacher extends Person{
    constructor(name,age,subject){
        console.log("Teacher class constructor");
         super(name,age) // Parent class constructor being called
        this.subject = subject;
    }
}