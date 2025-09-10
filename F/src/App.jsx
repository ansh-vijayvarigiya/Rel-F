import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Header from './components/Header';
import FilterSidebar from './components/FilterSidebar';
import KPISummary from './components/KPISummary';
import ReliabilityMetrics from './components/ReliabilityMetrics';
import GraphicalRepresentation from './components/GraphicalRepresentation';
import Top10FailureModes from './components/Top10FailureModes';
import SummaryTable from './components/SummaryTable';
import DashboardSkeleton from './components/DashboardSkeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import './index.css';

const transformOptions = (optionsArray = []) => {
    if (!optionsArray) return [{ value: '*', label: 'Select All' }];
    return [
        { value: '*', label: 'Select All' },
        ...optionsArray.map(option => ({ value: option, label: option }))
    ];
};

function App() {
  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);
  const [productSegment, setProductSegment] = useState([]);
  const [engineModel, setEngineModel] = useState([]);
  const [goemOem, setGoemOem] = useState([]);
  const [emissionNorm, setEmissionNorm] = useState([]);
  const [engineSeries, setEngineSeries] = useState([]);
  const [claimType, setClaimType] = useState([]);
  const [resolutionCode, setResolutionCode] = useState([]);
  const [zoneName, setZoneName] = useState([]);
  const [serviceDealerName, setServiceDealerName] = useState([]);

  const [productSegmentOptions, setProductSegmentOptions] = useState([]);
  const [engineModelOptions, setEngineModelOptions] = useState([]);
  const [goemOemOptions, setGoemOemOptions] = useState([]);
  const [emissionNormOptions, setEmissionNormOptions] = useState([]);
  const [engineSeriesOptions, setEngineSeriesOptions] = useState([]);
  const [claimTypeOptions, setClaimTypeOptions] = useState([]);
  const [resolutionCodeOptions, setResolutionCodeOptions] = useState([]);
  const [zoneNameOptions, setZoneNameOptions] = useState([]);
  const [serviceDealerNameOptions, setServiceDealerNameOptions] = useState([]);

  const [reportData, setReportData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [globalMinDate, setGlobalMinDate] = useState(null);

  const fetchInitialData = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const apiUrl = `${import.meta.env.VITE_API_BASE_URL}/api/reliability`;
      const response = await axios.get(apiUrl);
      const data = response.data;

      setProductSegmentOptions(transformOptions(data.FILTERS.SEGMENT || []));
      setEmissionNormOptions(transformOptions(data.FILTERS.X_EMISSION_NORM || []));
      setGoemOemOptions(transformOptions(data.FILTERS.GOEM_OEM || []));
      setEngineSeriesOptions(transformOptions(data.FILTERS.ENGINE_SERIES || []));
      setEngineModelOptions(transformOptions(data.FILTERS.ENGINE_MODEL || []));
      setClaimTypeOptions(transformOptions(data.FILTERS.LABOR_SPARE || []));
      setResolutionCodeOptions(transformOptions(data.FILTERS.RESOLUTION_DESCRIPTION || []));
      setZoneNameOptions(transformOptions(data.FILTERS.ZONE_NAME || []));
      setServiceDealerNameOptions(transformOptions(data.FILTERS.SERVICE_DEALER_NAME || []));

      if (data.MIN_DATE) {
          const minDate = new Date(data.MIN_DATE);
          setFromDate(minDate);
          setGlobalMinDate(minDate);
      }
      if (data.MAX_DATE) setToDate(new Date(data.MAX_DATE));

      const kpiData = data.KPI || {};
      setReportData({
        kpiSummary: {
          totalManufactured: kpiData.TOTAL_MANUFACTURED_ENGINES || 0,
          enginesCommissioned: kpiData.TOTAL_COMMISSIONED_ENGINES || 0,
          enginesSurvived: kpiData.TOTAL_SURVIVED_ENGINES || 0,
          enginesFailed: kpiData.TOTAL_FAILED_ENGINES || 0,
          failedWithin500Hrs: kpiData.TOTAL_FAILED_ENGINES_WITHIN_500_HRS || 0,
          incurredCost: 0
        },
        reliabilityMetrics: data.reliabilityMetrics || { distributionType: 'N/A', b10Life: 0, failureRate: 0, mtbf: 0, r500: '0%', probOfFailure: '0%', rSquare: 0 },
        graphicalRepresentation: data.graphicalRepresentation || { plot1Data: [], plot2Data: [], plot3Data: [], plot4Data: [], plot5Data: [], plot6Data: [], rphChartData: [] },
        top10FailureModes: data.top10FailureModes || [],
        summaryTable: data.summaryTable || [],
      });
      
    } catch (err) {
      setError('Failed to load initial data from the server.');
    } finally {
      setIsLoading(false);
    }
  };
  
  useEffect(() => {
    fetchInitialData();
  }, []);

  const handleApplyFilters = async () => {
    if (!fromDate || !toDate) {
        setError("Please select a valid date range.");
        return;
    }
    setIsLoading(true);
    setError(null);
    
    const apiPayload = {
      MIN_DATE: fromDate.toISOString(),
      MAX_DATE: toDate.toISOString(),
      FILTERS: {
        SEGMENT: productSegment.map(item => item.value),
        ENGINE_MODEL: engineModel.map(item => item.value),
        GOEM_OEM: goemOem.map(item => item.value),
        X_EMISSION_NORM: emissionNorm.map(item => item.value),
        ENGINE_SERIES: engineSeries.map(item => item.value),
        LABOR_SPARE: claimType.map(item => item.value),
        RESOLUTION_DESCRIPTION: resolutionCode.map(item => item.value),
        ZONE_NAME: zoneName.map(item => item.value),
        SERVICE_DEALER_NAME: serviceDealerName.map(item => item.value),
      }
    };
    
    try {
      const apiUrl = `${import.meta.env.VITE_API_BASE_URL}/api/apply-filter`;
      const response = await axios.post(apiUrl, apiPayload);
      const data = response.data;
      
      setProductSegmentOptions(transformOptions(data.FILTERS.SEGMENT || []));
      setEmissionNormOptions(transformOptions(data.FILTERS.X_EMISSION_NORM || []));
      setGoemOemOptions(transformOptions(data.FILTERS.GOEM_OEM || []));
      setEngineSeriesOptions(transformOptions(data.FILTERS.ENGINE_SERIES || []));
      setEngineModelOptions(transformOptions(data.FILTERS.ENGINE_MODEL || []));
      setClaimTypeOptions(transformOptions(data.FILTERS.LABOR_SPARE || []));
      setResolutionCodeOptions(transformOptions(data.FILTERS.RESOLUTION_DESCRIPTION || []));
      setZoneNameOptions(transformOptions(data.FILTERS.ZONE_NAME || []));
      setServiceDealerNameOptions(transformOptions(data.FILTERS.SERVICE_DEALER_NAME || []));

      setReportData(data);
      
    } catch (err) {
      setError('Failed to fetch updated data from the server.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearFilters = () => {
    setProductSegment([]);
    setEngineModel([]);
    setGoemOem([]);
    setEmissionNorm([]);
    setEngineSeries([]);
    setClaimType([]);
    setResolutionCode([]);
    setZoneName([]);
    setServiceDealerName([]);
    
    fetchInitialData();
  };

  return (
    <div>
      <Header username="Aditya" /> 
      <div className="app-container">
        <FilterSidebar
          fromDate={fromDate} toDate={toDate} productSegment={productSegment}
          engineModel={engineModel} goemOem={goemOem} emissionNorm={emissionNorm}
          engineSeries={engineSeries} claimType={claimType} resolutionCode={resolutionCode}
          zoneName={zoneName} serviceDealerName={serviceDealerName}
          setFromDate={setFromDate} setToDate={setToDate} setProductSegment={setProductSegment}
          setEngineModel={setEngineModel} setGoemOem={setGoemOem} setEmissionNorm={setEmissionNorm}
          setEngineSeries={setEngineSeries} setClaimType={setClaimType} setResolutionCode={setResolutionCode}
          setZoneName={setZoneName} setServiceDealerName={setServiceDealerName}
          productSegmentOptions={productSegmentOptions}
          engineModelOptions={engineModelOptions}
          goemOemOptions={goemOemOptions}
          emissionNormOptions={emissionNormOptions}
          engineSeriesOptions={engineSeriesOptions}
          claimTypeOptions={claimTypeOptions}
          resolutionCodeOptions={resolutionCodeOptions}
          zoneNameOptions={zoneNameOptions}
          serviceDealerNameOptions={serviceDealerNameOptions}
          
          isLoading={isLoading}
          onApplyFilters={handleApplyFilters}
          onClearFilters={handleClearFilters}
          globalMinDate={globalMinDate}
        />
        <main className="main-content">
          {error && <p style={{ color: 'red' }}>{error}</p>}
          
          {isLoading ? (
            <DashboardSkeleton />
          ) : reportData ? (
            <div>
              <KPISummary data={reportData.kpiSummary} />
              <ReliabilityMetrics data={reportData.reliabilityMetrics} />
              <GraphicalRepresentation data={reportData.graphicalRepresentation} />
              <Top10FailureModes data={reportData.top10FailureModes} />
              <SummaryTable data={reportData.summaryTable} />
            </div>
          ) : (
             !error && <div>Please select filters to view the report.</div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;