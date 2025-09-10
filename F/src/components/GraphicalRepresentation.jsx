import React from 'react';
import ChartCard from './ChartCard';

export default function GraphicalRepresentation({ data }) {
  const rowStyle = {
    display: 'flex', flexDirection: 'row',
    gap: '1.5rem', marginBottom: '1.5rem',
  };

  if (!data) {
    return (
      <div>
        <h2 className="section-heading">Graphical Representation</h2>
        <div className="no-data-message"><p>No data available for charts for the selected filters.</p></div>
      </div>
    );
  }

  return (
    <div>
      <h2 className="section-heading">Graphical Representation</h2>
      <div className="chart-row" style={rowStyle}>
        <ChartCard title="Plot 1 (Bar)" data={data.plot1Data} type="bar"/>
        <ChartCard title="Plot 2 (Line)" data={data.plot2Data} type="line"/>
      </div>
      <div className="chart-row" style={rowStyle}>
        <ChartCard title="Plot 3 (Area)" data={data.plot3Data} type="area"/>
        <ChartCard title="Plot 4 (Bar)" data={data.plot4Data} />
      </div>
      <div className="chart-row" style={rowStyle}>
        <ChartCard title="Plot 5 (Line)" data={data.plot5Data} type="line"/>
      </div>
      <div className="chart-row" style={rowStyle}>
        <ChartCard title="Plot 6 (Bar)" data={data.plot6Data} type="bar"/>
      </div>
      <div className="chart-row" style={rowStyle}>
        <ChartCard title="RPH CHART" data={data.rphChartData} type="bar"/>
      </div>
    </div>
  );
}