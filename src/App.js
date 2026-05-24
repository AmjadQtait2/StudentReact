import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    active: '',
    grade1: '',
    grade2: '',
    grade3: ''
  });

  
  const school = "Asal Academy";
  const year = 2026;
  const MAX = 50;

  // this is the pull request
  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Process input
    const cleanName = formData.name.trim();
    const numAge = Number(formData.age);
    const isActive = formData.active.toLowerCase() === "yes";
    const grades = [
      Number(formData.grade1),
      Number(formData.grade2),
      Number(formData.grade3)
    ];

    // Calculate average
    const avg = (grades[0] + grades[1] + grades[2]) / 3;
    let status;
    if (avg >= 85) {
      status = "Excellent";
    } else if (avg >= 60) {
      status = "Good";
    } else {
      status = "Needs Improvement";
    }

    // Default values
    const safeName = cleanName || "Unknown";
    const safeAge = numAge ?? 18;

    // Create student object
    const newStudent = {
      id: students.length + 1,
      name: safeName,
      age: safeAge,
      grades: grades,
      isActive: isActive,
      status: status,
      average: avg.toFixed(2)
    };

    // Add to array
    setStudents([...students, newStudent]);

    // Clear form
    setFormData({
      name: '',
      age: '',
      active: '',
      grade1: '',
      grade2: '',
      grade3: ''
    });
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  //Random grades function
  const randomizeGrades = (studentId) => {
    setStudents(students.map(s => {
      if (s.id === studentId) {
        const newGrades = [];
        for (let i = 0; i < 5; i++) {
          newGrades.push(Math.floor(Math.random() * 100));
        }
        const newAvg = newGrades.reduce((a, b) => a + b, 0) / newGrades.length;
        return { ...s, grades: newGrades, average: newAvg.toFixed(2) };
      }
      return s;
    }));
  };

  // Remove student (pop equivalent)
  const removeLastStudent = () => {
    setStudents(students.slice(0, -1));
  };

  // Type checking (console.log examples)
  useEffect(() => {
    console.log("School:", school);
    console.log("Year:", year);
    console.log("typeof 'Omar':", typeof "Omar");
    console.log("typeof 20:", typeof 20);
    console.log("typeof true:", typeof true);
  }, []);

  return (
    <div className="App">
      <header>
        <h1>{school}</h1>
        <p>Year: {year}</p>
      </header>

      <div className="container">
        {/* Input Form */}
        <div className="form-section">
          <h2>Add Student</h2>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleInputChange}
              required
            />
            <input
              type="number"
              name="age"
              placeholder="Age"
              value={formData.age}
              onChange={handleInputChange}
              required
            />
            <input
              type="text"
              name="active"
              placeholder="Active? (yes/no)"
              value={formData.active}
              onChange={handleInputChange}
              required
            />
            <input
              type="number"
              name="grade1"
              placeholder="Grade 1"
              value={formData.grade1}
              onChange={handleInputChange}
              required
            />
            <input
              type="number"
              name="grade2"
              placeholder="Grade 2"
              value={formData.grade2}
              onChange={handleInputChange}
              required
            />
            <input
              type="number"
              name="grade3"
              placeholder="Grade 3"
              value={formData.grade3}
              onChange={handleInputChange}
              required
            />
            <button type="submit">Add Student</button>
          </form>
        </div>

        {/* Display Students */}
        <div className="students-section">
          <h2>Students List ({students.length})</h2>
          
          {students.length > 0 && (
            <button onClick={removeLastStudent} className="remove-btn">
              Remove Last Student
            </button>
          )}

          <div className="cards-container">
            {students.map((student, index) => (
              <div key={student.id} className="student-card">
                <h3>{student.name}</h3>
                <p><strong>Age:</strong> {student.age}</p>
                <p><strong>Status:</strong> 
                  <span className={student.isActive ? 'active' : 'inactive'}>
                    {student.isActive ? ' Active' : ' Inactive'}
                  </span>
                </p>
                <p><strong>Grades:</strong> {student.grades.join(', ')}</p>
                <p><strong>Average:</strong> {student.average}</p>
                <p><strong>Status:</strong> 
                  <span className={`status-${student.status.toLowerCase()}`}>
                    {student.status}
                  </span>
                </p>
                <button onClick={() => randomizeGrades(student.id)}>
                  Randomize Grades
                </button>
              </div>
            ))}
          </div>

          {/* String & Number Operations */}
          {students.length > 0 && (
            <div className="summary">
              <h3>Summary</h3>
              <p>Students: {students.map(s => s.name).join(', ')}</p>
              <p>Active Students: {students.filter(s => s.isActive).map(s => s.name).join(', ')}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;