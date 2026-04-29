// src/components/StudentRow.jsx
import React, { useState } from 'react';

const StudentRow = ({ student, updateScore }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [newScore, setNewScore] = useState(student.score);

  const handleEditClick = () => setIsEditing(true);
  const handleChange = (e) => setNewScore(e.target.value);
  
  const handleSaveClick = () => {
    updateScore(student.id, newScore);
    setIsEditing(false);
  };

  const isPassing = parseInt(newScore) >= 40;

  return (
    <tr>
      <td>{student.name}</td>
      <td>
        {isEditing ? (
          <input 
            type="number" 
            className="input-field" 
            style={{ width: '80px', padding: '6px' }}
            value={newScore} 
            onChange={handleChange} 
          />
        ) : (
          student.score
        )}
      </td>
      <td>
        <span className={`status-badge ${isPassing ? 'status-pass' : 'status-fail'}`}>
          {isPassing ? 'Pass' : 'Fail'}
        </span>
      </td>
      <td className="action-column">
        {isEditing ? (
          <button className="btn btn-save" onClick={handleSaveClick}>Save</button>
        ) : (
          <button className="btn btn-edit" onClick={handleEditClick}>Edit</button>
        )}
      </td>
    </tr>
  );
};

export default StudentRow;