
class Student {
    constructor(name, age, course) {
        this.name = name;
        this.age = age;
        this.course = course;
    }
    display() {
        console.log("Student Name: " + this.name);
        console.log("Age: " + this.age);
        console.log("Course: " + this.course);
    }
}

let s1 = new Student("Satyendra", 21, "BCA");
let s2 = new Student("Rahul", 22, "MCA");


s1.display();

console.log("----------------");

s2.display();