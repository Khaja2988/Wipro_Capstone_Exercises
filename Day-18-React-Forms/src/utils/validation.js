export function validateStudentForm({ studentName, rollNumber, email, department, gender }) {
  const errors = {};

  if (!studentName || !studentName.trim()) {
    errors.studentName = 'Student name is required.';
  } else if (studentName.trim().length < 2) {
    errors.studentName = 'Student name must be at least 2 characters.';
  }

  if (!rollNumber || !rollNumber.trim()) {
    errors.rollNumber = 'Roll number is required.';
  } else if (!/^[A-Z0-9]{4,12}$/i.test(rollNumber.trim())) {
    errors.rollNumber = 'Roll number must be 4–12 letters or digits (e.g., CS202601).';
  }

  if (!email || !email.trim()) {
    errors.email = 'Email is required.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!department) {
    errors.department = 'Department is required.';
  }

  if (!gender) {
    errors.gender = 'Gender is required.';
  }

  return errors;
}
