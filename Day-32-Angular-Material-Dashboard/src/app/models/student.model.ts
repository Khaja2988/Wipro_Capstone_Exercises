export interface Student {
  studentId: number;
  studentName: string;
  department: string;
  email: string;
  marks: number;
}

export type StudentPayload = Omit<Student, 'studentId'>;
