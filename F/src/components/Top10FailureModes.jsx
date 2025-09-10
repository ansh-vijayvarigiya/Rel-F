import React from 'react';

const tableStyles = {
  container: {
    background: 'white',
    padding: '1.5rem',
    borderRadius: '8px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    border: '1px solid #dee2e6', // Add overall table border
  },
  th: {
    backgroundColor: '#e9ecef',
    padding: '0.75rem',
    textAlign: 'left',
    borderBottom: '2px solid #dee2e6',
    borderRight: '1px solid #dee2e6', // Add right border to header cells
    fontWeight: '600',
    fontSize: '1.2rem',   // Added to match the data cells
  },
  td: {
    padding: '0.75rem',
    borderBottom: '1px solid #e9ecef',
    borderRight: '1px solid #dee2e6',
    fontSize: '1.15rem' // Add right border to data cells
  },
};

export default function Top10FailureModes({ data }) {
  return (
    <div style={{ marginBottom: '2rem' }}>
      <h2 className="section-heading">Top 10 Failure Modes</h2>
      <div style={tableStyles.container}>
        <table style={tableStyles.table}>
          <thead>
            <tr>
              <th style={tableStyles.th}>Sr.No</th>
              <th style={tableStyles.th}>Failure Mode</th>
              <th style={tableStyles.th}>Time to Failure (Min)</th>
              <th style={tableStyles.th}>Time to Failure (Max)</th>
              <th style={tableStyles.th}>No. of Failures</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, index) => (
              <tr key={index}>
                <td style={tableStyles.td}>{index + 1}</td>
                <td style={tableStyles.td}>{row.failureMode}</td>
                <td style={tableStyles.td}>{row.minTTF}</td>
                <td style={tableStyles.td}>{row.maxTTF}</td>
                <td style={tableStyles.td}>{row.failures}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}