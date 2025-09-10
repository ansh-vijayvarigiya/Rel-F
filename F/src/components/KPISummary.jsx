import React from 'react';
import KPITile from './KPITile';

export default function KPISummary({ data }) {
  const containerStyle = {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    gap: '1rem',
    marginBottom: '2rem',
  };
  const formatNumber = (num) => num.toLocaleString('en-IN');

  return (
    <div>
      <h2 className="section-heading">KPI Summary</h2>
      <div className="kpi-container" style={containerStyle}>
        <KPITile title="Total Manufactured" value={formatNumber(data.totalManufactured)} />
        <KPITile title="Engines Commissioned" value={formatNumber(data.enginesCommissioned)} />
        <KPITile title="Engines Survived" value={formatNumber(data.enginesSurvived)} />
        <KPITile title="Engines Failed" value={formatNumber(data.enginesFailed)} />
        <KPITile title="Engines Failed within 500hrs" value={formatNumber(data.failedWithin500Hrs)} />
        <KPITile title="Incurred Cost" value={`₹${formatNumber(data.incurredCost)}`} />
      </div>
    </div>
  );
}