import '../../css/table.css';
import React, { useState, useEffect, useMemo } from 'react';
import {
  CTable,
  CTableHead,
  CTableRow,
  CTableHeaderCell,
  CTableBody,
  CTableDataCell,
  CCard,
  CCardBody,
  CCardHeader,
  CCol,
  CRow,
  CPagination,
  CPaginationItem,
  CButton,
  CModal,
  CModalHeader,
  CModalTitle,
  CModalBody,
  CModalFooter,
  CFormInput,
  CBadge,
  CSpinner,
  CFormTextarea,
  CAlert
} from '@coreui/react';
import CIcon from '@coreui/icons-react';
import { cilArrowTop, cilArrowBottom, cilCheckCircle, cilXCircle } from '@coreui/icons';

const ApprovedDepositRequests = () => {
  const [deposits, setDeposits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' });
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDeposit, setSelectedDeposit] = useState(null);
  const [actionType, setActionType] = useState('');
  const [note, setNote] = useState('');
  const [actionModalVisible, setActionModalVisible] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [actionStatus, setActionStatus] = useState({ message: '', type: '' });
  const itemsPerPage = 10;

  // Helper function to get transaction ID based on payment method
  const getTransactionId = (deposit) => {
    if (deposit.method === 'LGPay') {
      return deposit.lgpay?.order_sn || deposit.transaction_id || '';
    }
    return deposit.pay_id || deposit.transaction_id || '';
  };

  // Helper function to get order ID based on payment method
  const getOrderId = (deposit) => {
    if (deposit.method === 'LGPay') {
      return deposit.lgpay?.order_sn || 'N/A';
    }
    return deposit.finixpay?.orderid || 
           deposit.norapay?.txnid || 
           deposit.safeppay?.orderid || 
           'N/A';
  };

  // Helper function to get merchant ID based on payment method
  const getMerchantId = (deposit) => {
    if (deposit.method === 'LGPay') {
      return 'N/A'; // Show N/A for merchant ID for LGPay
    }
    return deposit.finixpay?.orderid || 
           deposit.norapay?.merchant_txnid || 
           deposit.safeppay?.orderid || 
           'N/A';
  };

  // Fetch approved deposits from API with date filter
  useEffect(() => {
    const fetchApprovedDeposits = async () => {
      try {
        setLoading(true);
        const authToken = localStorage.getItem('authToken');
        
        if (!authToken) {
          throw new Error('No authentication token found');
        }
        
        const response = await fetch(`https://api.dmbossbusiness.com/api/v1/admin/deposit/approved?date=${selectedDate}`, {
          headers: {
            'Authorization': `Bearer ${authToken}`
          }
        });
        
        if (!response.ok) {
          throw new Error(`Failed to fetch approved deposits: ${response.status} ${response.statusText}`);
        }
        
        const data = await response.json();
        if (data.success) {
          // Format deposits with proper IDs based on method
          const formattedDeposits = data.deposits.map(deposit => ({
            ...deposit,
            transaction_id: getTransactionId(deposit),
            merchant_id: getMerchantId(deposit),
            order_id: getOrderId(deposit)
          }));
          
          setDeposits(formattedDeposits);
        } else {
          throw new Error(data.message || 'Failed to fetch approved deposits');
        }
      } catch (err) {
        console.error('API Error:', err.message);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchApprovedDeposits();
  }, [selectedDate]);

  // Notify AppHeader about date change to update the count
  useEffect(() => {
    window.dispatchEvent(new CustomEvent('dateFilterChange', {
      detail: selectedDate
    }));
  }, [selectedDate]);

  // Check if a deposit is a pending MANUAL method
  const isPendingManualDeposit = (deposit) => {
    return deposit.method === 'MANUAL' && 
           (deposit.status === 0 || 
            (deposit.method === 'Safeppay' && deposit.safeppay?.last_status === 'PENDING'));
  };

  // Handle date change
  const handleDateChange = (e) => {
    setSelectedDate(e.target.value);
    setCurrentPage(1); // Reset to first page when date changes
  };

  // Handle sorting
  const handleSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });

    const sortedDeposits = [...deposits].sort((a, b) => {
      let aValue, bValue;
      
      if (key === 'user') {
        aValue = a.user?.name || '';
        bValue = b.user?.name || '';
      } else {
        aValue = a[key] || '';
        bValue = b[key] || '';
      }
      
      if (aValue < bValue) {
        return direction === 'ascending' ? -1 : 1;
      }
      if (aValue > bValue) {
        return direction === 'ascending' ? 1 : -1;
      }
      return 0;
    });

    setDeposits(sortedDeposits);
  };

  // Get sort icon for a column
  const getSortIcon = (key) => {
    if (sortConfig.key !== key) {
      return null;
    }
    return sortConfig.direction === 'ascending'
      ? <CIcon icon={cilArrowTop} className="ms-1" />
      : <CIcon icon={cilArrowBottom} className="ms-1" />;
  };

  // Filter deposits based on search term
  const filteredDeposits = useMemo(() => {
    return deposits.filter(deposit =>
      Object.values(deposit).some(value => {
        if (value && typeof value === 'object') {
          return Object.values(value).some(nestedValue => 
            nestedValue && nestedValue.toString().toLowerCase().includes(searchTerm.toLowerCase())
          );
        }
        return value && value.toString().toLowerCase().includes(searchTerm.toLowerCase());
      })
    );
  }, [deposits, searchTerm]);

  // Calculate pagination data
  const totalPages = Math.ceil(filteredDeposits.length / itemsPerPage);
  const currentItems = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredDeposits.slice(startIndex, startIndex + itemsPerPage);
  }, [currentPage, filteredDeposits]);

  // Handle page change
  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  // Generate page numbers for pagination
  const getPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;
    
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
    
    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }
    
    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
    
    return pages;
  };

  // Get status badge color
  const getStatusBadge = (deposit) => {
    if (deposit.method === 'Safeppay') {
      const status = deposit.safeppay?.last_status;
      if (status === 'APPROVED' || status === 'SUCCESS') return 'success';
      if (status === 'REJECTED' || status === 'FAILED') return 'danger';
      return 'warning';
    }

    if (deposit.method === 'LGPay') {
      const status = deposit.lgpay?.last_status;
      if (status === 'SUCCESS') return 'success';
      if (status === 'FAILED') return 'danger';
      return 'warning';
    }
    
    switch(deposit.status) {
      case 1:
        return 'success';
      case 2:
        return 'danger';
      case 0:
      default:
        return 'warning';
    }
  };

  // Get status text
  const getStatusText = (deposit) => {
    if (deposit.method === 'Safeppay') {
      return deposit.safeppay?.last_status || 'APPROVED';
    }

    if (deposit.method === 'LGPay') {
      return deposit.lgpay?.last_status || 'APPROVED';
    }
    
    switch(deposit.status) {
      case 1:
        return 'Approved';
      case 2:
        return 'Rejected';
      case 0:
      default:
        return 'Pending';
    }
  };

  // Handle approve/reject action
  const handleAction = (deposit, type) => {
    setSelectedDeposit(deposit);
    setActionType(type);
    setNote('');
    setActionModalVisible(true);
  };

  // Submit approve/reject action
  const submitAction = async () => {
    try {
      const authToken = localStorage.getItem('authToken');
      const endpoint = `https://api.dmbossbusiness.com/api/v1/admin/deposit/${selectedDeposit._id}/${actionType}`;
      
      const requestOptions = {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        }
      };
      
      // For reject requests, add the note to the body
      if (actionType === 'reject') {
        requestOptions.body = JSON.stringify({ note });
      }
      
      const response = await fetch(endpoint, requestOptions);
      
      if (!response.ok) {
        throw new Error('Failed to process request');
      }
      
      const data = await response.json();
      if (data.success) {
        // Update the deposit status in the list
        const updatedDeposits = deposits.map(deposit => {
          if (deposit._id === selectedDeposit._id) {
            return {
              ...deposit,
              status: actionType === 'approve' ? 1 : 2
            };
          }
          return deposit;
        });
        
        setDeposits(updatedDeposits);
        setActionStatus({ 
          message: `Deposit request ${actionType === 'approve' ? 'approved' : 'rejected'} successfully`, 
          type: 'success' 
        });
        
        // Close modal after 2 seconds
        setTimeout(() => {
          setActionModalVisible(false);
          setActionStatus({ message: '', type: '' });
        }, 2000);
      } else {
        throw new Error(data.message || 'Failed to process request');
      }
    } catch (err) {
      setActionStatus({ message: err.message, type: 'danger' });
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
        <CSpinner color="info" />
      </div>
    );
  }

  return (
    <div>
      <h5 className="mb-0">Approved Deposit Requests</h5>
      {error && (
        <div className="alert alert-warning mt-3" role="alert">
          Error: {error}
          <button 
            type="button" 
            className="btn-close float-end" 
            onClick={() => setError(null)}
            aria-label="Close"
          ></button>
        </div>
      )}
      <CCard className='table-container mt-3'>
        <CCardHeader className='card-header'>
          <CRow className="align-items-center">
            <CCol md={4} className="d-flex align-items-center">
              <CButton className='bg-success text-white'>Approved Deposits</CButton>
            </CCol>
            <CCol md={4}>
              <CFormInput
                type="date"
                value={selectedDate}
                onChange={handleDateChange}
                style={{maxWidth: '200px', display: 'inline-block'}}
              />
            </CCol>
            <CCol md={4} className="text-end">
              <CFormInput
                type="text"
                placeholder="Search approved deposits..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{maxWidth: '300px', display: 'inline-block'}}
              />
            </CCol>
          </CRow>
        </CCardHeader>
       
        <CCardBody>
          <div className="table-responsive">
            <CTable 
              striped 
              bordered 
              hover 
              responsive 
              className='responsive-table'
            >
              <CTableHead>
                <CTableRow>
                  <CTableHeaderCell scope="col">
                    #
                  </CTableHeaderCell>
                  <CTableHeaderCell scope="col" onClick={() => handleSort('user')} className="sortable-header">
                    User Name {getSortIcon('user')}
                  </CTableHeaderCell>
                  <CTableHeaderCell scope="col" onClick={() => handleSort('mobile')} className="sortable-header">
                    Mobile No {getSortIcon('mobile')}
                  </CTableHeaderCell>
                  <CTableHeaderCell scope="col" onClick={() => handleSort('amount')} className="sortable-header">
                    Amount {getSortIcon('amount')}
                  </CTableHeaderCell>
                  <CTableHeaderCell scope="col" onClick={() => handleSort('method')} className="sortable-header">
                    Method {getSortIcon('method')}
                  </CTableHeaderCell>
                  <CTableHeaderCell scope="col" onClick={() => handleSort('merchant_id')} className="sortable-header">
                    Merchant ID {getSortIcon('merchant_id')}
                  </CTableHeaderCell>
                  <CTableHeaderCell scope="col" onClick={() => handleSort('order_id')} className="sortable-header">
                    Order ID {getSortIcon('order_id')}
                  </CTableHeaderCell>
                  <CTableHeaderCell scope="col" onClick={() => handleSort('transaction_id')} className="sortable-header">
                    Transaction ID {getSortIcon('transaction_id')}
                  </CTableHeaderCell>
                  <CTableHeaderCell scope="col" onClick={() => handleSort('created_at')} className="sortable-header">
                    Created At {getSortIcon('created_at')}
                  </CTableHeaderCell>
                  <CTableHeaderCell scope="col" onClick={() => handleSort('status')} className="sortable-header">
                    Status {getSortIcon('status')}
                  </CTableHeaderCell>
                  <CTableHeaderCell scope="col">
                    Action
                  </CTableHeaderCell>
                </CTableRow>
              </CTableHead>
              <CTableBody>
                {currentItems.length > 0 ? (
                  currentItems.map((deposit, index) => (
                    <CTableRow key={deposit._id}>
                      <CTableHeaderCell scope="row">{(currentPage - 1) * itemsPerPage + index + 1}</CTableHeaderCell>
                      <CTableDataCell style={{ wordWrap: 'break-word' }}>{deposit.user?.name || 'N/A'}</CTableDataCell>
                      <CTableDataCell style={{ wordWrap: 'break-word' }}>{deposit.mobile}</CTableDataCell>
                      <CTableDataCell style={{ wordWrap: 'break-word' }}>{deposit.amount}</CTableDataCell>
                      <CTableDataCell style={{ wordWrap: 'break-word' }}>{deposit.method}</CTableDataCell>
                      <CTableDataCell style={{ wordWrap: 'break-word' }}>{deposit.merchant_id}</CTableDataCell>
                      <CTableDataCell style={{ wordWrap: 'break-word' }}>{deposit.order_id}</CTableDataCell>
                      <CTableDataCell style={{ wordWrap: 'break-word' }}>{deposit.transaction_id}</CTableDataCell>
                      <CTableDataCell style={{ wordWrap: 'break-word' }}>{new Date(deposit.created_at).toLocaleString()}</CTableDataCell>
                      <CTableDataCell style={{ wordWrap: 'break-word' }}>
                        <CBadge color={getStatusBadge(deposit)}>
                          {getStatusText(deposit)}
                        </CBadge>
                      </CTableDataCell>
                      <CTableDataCell style={{ wordWrap: 'break-word' }}>
                        {isPendingManualDeposit(deposit) ? (
                          <div className="d-flex flex-wrap gap-1">
                            <CButton
                              color=""
                              size="sm"
                              style={{ color: 'white', fontSize: '12px', padding: '4px 8px' }}
                              onClick={() => handleAction(deposit, 'approve')}
                            >
                              <CIcon icon={cilCheckCircle} className='bg-success' /> 
                            </CButton>
                            <CButton
                              color=""
                              size="sm"
                              style={{ color: 'white', fontSize: '12px', padding: '4px 8px' }}
                              onClick={() => handleAction(deposit, 'reject')}
                            >
                              <CIcon icon={cilXCircle} className='bg-danger'/>
                            </CButton>
                          </div>
                        ) : (
                          <span className="text-muted">Action Taken</span>
                        )}
                      </CTableDataCell>
                    </CTableRow>
                  ))
                ) : (
                  <CTableRow>
                    <CTableDataCell colSpan="11" className="text-center">
                      No approved deposit requests found for {selectedDate}
                    </CTableDataCell>
                  </CTableRow>
                )}
              </CTableBody>
            </CTable>
          </div>
          
          {/* Pagination */}
          {filteredDeposits.length > itemsPerPage && (
            <CPagination align="end" className="mt-3">
              <CPaginationItem 
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
              >
                Previous
              </CPaginationItem>
              
              {getPageNumbers().map(page => (
                <CPaginationItem
                  key={page}
                  active={page === currentPage}
                  onClick={() => handlePageChange(page)}
                >
                  {page}
                </CPaginationItem>
              ))}
              
              <CPaginationItem 
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
              >
                Next
              </CPaginationItem>
            </CPagination>
          )}
        </CCardBody>
      </CCard>

      {/* Action Modal */}
      <CModal visible={actionModalVisible} onClose={() => setActionModalVisible(false)}>
        <CModalHeader>
          <CModalTitle>
            {actionType === 'approve' ? 'Approve' : 'Reject'} Deposit Request
          </CModalTitle>
        </CModalHeader>
        <CModalBody>
          {actionStatus.message && (
            <CAlert color={actionStatus.type}>
              {actionStatus.message}
            </CAlert>
          )}
          {actionType === 'reject' && !actionStatus.message && (
            <div className="mb-3">
              <label htmlFor="note" className="form-label">Note (Required)</label>
              <CFormTextarea
                id="note"
                rows="3"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                required
                placeholder="Enter reason for rejection"
              />
            </div>
          )}
          {actionType === 'approve' && !actionStatus.message && (
            <p>Are you sure you want to approve this deposit request?</p>
          )}
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={() => setActionModalVisible(false)}>
            Cancel
          </CButton>
          {!actionStatus.message && (
            <CButton 
              color={actionType === 'approve' ? 'success' : 'danger'} 
              onClick={submitAction}
              disabled={actionType === 'reject' && !note.trim()}
            >
              {actionType === 'approve' ? 'Approve' : 'Reject'}
            </CButton>
          )}
        </CModalFooter>
      </CModal>
    </div>
  );
};

export default ApprovedDepositRequests;