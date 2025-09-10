import React from 'react';
import KPITile from './KPITile';

export default function ReliabilityMetrics({ data }) {
  const containerStyle = {
    display: 'flex', flexDirection: 'row', flexWrap: 'wrap',
    justifyContent: 'space-around', gap: '1rem', marginBottom: '2rem',
  };
  const formatNumber = (num) => (typeof num === 'number' ? num.toLocaleString('en-IN') : num);

  if (!data || !data.distributionType) {
    return (
      <div>
        <h2 className="section-heading">Reliability Metrics</h2>
        {/* <div className="no-data-message"><p>Reliability metrics are not available for the selected filters.</p></div> */}
      </div>
    );
  }

  return (
    <div>
      <h2 className="section-heading">Reliability Metrics</h2>
      <div className="kpi-container" style={containerStyle}>
        <KPITile title="Distribution Type" value={data.distributionType} />
        <KPITile title="B10 Life (hrs)" value={formatNumber(data.b10Life)} />
        <KPITile title="Failure Rate (λ)" value={data.failureRate} />
        <KPITile title="MTBF" value={formatNumber(data.mtbf)} />
        <KPITile title="%R(500)" value={data.r500} />
        <KPITile title="% Probability of Failure" value={data.probOfFailure} />
        <KPITile title="R-Square" value={data.rSquare} />
    </div>
    </div>
  );
}