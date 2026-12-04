class Person {}
class Student extends Person {
  constructor(roll) {
    super();
    this.roll = roll;
  }
}
console.log(new Student(7).roll);
