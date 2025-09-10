import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function ChartCard({ title, data }) {
  const cardStyle = {
    background: 'white', padding: '1.5rem', borderRadius: '8px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.08)', flex: '1', minWidth: '300px',
  };
  const titleStyle = { marginBottom: '1rem', color: '#333', fontWeight: '600' };

  return (
    <div style={cardStyle}>
      <h3 style={titleStyle}>{title}</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          {/* Apply the new colors here */}
          <Bar dataKey="value" fill="#934621" />
          <Bar dataKey="pv" fill="#187e6c" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}