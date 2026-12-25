// Exercise 4: Inheritance in TypeScript

console.log('\n=== Exercise 4: Inheritance ===');

class Person {
  constructor(
    public name: string,
    public email: string
  ) {}

  introduce(): string {
    return `Hi, I am ${this.name} (${this.email}).`;
  }
}

class UndergraduateStudent extends Person {
  constructor(
    name: string,
    email: string,
    public studentId: number,
    public department: string,
    public marks: number
  ) {
    super(name, email);
  }

  override introduce(): string {
    return `${super.introduce()} I am a ${this.department} student (ID #${this.studentId}) with ${this.marks} marks.`;
  }
}

class TeachingAssistant extends UndergraduateStudent {
  constructor(
    name: string,
    email: string,
    studentId: number,
    department: string,
    marks: number,
    public assignedCourse: string
  ) {
    super(name, email, studentId, department, marks);
  }

  override introduce(): string {
    return `${super.introduce()} I also assist with '${this.assignedCourse}'.`;
  }
}

const ug = new UndergraduateStudent('Rahul', 'rahul@example.com', 2, 'ECE', 74);
const ta = new TeachingAssistant('Kiran', 'kiran@example.com', 3, 'CSE', 95, 'Spring Boot & Microservices');

console.log(ug.introduce());
console.log(ta.introduce());
