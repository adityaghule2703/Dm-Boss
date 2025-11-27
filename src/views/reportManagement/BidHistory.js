import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  CForm,
  CFormInput,
  CFormSelect,
  CButton,
  CRow,
  CCol,
  CCard,
  CCardBody,
  CCardHeader,
  CContainer,
  CSpinner,
  CAlert,
  CModal,
  CModalHeader,
  CModalTitle,
  CModalBody,
  CModalFooter,
  CFormLabel
} from '@coreui/react';
import CIcon from '@coreui/icons-react';
import { cilX, cilWindowMaximize, cilWindowMinimize, cilTrash } from '@coreui/icons';
import BidHistoryList from './BidHistoryList';
import axios from 'axios';

const BidHistory = () => {
  // Create axios instance with default config
  const api = useMemo(() => axios.create({
    baseURL: 'https://api.dmbossbusiness.com/api/v1',
    timeout: 10000,
  }), []);

  // Add request interceptor for auth token
  useEffect(() => {
    const requestInterceptor = api.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('authToken');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    const responseInterceptor = api.interceptors.response.use(
      (response) => response,
      (error) => {
        console.error('API Error:', error);
        return Promise.reject(error);
      }
    );

    return () => {
      api.interceptors.request.eject(requestInterceptor);
      api.interceptors.response.eject(responseInterceptor);
    };
  }, [api]);

  const getTodayDate = useCallback(() => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }, []);

  const [formData, setFormData] = useState({
    date: getTodayDate(),
    marketName: '',
    gameType: '',
  });

  const [isMinimized, setIsMinimized] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [bets, setBets] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 50,
    total: 0,
    pages: 1
  });

  // Delete modal state
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [deleteStatus, setDeleteStatus] = useState({ message: '', type: '' });
  const [deleteLoading, setDeleteLoading] = useState(false);

  // Game types mapping
  const gameTypes = useMemo(() => ({
    SINGLE_ANK: "Single Ank",
    JODI: "Jodi",
    SINGLE_PATTI: "Single Patti",
    DOUBLE_PATTI: "Double Patti",
    TRIPLE_PATTI: "Triple Patti",
    HALF_SANGAM: "Half Sangam",
    FULL_SANGAM: "Full Sangam",
    GROUP_JODI: "Group Jodi",
    PANEL_GROUP: "Panel Group",
    BULK_JODI: "Bulk Jodi",
    BULK_SP: "Bulk Single Patti",
    BULK_DP: "Bulk Double Patti"
  }), []);

  // Format date for API
  const formatDateForAPI = useCallback((dateString) => {
    if (!dateString) return '';
    
    const dateParts = dateString.split('-');
    if (dateParts.length === 3) {
      return `${dateParts[2]}/${dateParts[1]}/${dateParts[0]}`;
    }
    return dateString;
  }, []);

  // Fetch games and initial bets in parallel
  const fetchInitialData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const [gamesResponse, betsResponse] = await Promise.all([
        api.get('/games/games'),
        api.get(`/user/bets/get-bet?Date=${formatDateForAPI(getTodayDate())}`)
      ]);

      // Process games response
      if (gamesResponse.data?.success === 1 && Array.isArray(gamesResponse.data.games)) {
        setGames(gamesResponse.data.games);
      } else {
        setGames([]);
      }

      // Process bets response
      if (betsResponse.data?.success === 1) {
        const betsData = betsResponse.data.bets || [];
        setBets(Array.isArray(betsData) ? betsData : []);
        
        if (betsResponse.data.pagination) {
          setPagination(betsResponse.data.pagination);
        }
      } else {
        setBets([]);
      }
    } catch (err) {
      setError('Error fetching initial data: ' + err.message);
      console.error('Fetch initial data error:', err);
    } finally {
      setLoading(false);
    }
  }, [api, formatDateForAPI, getTodayDate]);

  // Fetch data on component mount
  useEffect(() => {
    fetchInitialData();
  }, [fetchInitialData]);

  const fetchBets = useCallback(async (filters = {}) => {
    try {
      setLoading(true);
      setError(null);

      // Build query parameters
      const params = new URLSearchParams();
      
      if (filters.date) {
        params.append('Date', formatDateForAPI(filters.date));
      }
      
      if (filters.marketName) {
        params.append('marketName', filters.marketName);
      }
      
      if (filters.gameType) {
        params.append('gameType', filters.gameType);
      }

      const response = await api.get(`/user/bets/get-bet?${params.toString()}`);
      
      if (response.data?.success === 1) {
        const betsData = response.data.bets || [];
        setBets(Array.isArray(betsData) ? betsData : []);
        
        if (response.data.pagination) {
          setPagination(response.data.pagination);
        }
      } else {
        setBets([]);
      }
    } catch (err) {
      setError('Error fetching bid history: ' + err.message);
      console.error('Fetch bets error:', err);
    } finally {
      setLoading(false);
    }
  }, [api, formatDateForAPI]);

  const handleInputChange = useCallback((field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  }, []);

  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    fetchBets(formData);
  }, [formData, fetchBets]);

  const handleClear = useCallback(() => {
    const clearedFormData = {
      date: '',
      marketName: '',
      gameType: '',
    };
    
    setFormData(clearedFormData);
    fetchBets(clearedFormData);
  }, [fetchBets]);

  const toggleMinimize = useCallback(() => {
    setIsMinimized(!isMinimized);
  }, [isMinimized]);

  const handleClose = useCallback(() => {
    setIsVisible(false);
  }, []);

  // Handle delete by date range
  const handleDeleteByDate = useCallback(async () => {
  if (!fromDate || !toDate) {
    setDeleteStatus({ message: 'Please select both from and to dates', type: 'danger' });
    return;
  }

  try {
    setDeleteLoading(true);
    setDeleteStatus({ message: '', type: '' });
    
    // Format dates for API (DD-MM-YYYY)
    const formatDateForDeleteAPI = (dateString) => {
      if (!dateString) return '';
      
      const dateParts = dateString.split('-');
      if (dateParts.length === 3) {
        return `${dateParts[2]}-${dateParts[1]}-${dateParts[0]}`;
      }
      return dateString;
    };
    
    const formattedFromDate = formatDateForDeleteAPI(fromDate);
    const formattedToDate = formatDateForDeleteAPI(toDate);
    
    const response = await api.delete(
      `/user/bets/delete-bets?startDate=${formattedFromDate}&endDate=${formattedToDate}`
    );
    
    if (response.data?.success === 1) {
      setDeleteStatus({ 
        message: response.data.msg || 'Bids deleted successfully', 
        type: 'success' 
      });
      
      // Display detailed success message if available
      if (response.data.data) {
        const { totalDeleted, breakdown, dateRange } = response.data.data;
        const detailMessage = `Deleted ${totalDeleted} records: ${breakdown.bets} bets and ${breakdown.history} history entries from ${dateRange.start} to ${dateRange.end}`;
        setDeleteStatus(prev => ({ 
          ...prev, 
          message: `${prev.message}. ${detailMessage}` 
        }));
      }
      
      // Refetch bets to update the list
      await fetchBets(formData);
      
      // Clear the form and close modal after 3 seconds to allow reading the message
      setTimeout(() => {
        setDeleteModalVisible(false);
        setFromDate('');
        setToDate('');
        setDeleteStatus({ message: '', type: '' });
      }, 3000);
    } else {
      throw new Error(response.data?.msg || 'Failed to delete bids');
    }
  } catch (err) {
    setDeleteStatus({ message: err.message, type: 'danger' });
    console.error('Delete bids error:', err);
  } finally {
    setDeleteLoading(false);
  }
}, [api, fromDate, toDate, formData, fetchBets]);

  // Memoized form inputs to prevent unnecessary re-renders
  const formInputs = useMemo(() => (
    <CForm onSubmit={handleSubmit}>
      <CRow className="g-3 align-items-end">
        {/* Date */}
        <CCol md={3}>
          <CFormInput
            type="date"
            label="Date"
            value={formData.date}
            onChange={(e) => handleInputChange('date', e.target.value)}
          />
        </CCol>

        {/* Market Name */}
        <CCol md={3}>
          <CFormSelect
            label="Market Name"
            value={formData.marketName}
            onChange={(e) => handleInputChange('marketName', e.target.value)}
          >
            <option value="">Select Market</option>
            {games.map((game) => (
              <option key={game._id} value={game.game}>
                {game.game}
              </option>
            ))}
          </CFormSelect>
        </CCol>

        {/* Game Type */}
        <CCol md={3}>
          <CFormSelect
            label="Game Type"
            value={formData.gameType}
            onChange={(e) => handleInputChange('gameType', e.target.value)}
          >
            <option value="">Select Game Type</option>
            {Object.entries(gameTypes).map(([key, value]) => (
              <option key={key} value={key}>
                {value}
              </option>
            ))}
          </CFormSelect>
        </CCol>

        {/* Buttons */}
        <CCol md={3} className="d-flex align-items-end">
          <div className="d-flex gap-2 w-100">
            <CButton type="submit" className='bg-success text-white flex-grow-1' disabled={loading}>
              {loading ? <CSpinner size="sm" /> : 'Filter'}
            </CButton>
            <CButton 
              type="button" 
              color="secondary"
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
  ), [formData, games, gameTypes, loading, handleSubmit, handleInputChange, handleClear]);

  const cardHeader = useMemo(() => (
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
  ), [isMinimized, toggleMinimize, handleClose]);

  const deleteModal = useMemo(() => (
  <CModal visible={deleteModalVisible} onClose={() => setDeleteModalVisible(false)}>
    <CModalHeader>
      <CModalTitle>Delete Bids by Date Range</CModalTitle>
    </CModalHeader>
    <CModalBody>
      {deleteStatus.message && (
        <CAlert color={deleteStatus.type} className="pre-wrap">
          {deleteStatus.message}
        </CAlert>
      )}
      
      {!deleteStatus.message && (
        <>
          <div className="mb-3">
            <CFormLabel htmlFor="fromDate">From Date</CFormLabel>
            <CFormInput
              type="date"
              id="fromDate"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
            />
          </div>
          <div className="mb-3">
            <CFormLabel htmlFor="toDate">To Date</CFormLabel>
            <CFormInput
              type="date"
              id="toDate"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
            />
          </div>
          <p className="text-muted small">
            This will permanently delete all bids between the selected dates (inclusive).
            
          </p>
        </>
      )}
    </CModalBody>
    <CModalFooter>
      {!deleteStatus.message ? (
        <>
          <CButton color="secondary" onClick={() => setDeleteModalVisible(false)}>
            Cancel
          </CButton>
          <CButton 
            color="danger" 
            onClick={handleDeleteByDate}
            disabled={deleteLoading || !fromDate || !toDate}
          >
            {deleteLoading ? <CSpinner size="sm" /> : 'Delete Bids'}
          </CButton>
        </>
      ) : (
        <CButton color="secondary" onClick={() => setDeleteModalVisible(false)}>
          Close
        </CButton>
      )}
    </CModalFooter>
  </CModal>
), [deleteModalVisible, deleteStatus, fromDate, toDate, deleteLoading, handleDeleteByDate]);

  if (!isVisible) {
    return (
      <CContainer>
        <h4>Bid History</h4>
        <CButton
          color="secondary"
          variant="outline"
          onClick={() => setIsVisible(true)}
          className="mb-3"
        >
          Show Filters
        </CButton>
        <BidHistoryList bets={bets} loading={loading} pagination={pagination} />
      </CContainer>
    );
  }

  return (
    <CContainer>
      <h4>Bid History</h4>
      
      {error && (
        <CAlert color="danger" className="mb-3" onClose={() => setError(null)}>
          {error}
        </CAlert>
      )}

      <CCard className="mt-4">
        {cardHeader}
       
        {!isMinimized && (
          <CCardBody>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h6 className="mb-0">Filter Options</h6>
              {/* <CButton 
                color="danger" 
                onClick={() => setDeleteModalVisible(true)}
              >
                <CIcon icon={cilTrash} className="me-1" />
                Delete by Date
              </CButton> */}
            </div>
            
            {formInputs}
          </CCardBody>
        )}
      </CCard>
      
      {/* Table */}
      <BidHistoryList bets={bets} loading={loading} pagination={pagination} />
      
      {/* Delete by Date Modal */}
      {deleteModal}
    </CContainer>
  );
};

export default BidHistory;