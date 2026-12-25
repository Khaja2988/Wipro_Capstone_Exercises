export interface RegisteredStudent {
  id: number;
  formType: 'Template-Driven' | 'Reactive';
  studentName: string;
  department: string;
  email: string;
  marks: number;
  submittedAt: string;
}
