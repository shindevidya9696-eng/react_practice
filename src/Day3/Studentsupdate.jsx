import { useState } from "react";

function Studentsupdate({ students, updateStudent }) {
  const [selectedId, setSelectedId] = useState("");
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");

  const handleSelect = (event) => {
    const id = Number(event.target.value);

    setSelectedId(id);

    const student = students.find(
      (student) => student.id === id
    );

    if (student) {
      setName(student.name);
      setCourse(student.course);
    } else {
      setName("");
      setCourse("");
    }
  };

  const handleUpdate = (event) => {
    event.preventDefault();

    if (!selectedId) {
      alert("Please select a student");
      return;
    }

    if (name.trim() === "" || course.trim() === "") {
      alert("Please enter name and course");
      return;
    }

    updateStudent(selectedId, name, course);

    alert("Student updated successfully!");

    setSelectedId("");
    setName("");
    setCourse("");
  };

  return (
    <div className="student-section">
      <h2>Update Student</h2>

      <form onSubmit={handleUpdate}>
        <label>Select Student:</label>

        <select value={selectedId} onChange={handleSelect}>
          <option value="">Select Student</option>

          {students.map((student) => (
            <option key={student.id} value={student.id}>
              {student.name}
            </option>
          ))}
        </select>

        <br />
        <br />

        <label>Student Name:</label>

        <input
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Enter student name"
        />

        <br />
        <br />

        <label>Course:</label>

        <input
          type="text"
          value={course}
          onChange={(event) => setCourse(event.target.value)}
          placeholder="Enter course"
        />

        <br />
        <br />

        <button type="submit" className="update-btn">
          Update Student
        </button>
      </form>
    </div>
  );
}

export default Studentsupdate;