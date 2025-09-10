import React from 'react';
import Select from 'react-select';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";

export default function FilterSidebar(props) {
  const {
    isLoading, onApplyFilters, onClearFilters,
    fromDate, toDate, productSegment, goemOem, emissionNorm,
    engineSeries, claimType, resolutionCode, engineModel,
    zoneName, serviceDealerName,
    setFromDate, setToDate, setProductSegment, setGoemOem,
    setEmissionNorm, setEngineSeries, setClaimType, setResolutionCode, setEngineModel,
    setZoneName, setServiceDealerName,
    productSegmentOptions, engineModelOptions, goemOemOptions, emissionNormOptions,
    engineSeriesOptions, claimTypeOptions, resolutionCodeOptions,
    zoneNameOptions, serviceDealerNameOptions,
    globalMinDate
  } = props;

  const customSelectStyles = {
    control: (provided) => ({ ...provided, minHeight: '40px', fontSize: '1rem' }),
    option: (provided) => ({ ...provided, padding: '8px', fontSize: '1rem' }),
    placeholder: (provided) => ({ ...provided, fontSize: '1.3rem', color: 'black' }),
  };
  
  const filterContainerStyle = { marginBottom: '0.8rem' };

  const buttonContainerStyle = {
    display: 'flex',
    gap: '1rem',
    marginTop: '1.5rem',
  };
  
  const primaryButtonStyle = {
    flex: 1, padding: '0.8rem', fontSize: '1.1rem', fontWeight: 'bold',
    cursor: 'pointer', backgroundColor: '#062a30', color: 'white',
    border: 'none', borderRadius: '4px', opacity: (isLoading || !fromDate || !toDate) ? 0.6 : 1,
  };
  
  const clearButtonStyle = {
    flex: 1, padding: '0.8rem', fontSize: '1.1rem', fontWeight: 'bold',
    cursor: 'pointer', backgroundColor: '#062a30', color: 'white',
    border: 'none', borderRadius: '4px', opacity: isLoading ? 0.6 : 1,
  };

  const labelStyle = {
      display: 'block', fontWeight: '600', color: '#495057',
      marginBottom: '0.5rem', fontSize: '0.9rem',
  };

  const dateRowStyle = {
    display: 'flex',
    gap: '1rem',
    marginBottom: '0.8rem'
  };

  const dateContainerStyle = {
    flex: 1,
  };

  const requiredIndicator = <span style={{ color: 'red' }}>*</span>;

  const createSelectAllHandler = (setter, options) => (selected) => {
    if (selected && selected.some(option => option.value === '*')) {
      setter(options.slice(1));
    } else {
      setter(selected);
    }
  };

  return (
    <aside className="sidebar">
      <h2 className="section-heading">Filters</h2>
      <div>
        <div style={dateRowStyle}>
          <div style={dateContainerStyle}>
            <label style={labelStyle}>From Date {requiredIndicator}</label>
            <DatePicker
              selected={fromDate}
              onChange={(date) => setFromDate(date)}
              dateFormat="dd-MM-yyyy"
              className="date-picker-full-width"
              isClearable
              showMonthDropdown
              showYearDropdown
              dropdownMode="select"
              minDate={globalMinDate}
              maxDate={toDate || new Date()}
            />
          </div>
          <div style={dateContainerStyle}>
            <label style={labelStyle}>To Date {requiredIndicator}</label>
            <DatePicker
              selected={toDate}
              onChange={(date) => setToDate(date)}
              dateFormat="dd-MM-yyyy"
              className="date-picker-full-width"
              isClearable
              showMonthDropdown
              showYearDropdown
              dropdownMode="select"
              minDate={fromDate || globalMinDate}
              maxDate={new Date()}
            />
          </div>
        </div>

        <div style={filterContainerStyle}><Select placeholder="Product Segment" options={productSegmentOptions} value={productSegment} onChange={createSelectAllHandler(setProductSegment, productSegmentOptions)} isClearable isMulti styles={customSelectStyles} /></div>
        <div style={filterContainerStyle}><Select placeholder="Engine Series" options={engineSeriesOptions} value={engineSeries} onChange={createSelectAllHandler(setEngineSeries, engineSeriesOptions)} isClearable isMulti styles={customSelectStyles} /></div>
        <div style={filterContainerStyle}><Select placeholder="Engine Model" options={engineModelOptions} value={engineModel} onChange={createSelectAllHandler(setEngineModel, engineModelOptions)} isClearable isMulti styles={customSelectStyles} /></div>
        <div style={filterContainerStyle}><Select placeholder="Emission Norm" options={emissionNormOptions} value={emissionNorm} onChange={createSelectAllHandler(setEmissionNorm, emissionNormOptions)} isClearable isMulti styles={customSelectStyles} /></div>
        <div style={filterContainerStyle}><Select placeholder="GOEM/OEM" options={goemOemOptions} value={goemOem} onChange={createSelectAllHandler(setGoemOem, goemOemOptions)} isClearable isMulti styles={customSelectStyles} /></div>
        <div style={filterContainerStyle}><Select placeholder="Zone Name" options={zoneNameOptions} value={zoneName} onChange={createSelectAllHandler(setZoneName, zoneNameOptions)} isClearable isMulti styles={customSelectStyles} /></div>
        <div style={filterContainerStyle}><Select placeholder="Service Dealer Name" options={serviceDealerNameOptions} value={serviceDealerName} onChange={createSelectAllHandler(setServiceDealerName, serviceDealerNameOptions)} isClearable isMulti styles={customSelectStyles} /></div>
        <div style={filterContainerStyle}><Select placeholder="Claim Type" options={claimTypeOptions} value={claimType} onChange={createSelectAllHandler(setClaimType, claimTypeOptions)} isClearable isMulti styles={customSelectStyles} /></div>
        <div style={filterContainerStyle}><Select placeholder="Resolution Code" options={resolutionCodeOptions} value={resolutionCode} onChange={createSelectAllHandler(setResolutionCode, resolutionCodeOptions)} isClearable isMulti styles={customSelectStyles} /></div>
        
        <div style={buttonContainerStyle}>
          <button 
            type="button" 
            style={primaryButtonStyle} 
            onClick={onApplyFilters} 
            disabled={isLoading || !fromDate || !toDate}
          >
            {isLoading ? 'Loading...' : 'Apply Filters'}
          </button>
          <button 
            type="button" 
            style={clearButtonStyle} 
            onClick={onClearFilters} 
            disabled={isLoading}
          >
            Clear Filters
          </button>
        </div>
      </div>
    </aside>
  );
}