import React from 'react';
import StudentRow from './StudentRow';

const StudentTable = ({ students, updateScore }) => {
  return (
    <div>
      <h2 className="section-title">Student Records</h2>
      <table className="modern-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Score</th>
            <th>Status</th>
            <th className="action-column">Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student, index) => (
            <StudentRow key={index} student={student} updateScore={updateScore} />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StudentTable;