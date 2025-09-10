import React from 'react';

export default function KPITile({ title, value }) {
  const tileStyle = {
    flex: '1', minWidth: '1.5rem', backgroundColor: '#ffffff', padding: '1.5rem',
    borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
    textAlign: 'center', margin: '0.5rem', borderTop: '4px solid #58595b',
  };
  const valueStyle = { fontSize: '2rem', fontWeight: 'bold', color: '#333', margin: '0.5rem 0' };
   const titleStyle = {
    fontSize: '1.2rem',      
    color: '#343a40',     
    fontWeight: '600',   
  };

  return (
    <div style={tileStyle}>
      <div style={valueStyle}>{value}</div>
      <div style={titleStyle}>{title}</div>
    </div>
  );
}