function StudentsDelete({ students, deleteStudent }) {
  return (
    <div className="student-section">
      <h2>Delete Student</h2>

      {students.length === 0 ? (
        <p>No students available.</p>
      ) : (
        students.map((student) => (
          <div className="student-card" key={student.id}>
            <h3>{student.name}</h3>

            <p>
              <strong>ID:</strong> {student.id}
            </p>

            <p>
              <strong>Course:</strong> {student.course}
            </p>

            <button
              className="delete-btn"
              onClick={() => deleteStudent(student.id)}
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default StudentsDelete;