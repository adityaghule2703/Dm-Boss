import React, { useState, useEffect } from 'react';
import {
  CForm,
  CRow,
  CCol,
  CFormInput,
  CButton,
  CCard,
  CCardBody,
  CCardHeader,
  CContainer,
  CAlert,
  CSpinner,
  CModal,
  CModalHeader,
  CModalTitle,
  CModalBody,
  CModalFooter,
  CFormSelect
} from '@coreui/react';
import CIcon from '@coreui/icons-react';
import { cilX, cilWindowMaximize, cilWindowMinimize, cilTrash } from '@coreui/icons';
import ProfitLossGrids from './ProfitLossGrids';
import ProfitLossList from './ProfitLossList';

const DepositeTransaction = () => {
  // Function to get today's date in YYYY-MM-DD format
  const getTodayDate = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const [formData, setFormData] = useState({
    fromDate: getTodayDate(),
    toDate: getTodayDate()
  });

  const [deleteFormData, setDeleteFormData] = useState({
    fromDate: getTodayDate(),
    toDate: getTodayDate(),
    type: '1' // 1 for deposit, 0 for withdrawal
  });

  const [isMinimized, setIsMinimized] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [apiData, setApiData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [deleteModal, setDeleteModal] = useState(false);

  // Get auth token from localStorage
  const authToken = localStorage.getItem('authToken') || 'your-auth-token-here';

  // Function to sort transactions by date in descending order
  const sortTransactionsByDate = (data) => {
    if (!data || !data.detailedTransactions) return data;
    
    const sortedData = { ...data };
    
    // Sort deposits by date descending
    if (sortedData.detailedTransactions.deposits) {
      sortedData.detailedTransactions.deposits.sort((a, b) => {
        return new Date(b.date) - new Date(a.date);
      });
    }
    
    // Sort withdrawals by date descending
    if (sortedData.detailedTransactions.withdrawals) {
      sortedData.detailedTransactions.withdrawals.sort((a, b) => {
        return new Date(b.date) - new Date(a.date);
      });
    }
    
    return sortedData;
  };

  // Fetch data on component mount with today's date
  useEffect(() => {
    fetchFinancialData(formData.fromDate, formData.toDate);
  }, []); // Empty dependency array means this runs once on mount

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleDeleteInputChange = (field, value) => {
    setDeleteFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const fetchFinancialData = async (fromDate, toDate) => {
    setLoading(true);
    setError('');
    setSuccess('');
    
    try {
      // Format dates to ensure they're in YYYY-MM-DD format
      const formattedFromDate = fromDate || '';
      const formattedToDate = toDate || '';

      const response = await fetch(
        `https://api.dmbossbusiness.com/api/v1/admin/finance/summary?fromDate=${formattedFromDate}&toDate=${formattedToDate}`,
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
        // Sort the data by date in descending order
        const sortedData = sortTransactionsByDate(data);
        setApiData(sortedData);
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
    if (!formData.fromDate || !formData.toDate) {
      setError('Please select both from and to dates');
      return;
    }
    fetchFinancialData(formData.fromDate, formData.toDate);
  };

  const handleClear = () => {
    const today = getTodayDate();
    setFormData({
      fromDate: today,
      toDate: today
    });
    fetchFinancialData(today, today);
    setError('');
    setSuccess('');
  };

  const handleDeleteSubmit = async (e) => {
    e.preventDefault();
    if (!deleteFormData.fromDate || !deleteFormData.toDate) {
      setError('Please select both from and to dates for deletion');
      return;
    }

    setDeleteLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await fetch(
        `https://api.dmbossbusiness.com/api/v1/admin/finance/profitloss/transactions?fromDate=${deleteFormData.fromDate}&toDate=${deleteFormData.toDate}&type=${deleteFormData.type}`,
        {
          method: 'DELETE',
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
        setSuccess(`Successfully deleted ${data.data.deletedCount} ${deleteFormData.type === '1' ? 'deposit' : 'withdrawal'} transactions`);
        setDeleteModal(false);
        
        // Refresh the data after successful deletion
        fetchFinancialData(formData.fromDate, formData.toDate);
        
        // Reset delete form
        setDeleteFormData({
          fromDate: getTodayDate(),
          toDate: getTodayDate(),
          type: '1'
        });
      } else {
        throw new Error(data.msg || 'Failed to delete transactions');
      }
    } catch (err) {
      setError(err.message || 'An error occurred while deleting transactions');
      console.error('Delete API Error:', err);
    } finally {
      setDeleteLoading(false);
    }
  };

  const toggleMinimize = () => {
    setIsMinimized(!isMinimized);
  };

  const handleClose = () => {
    setIsVisible(false);
  };

  const openDeleteModal = () => {
    setDeleteModal(true);
    setError('');
    setSuccess('');
  };

  if (!isVisible) {
    return (
      <CContainer>
        <h4>Deposit/Withdraw Transactions</h4>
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
        {success && <CAlert color="success">{success}</CAlert>}
        <ProfitLossGrids data={apiData} loading={loading} />
        <ProfitLossList data={apiData} loading={loading} />
      </CContainer>
    );
  }

  return (
    <CContainer>
      <h4>Deposit/Withdraw Transactions</h4>
      
      {/* Success and Error Alerts */}
      {error && <CAlert color="danger" className="mb-3">{error}</CAlert>}
      {success && <CAlert color="success" className="mb-3">{success}</CAlert>}
      
      <CCard>
        <CCardHeader className="d-flex justify-content-between align-items-center">
          <h6 className="mb-0">Filters</h6>
          <div>
            <CButton
              color="danger"
              size="sm"
              className="me-2"
              onClick={openDeleteModal}
              title="Delete Transactions"
            >
              <CIcon icon={cilTrash} /> Delete
            </CButton>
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
            <CForm onSubmit={handleSubmit}>
              <CRow className="g-3 align-items-end">
                <CCol md={4}>
                  <CFormInput
                    type="date"
                    id="fromDate"
                    label="From Date"
                    value={formData.fromDate}
                    onChange={(e) => handleInputChange('fromDate', e.target.value)}
                    required
                  />
                </CCol>
                
                <CCol md={4}>
                  <CFormInput
                    type="date"
                    id="toDate"
                    label="To Date"
                    value={formData.toDate}
                    onChange={(e) => handleInputChange('toDate', e.target.value)}
                    required
                    min={formData.fromDate}
                  />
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
        <ProfitLossGrids data={apiData} loading={loading} />
        <ProfitLossList data={apiData} loading={loading} />
      </CCard>

      {/* Delete Confirmation Modal */}
      <CModal visible={deleteModal} onClose={() => setDeleteModal(false)}>
        <CModalHeader>
          <CModalTitle>Delete Transactions</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <CAlert color="warning" className="mb-3">
            <strong>Warning:</strong> This action cannot be undone. All transactions within the selected date range and type will be permanently deleted.
          </CAlert>
          
          <CForm onSubmit={handleDeleteSubmit}>
            <CRow className="g-3">
              <CCol md={6}>
                <CFormInput
                  type="date"
                  id="deleteFromDate"
                  label="From Date"
                  value={deleteFormData.fromDate}
                  onChange={(e) => handleDeleteInputChange('fromDate', e.target.value)}
                  required
                />
              </CCol>
              
              <CCol md={6}>
                <CFormInput
                  type="date"
                  id="deleteToDate"
                  label="To Date"
                  value={deleteFormData.toDate}
                  onChange={(e) => handleDeleteInputChange('toDate', e.target.value)}
                  required
                  min={deleteFormData.fromDate}
                />
              </CCol>
              
              <CCol md={12}>
                <CFormSelect
                  id="transactionType"
                  label="Transaction Type"
                  value={deleteFormData.type}
                  onChange={(e) => handleDeleteInputChange('type', e.target.value)}
                  required
                >
                  <option value="1">Deposit Transactions</option>
                  <option value="0">Withdrawal Transactions</option>
                </CFormSelect>
              </CCol>
            </CRow>
          </CForm>
        </CModalBody>
        <CModalFooter>
          <CButton 
            color="secondary" 
            onClick={() => setDeleteModal(false)}
            disabled={deleteLoading}
          >
            Cancel
          </CButton>
          <CButton 
            color="danger" 
            onClick={handleDeleteSubmit}
            disabled={deleteLoading}
          >
            {deleteLoading ? <CSpinner size="sm" /> : 'Delete Transactions'}
          </CButton>
        </CModalFooter>
      </CModal>
    </CContainer>
  );
};

export default DepositeTransaction;