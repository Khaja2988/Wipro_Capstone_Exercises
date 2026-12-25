// Exercise 5: Interfaces in TypeScript

console.log('\n=== Exercise 5: Interfaces ===');

interface Evaluatable {
  marks: number;
  getGrade(): string;
  isPassed(): boolean;
}

interface IStudent extends Evaluatable {
  studentId: number;
  studentName: string;
  department: string;
  email: string;
}

class EvaluatedStudent implements IStudent {
  constructor(
    public studentId: number,
    public studentName: string,
    public department: string,
    public email: string,
    public marks: number
  ) {}

  getGrade(): string {
    if (this.marks >= 90) return 'A+';
    if (this.marks >= 80) return 'A';
    if (this.marks >= 70) return 'B';
    if (this.marks >= 40) return 'C';
    return 'F';
  }

  isPassed(): boolean {
    return this.marks >= 40;
  }
}

function printReport(student: IStudent): void {
  console.log(
    `Report -> ${student.studentName} (#${student.studentId}, ${student.department}): ${student.marks} | Grade: ${student.getGrade()} | Passed: ${student.isPassed()}`
  );
}

const s1: IStudent = new EvaluatedStudent(101, 'Meera', 'IT', 'meera@example.com', 82);
const s2: IStudent = new EvaluatedStudent(102, 'Vikram', 'MECH', 'vikram@example.com', 36);

printReport(s1);
printReport(s2);
