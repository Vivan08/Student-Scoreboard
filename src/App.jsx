// src/App.jsx
import React, { useState } from 'react';
import Header from './components/Header';
import StudentTable from './components/StudentTable';
import AddStudentForm from './components/AddStudentForm';
import SummaryTable from './components/SumarryTable'; // New Component
import './App.css';

const App = () => {
  const [students, setStudents] = useState([
    { id: 1, name: 'Alice', score: 85 },
    { id: 2, name: 'Bob', score: 30 },
    { id: 3, name: 'Charlie', score: 70 },
  ]);

  const addStudent = (student) => {
    setStudents([...students, { ...student, id: students.length + 1 }]);
  };

  const updateScore = (id, newScore) => {
    setStudents(students.map((student) =>
      student.id === id ? { ...student, score: parseInt(newScore) || 0 } : student
    ));
  };

  return (
    <div className="app-container">
      <Header />
      <AddStudentForm addStudent={addStudent} />
      <SummaryTable students={students} />
      <StudentTable students={students} updateScore={updateScore} />
    </div>
  );
};

export default App;