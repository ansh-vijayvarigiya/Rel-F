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
    fontSize: '1.15rem', // Add right border to data cells
  },
};

export default function SummaryTable({ data }) {
  return (
    <div style={{ marginBottom: '2rem' }}>
      <h2 className="section-heading">Summary Table (Model Level2 Specific)</h2>
      <div style={tableStyles.container}>
        <table style={tableStyles.table}>
          <thead>
            <tr>
              <th style={tableStyles.th}>DV Series</th>
              <th style={tableStyles.th}>No. of Failures</th>
              <th style={tableStyles.th}>Distribution</th>
              <th style={tableStyles.th}>Shape</th>
              <th style={tableStyles.th}>Scale</th>
              <th style={tableStyles.th}>B10 Life (hrs)</th>
              <th style={tableStyles.th}>%R(500)</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, index) => (
              <tr key={index}>
                <td style={tableStyles.td}>{row.dvSeries}</td>
                <td style={tableStyles.td}>{row.failures}</td>
                <td style={tableStyles.td}>{row.distribution}</td>
                <td style={tableStyles.td}>{row.shape}</td>
                <td style={tableStyles.td}>{row.scale}</td>
                <td style={tableStyles.td}>{row.b10Life}</td>
                <td style={tableStyles.td}>{row.r500}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}