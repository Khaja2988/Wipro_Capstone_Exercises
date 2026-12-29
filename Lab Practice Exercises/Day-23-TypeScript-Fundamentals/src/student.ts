export class Student {
  studentId: number;
  studentName: string;
  department: string;
  email: string;
  marks: number;

  constructor(
    studentId: number,
    studentName: string,
    department: string,
    email: string,
    marks: number
  ) {
    this.studentId = studentId;
    this.studentName = studentName;
    this.department = department;
    this.email = email;
    this.marks = marks;
  }

  getResult(): string {
    return this.marks >= 40 ? 'PASS' : 'FAIL';
  }

  getGrade(): string {
    if (this.marks >= 90) return 'A+';
    if (this.marks >= 80) return 'A';
    if (this.marks >= 70) return 'B';
    if (this.marks >= 40) return 'C';
    return 'F';
  }

  displayDetails(): void {
    console.log(
      `[#${this.studentId}] ${this.studentName} | ${this.department} | ${this.email} | Marks: ${this.marks} (${this.getGrade()} - ${this.getResult()})`
    );
  }
}
