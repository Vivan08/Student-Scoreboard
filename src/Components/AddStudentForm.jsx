import React, { useState } from 'react';

const AddStudentForm = ({ addStudent }) => {
  const [name, setName] = useState('');
  const [score, setScore] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    addStudent({ name, score: parseInt(score) || 0 });
    setName('');
    setScore('');
  };

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <input
        className="input-field" 
        type="text"
        placeholder="Student Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <input
        className="input-field" 
        type="number"
        placeholder="Score"
        value={score}
        onChange={(e) => setScore(e.target.value)}
        required
      />
      <button className="btn" type="submit">Add Student</button>
    </form>
  );
};

export default AddStudentForm;