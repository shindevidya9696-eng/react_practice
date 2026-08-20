import { useState } from "react";

import studentsData from "./Day3/api/js_student.js";

import StudentsGet from "./Day3/StudentsGet.jsx";
import StudentsDelete from "./Day3/StudentsDelete.jsx";
import Studentsupdate from "./Day3/Studentsupdate.jsx";

import "./App.css";

function App() {
  const [students, setStudents] = useState(studentsData);

  // DELETE
  const deleteStudent = (id) => {
    const updatedStudents = students.filter(
      (student) => student.id !== id
    );

    setStudents(updatedStudents);
  };

  // UPDATE
  const updateStudent = (id, name, course) => {
    const updatedStudents = students.map((student) =>
      student.id === id
        ? {
            ...student,
            name: name,
            course: course,
          }
        : student
    );

    setStudents(updatedStudents);
  };

  return (
    <div className="app">
      <h1>Student Management System</h1>

      <StudentsGet students={students} />

      <StudentsDelete
        students={students}
        deleteStudent={deleteStudent}
      />

      <Studentsupdate
        students={students}
        updateStudent={updateStudent}
      />
    </div>
  );
}

export default App;