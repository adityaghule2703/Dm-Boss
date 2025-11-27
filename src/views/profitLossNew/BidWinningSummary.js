import React, { useState, useEffect } from 'react';
import {
  CForm,
  CRow,
  CCol,
  CFormInput,
  CFormSelect,
  CButton,
  CCard,
  CCardBody,
  CCardHeader,
  CContainer,
  CAlert,
  CSpinner
} from '@coreui/react';
import CIcon from '@coreui/icons-react';
import { cilX, cilWindowMaximize, cilWindowMinimize } from '@coreui/icons';
import BidWinningGrids from './BidWinningGrids';
import BidWinningList from './BidWinningList';

const BidWinningSummary = () => {
  // Function to get today's date in YYYY-MM-DD format
  const getTodayDate = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const [formData, setFormData] = useState({
    marketName: 'ALL', // Default to "All Markets"
    fromDate: getTodayDate(),
    toDate: getTodayDate(),
    session: 'BOTH'
  });

  const [marketOptions, setMarketOptions] = useState([]);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [apiData, setApiData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Get auth token from localStorage
  const authToken = localStorage.getItem('authToken') || 'your-auth-token-here';

  // Fetch market options on component mount
  useEffect(() => {
    fetchMarketOptions();
  }, []);

  // Fetch bid winning data when component mounts or when filters change
  useEffect(() => {
    fetchBidWinningData();
  }, [formData.marketName, formData.fromDate, formData.toDate, formData.session]);

  const fetchMarketOptions = async () => {
    try {
      const response = await fetch(
        'https://api.dmbossbusiness.com/api/v1/games/games',
        {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${authToken}`,
            'Content-Type': 'application/json',
          }
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      if (data.success === 1) {
        // Extract market names from the games array - use bazar field
        const markets = data.games.map(game => ({
          _id: game._id,
          name: game.bazar || game.game // Use bazar field, fallback to game field
        }));
        
        // Filter out any undefined or empty market names
        const validMarkets = markets.filter(market => market.name && market.name.trim() !== '');
        
        setMarketOptions(validMarkets);
      } else {
        throw new Error(data.msg || 'Failed to fetch market options');
      }
    } catch (err) {
      console.error('Error fetching market options:', err);
      setError('Failed to load market options: ' + err.message);
      
      // Set some default options as fallback
      const fallbackMarkets = [
        { _id: 'supreme_day', name: 'SUPREME DAY' },
        { _id: 'supreme_night', name: 'SUPREME NIGHT' },
        { _id: 'milan_day', name: 'MILAN DAY' },
        { _id: 'milan_night', name: 'MILAN NIGHT' }
      ];
      
      setMarketOptions(fallbackMarkets);
    }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const fetchBidWinningData = async () => {
    setLoading(true);
    setError('');
    
    try {
      let apiUrl = 'https://api.dmbossbusiness.com/api/v1/admin/bid-winning/summary';
      
      // Build query parameters
      const params = new URLSearchParams();
      
      // Always include fromDate and toDate parameters
      const fromDate = formData.fromDate || getTodayDate();
      const toDate = formData.toDate || getTodayDate();
      params.append('fromDate', fromDate);
      params.append('toDate', toDate);
      
      if (formData.marketName !== 'ALL') {
        params.append('marketName', formData.marketName);
      }
      
      if (formData.session && formData.session !== 'BOTH') {
        params.append('session', formData.session);
      }
      
      // Add parameters to URL
      apiUrl += `?${params.toString()}`;

      const response = await fetch(apiUrl, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${authToken}`,
          'Content-Type': 'application/json',
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      if (data.success === 1) {
        setApiData(data);
      } else {
        throw new Error(data.msg || 'Failed to fetch data');
      }
    } catch (err) {
      setError(err.message || 'An error occurred while fetching data');
      console.error('API Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchBidWinningData();
  };

  const handleClear = () => {
    const today = getTodayDate();
    
    setFormData({
      marketName: 'ALL',
      fromDate: today,
      toDate: today,
      session: 'BOTH'
    });
    
    setError('');
  };

  const toggleMinimize = () => {
    setIsMinimized(!isMinimized);
  };

  const handleClose = () => {
    setIsVisible(false);
  };

  if (!isVisible) {
    return (
      <CContainer>
        <h4>Bid Winning Summary</h4>
        <CButton
          color="secondary"
          variant="outline"
          onClick={() => setIsVisible(true)}
          className="mb-3"
        >
          Show Filters
        </CButton>
        {loading && <CSpinner className="mb-3" />}
        {error && <CAlert color="danger">{error}</CAlert>}
        <BidWinningGrids data={apiData} loading={loading} />
        <BidWinningList data={apiData} loading={loading} />
      </CContainer>
    );
  }

  return (
    <CContainer>
      <h4>Bid Winning Summary</h4>
      <CCard>
        <CCardHeader className="d-flex justify-content-between align-items-center">
          <h6 className="mb-0">Filters</h6>
          <div>
            <CButton
              color="link"
              size="sm"
              className="text-dark p-1 me-1"
              onClick={toggleMinimize}
              title={isMinimized ? "Maximize" : "Minimize"}
            >
              <CIcon icon={isMinimized ? cilWindowMaximize : cilWindowMinimize} />
            </CButton>
            <CButton
              color="link"
              size="sm"
              className="text-dark p-1"
              onClick={handleClose}
              title="Close"
            >
              <CIcon icon={cilX} />
            </CButton>
          </div>
        </CCardHeader>
        
        {!isMinimized && (
          <CCardBody>
            {error && <CAlert color="danger" className="mb-3">{error}</CAlert>}
            <CForm onSubmit={handleSubmit}>
              <CRow className="g-3 align-items-end">
                <CCol md={2}>
                  <CFormSelect
                    id="marketName"
                    label="Market Name"
                    value={formData.marketName}
                    onChange={(e) => handleInputChange('marketName', e.target.value)}
                  >
                    <option value="ALL">All Markets</option>
                    {marketOptions.map((market) => (
                      <option key={market._id} value={market.name}>
                        {market.name}
                      </option>
                    ))}
                  </CFormSelect>
                </CCol>
                
                <CCol md={2}>
                  <CFormInput
                    type="date"
                    id="fromDate"
                    label="From Date"
                    value={formData.fromDate}
                    onChange={(e) => handleInputChange('fromDate', e.target.value)}
                  />
                </CCol>
                
                <CCol md={2}>
                  <CFormInput
                    type="date"
                    id="toDate"
                    label="To Date"
                    value={formData.toDate}
                    onChange={(e) => handleInputChange('toDate', e.target.value)}
                  />
                </CCol>
                
                <CCol md={2}>
                  <CFormSelect
                    id="session"
                    label="Session"
                    value={formData.session}
                    onChange={(e) => handleInputChange('session', e.target.value)}
                  >
                    <option value="BOTH">BOTH</option>
                    <option value="OPEN">OPEN</option>
                    <option value="CLOSE">CLOSE</option>
                  </CFormSelect>
                </CCol>
                
                <CCol md={4} className="d-flex align-items-end">
                  <div className="d-flex gap-2 w-100">
                    <CButton 
                      type="submit" 
                      color="success"
                      className='text-white flex-grow-1'
                      disabled={loading}
                    >
                      {loading ? <CSpinner size="sm" /> : 'Search'}
                    </CButton>
                    <CButton 
                      type="button" 
                      color="warning"
                      onClick={handleClear}
                      className="flex-grow-1"
                      disabled={loading}
                    >
                      Clear
                    </CButton>
                  </div>
                </CCol>
              </CRow>
            </CForm>
          </CCardBody>
        )}
        {loading && <div className="text-center p-3"><CSpinner /></div>}
        <BidWinningGrids data={apiData} loading={loading} />
        <BidWinningList data={apiData} loading={loading} />
      </CCard>
    </CContainer>
  );
};

export default BidWinningSummary;