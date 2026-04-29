// src/components/SummaryTable.jsx
import React from 'react';

const SummaryTable = ({ students }) => {
  const totalStudents = students.length;
  const failedStudents = students.filter(student => student.score < 40).length;
  const averageScore = totalStudents > 0 
    ? (students.reduce((sum, student) => sum + student.score, 0) / totalStudents).toFixed(2) 
    : 0;

  return (
    <div>
      <h2 className="section-title">Class Summary</h2>
      <table className="modern-table">
        <thead>
          <tr>
            <th>Total Students</th>
            <th>Failed Students</th>
            <th>Average Score</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>{totalStudents}</td>
            <td className={failedStudents > 0 ? 'status-fail' : ''} style={{ background: 'transparent' }}>
              {failedStudents}
            </td>
            <td>{averageScore}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default SummaryTable;