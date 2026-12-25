// Exercise 2: Variables, Data Types, Arrays, Functions, Loops, and Conditions

console.log('=== Exercise 2: TypeScript Basics ===');

// Variables & primitive data types
const studentName: string = 'Asha';
const age: number = 21;
const isActive: boolean = true;
const department: string = 'CSE';
console.log(`Student: ${studentName}, Age: ${age}, Dept: ${department}, Active: ${isActive}`);

// Arrays
const marks: number[] = [88, 74, 95, 82, 68];
const subjects: string[] = ['Java', 'Spring Boot', 'React', 'MySQL', 'TypeScript'];

// Function with typed parameters & return type
function calculateAverage(scores: number[]): number {
  let total = 0;
  for (const score of scores) {
    total += score;
  }
  return total / scores.length;
}

// Function with conditions
function getGrade(score: number): string {
  if (score >= 90) return 'A+';
  if (score >= 80) return 'A';
  if (score >= 70) return 'B';
  if (score >= 40) return 'C';
  return 'F';
}

// Loop through arrays together
console.log('\nSubject-wise Marks:');
for (let i = 0; i < subjects.length; i++) {
  const status = marks[i] >= 40 ? 'PASS' : 'FAIL';
  console.log(`- ${subjects[i]}: ${marks[i]} (${getGrade(marks[i])}, ${status})`);
}

const avg = calculateAverage(marks);
console.log(`\nAverage Marks: ${avg.toFixed(2)} | Overall Grade: ${getGrade(avg)}`);
