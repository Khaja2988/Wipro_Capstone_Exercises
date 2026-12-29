# Exercise 1: Sample REST API Test Cases (Student Management)

Generated for the Student Management REST API (`/students`, base URL `http://localhost:8090` / `8093`).

| ID | Category | Method & Endpoint | Request Payload / Params | Expected Status | Expected Result |
|---|---|---|---|---|---|
| TC-01 | Positive | `POST /students` | `{"studentName":"Asha","department":"CSE","email":"asha@example.com","marks":85}` | `201 Created` | Returns saved student with generated `studentId` |
| TC-02 | Positive | `GET /students` | — | `200 OK` | Returns JSON array of all students |
| TC-03 | Positive | `GET /students/1` | Path `id=1` | `200 OK` | Returns Asha's JSON record |
| TC-04 | Positive | `PUT /students/1` | `{"studentName":"Asha","department":"CSE","email":"asha@example.com","marks":92}` | `200 OK` | Updates marks to `92.0` |
| TC-05 | Positive | `DELETE /students/1` | Path `id=1` | `204 No Content` | Empty body; record removed |
| TC-06 | Negative | `GET /students/999` | Missing ID `999` | `404 Not Found` | `StudentNotFoundException` JSON message |
| TC-07 | Negative | `PUT /students/999` | Valid body, missing ID | `404 Not Found` | Cannot update non-existent student |
| TC-08 | Negative | `DELETE /students/999` | Missing ID `999` | `404 Not Found` | Cannot delete non-existent student |
| TC-09 | Negative | `POST /students` | Duplicate email `asha@example.com` | `409 Conflict` | `DuplicateStudentException` |
| TC-10 | Validation | `POST /students` | Blank `studentName`, invalid email | `400 Bad Request` | `fieldErrors` map returned by `@ControllerAdvice` |
| TC-11 | Boundary | `POST /students` | `marks: 0` | `201 Created` | Lower valid boundary accepted |
| TC-12 | Boundary | `POST /students` | `marks: 100` | `201 Created` | Upper valid boundary accepted |
| TC-13 | Boundary | `PATCH /students/1/marks?marks=-1` | Negative marks | `400 Bad Request` | `InvalidMarksException` |
| TC-14 | Boundary | `PATCH /students/1/marks?marks=120` | Marks > 100 | `400 Bad Request` | `InvalidMarksException` |
| TC-15 | Content-Type | `PUT /students/1` | Body sent as `text/plain` | `415 Unsupported Media Type` | Must send `Content-Type: application/json` |
| TC-16 | Pagination | `GET /students/page?page=0&size=2&sortBy=marks&direction=desc` | Query params | `200 OK` | First page with 2 highest-scoring students |
