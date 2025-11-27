import '../../css/table.css';
import React, { useState, useEffect } from 'react';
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
  CButton,
  CModal,
  CModalHeader,
  CModalTitle,
  CModalBody,
  CModalFooter,
  CBadge,
  CSpinner,
  CPagination,
  CPaginationItem,
  CFormInput,
  CCol,
  CRow
} from '@coreui/react';
import CIcon from '@coreui/icons-react';
import { cilChevronLeft, cilChevronRight, cilZoom } from '@coreui/icons';

const ApprovedWithdrawRequests = () => {
  const [approvedWithdrawals, setApprovedWithdrawals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedWithdrawal, setSelectedWithdrawal] = useState(null);
  const [detailsModalVisible, setDetailsModalVisible] = useState(false);
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);

  // Date filter state
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  // Fetch withdrawals from API with date filter
  useEffect(() => {
    fetchWithdrawals();
  }, [selectedDate]);

  // Notify AppHeader about date change to update the count
  useEffect(() => {
    window.dispatchEvent(new CustomEvent('dateFilterChange', {
      detail: selectedDate
    }));
  }, [selectedDate]);

  const fetchWithdrawals = async () => {
    try {
      setLoading(true);
      const authToken = localStorage.getItem('authToken');
      const response = await fetch(`https://api.dmbossbusiness.com/api/v1/admin/withdraw?date=${selectedDate}`, {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });
      
      if (!response.ok) {
        throw new Error('Failed to fetch withdrawals');
      }
      
      const data = await response.json();
      if (data.success) {
        // Filter only approved withdrawals (status = 1)
        const approvedData = data.data.filter(withdrawal => withdrawal.status === 1);
        setApprovedWithdrawals(approvedData);
      } else {
        throw new Error(data.msg || 'Failed to fetch withdrawals');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Handle date change
  const handleDateChange = (e) => {
    setSelectedDate(e.target.value);
    setCurrentPage(1); // Reset to first page when date changes
  };

  // Get provider information
  const getProvider = (withdrawal) => {
    // Check payoutProvider first
    if (withdrawal.payoutProvider) {
      return withdrawal.payoutProvider;
    }
    // Check payout.provider
    if (withdrawal.payout?.provider) {
      return withdrawal.payout.provider;
    }
    // Check if it's manual based on mode
    if (withdrawal.mode && !withdrawal.payoutProvider && !withdrawal.payout?.provider) {
      return 'manual';
    }
    return 'N/A';
  };

  // Get provider badge color
  const getProviderBadgeColor = (provider) => {
    const providerLower = provider.toLowerCase();
    if (providerLower === 'manual') {
      return 'warning';
    } else if (providerLower === 'finixpay' || providerLower === 'safepay') {
      return 'primary';
    } else {
      return 'secondary';
    }
  };

  // Get transaction ID based on payment method
  const getTransactionId = (withdrawal) => {
    if (withdrawal.payoutGatewayId) {
      return withdrawal.payoutGatewayId; // For SafePPay
    } else if (withdrawal.payoutOrderId) {
      return withdrawal.payoutOrderId; // For FinixPay
    } else if (withdrawal.payoutProvider) {
      return withdrawal.payoutProvider; // For manual
    } else if (withdrawal.payout?.transaction_id) {
      return withdrawal.payout.transaction_id;
    } else if (withdrawal.payout?.reference_id) {
      return withdrawal.payout.reference_id;
    }
    return null;
  };

  // Format date with time
  const formatDateTime = (dateString) => {
    return new Date(dateString).toLocaleString('en-IN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  // Format provider name for better display
  const formatProviderName = (provider) => {
    if (!provider) return 'N/A';
    
    const providerMap = {
      'finixpay': 'FinixPay',
      'safepay': 'SafePay',
      'manual': 'Manual',
      'manualbank': 'Manual Bank',
      'manualupi': 'Manual UPI'
    };
    
    return providerMap[provider.toLowerCase()] || 
           provider.charAt(0).toUpperCase() + provider.slice(1);
  };

  // Pagination logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = approvedWithdrawals.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(approvedWithdrawals.length / itemsPerPage);

  // Change page
  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  // Handle view details
  const handleViewDetails = (withdrawal) => {
    setSelectedWithdrawal(withdrawal);
    setDetailsModalVisible(true);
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
      <h4>Approved Withdrawal Requests</h4>
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}
      <CCard>
        <CCardHeader className="d-flex justify-content-between align-items-center">
          <button className='table-button'>Approved Withdrawals</button>
          <div className="d-flex align-items-center justify-content-end">
            <CFormInput
              type="date"
              value={selectedDate}
              onChange={handleDateChange}
              style={{ maxWidth: '200px' }}
            />
          </div>
        </CCardHeader>
        <CCardBody>
          <CTable striped bordered hover responsive>
            <CTableHead>
              <CTableRow>
                <CTableHeaderCell scope="col">#</CTableHeaderCell>
                <CTableHeaderCell scope="col">User Name</CTableHeaderCell>
                <CTableHeaderCell scope="col">User Mobile</CTableHeaderCell>
                <CTableHeaderCell scope="col">Mode</CTableHeaderCell>
                <CTableHeaderCell scope="col">Amount</CTableHeaderCell>
                <CTableHeaderCell scope="col">Provider</CTableHeaderCell>
                <CTableHeaderCell scope="col">Date & Time</CTableHeaderCell>
                <CTableHeaderCell scope="col">Transaction ID</CTableHeaderCell>
                <CTableHeaderCell scope="col">Status</CTableHeaderCell>
                <CTableHeaderCell scope="col">Note</CTableHeaderCell>
                <CTableHeaderCell scope="col" className="text-end">View</CTableHeaderCell>
              </CTableRow>
            </CTableHead>
            <CTableBody>
              {currentItems.length > 0 ? (
                currentItems.map((withdrawal, index) => {
                  const transactionId = getTransactionId(withdrawal);
                  const provider = getProvider(withdrawal);
                  const formattedProvider = formatProviderName(provider);
                  const badgeColor = getProviderBadgeColor(provider);
                  
                  return (
                    <CTableRow key={withdrawal._id}>
                      <CTableHeaderCell scope="row">{indexOfFirstItem + index + 1}</CTableHeaderCell>
                      <CTableDataCell>{withdrawal.details?.name || 'N/A'}</CTableDataCell>
                      <CTableDataCell>{withdrawal.userMobile}</CTableDataCell>
                      <CTableDataCell>{withdrawal.mode}</CTableDataCell>
                      <CTableDataCell>{withdrawal.amount}</CTableDataCell>
                      <CTableDataCell>
                        <CBadge color={badgeColor}>
                          {formattedProvider}
                        </CBadge>
                      </CTableDataCell>
                      <CTableDataCell>{formatDateTime(withdrawal.createdAt)}</CTableDataCell>
                      <CTableDataCell>
                        {transactionId ? (
                          <span className="text-primary" style={{ fontSize: '0.85rem', fontFamily: 'monospace' }}>
                            {transactionId}
                          </span>
                        ) : (
                          <span className="text-muted">-</span>
                        )}
                      </CTableDataCell>
                      <CTableDataCell>
                        <CBadge color="success">
                          Approved
                        </CBadge>
                      </CTableDataCell>
                      <CTableDataCell>
                        {withdrawal.note ? (
                          <span className="text-success">{withdrawal.note}</span>
                        ) : (
                          <span className="text-muted">-</span>
                        )}
                      </CTableDataCell>
                      <CTableDataCell className="text-end">
                        <CButton 
                          color="info" 
                          className='text-white' 
                          size="sm"
                          onClick={() => handleViewDetails(withdrawal)}
                        >
                          <CIcon icon={cilZoom} /> View
                        </CButton>
                      </CTableDataCell>
                    </CTableRow>
                  );
                })
              ) : (
                <CTableRow>
                  <CTableDataCell colSpan="11" className="text-center">
                    No approved withdrawal requests found for {selectedDate}
                  </CTableDataCell>
                </CTableRow>
              )}
            </CTableBody>
          </CTable>
          
          {/* Pagination */}
          {approvedWithdrawals.length > itemsPerPage && (
            <CPagination align="end" className="mt-2">
              <CPaginationItem 
                disabled={currentPage === 1}
                onClick={() => paginate(currentPage - 1)}
              >
                Previous
              </CPaginationItem>
              
              {(() => {
                const pageNumbers = [];
                const maxVisiblePages = 5;
                let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
                const endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
                
                if (endPage - startPage + 1 < maxVisiblePages) {
                  startPage = Math.max(1, endPage - maxVisiblePages + 1);
                }
                
                for (let i = startPage; i <= endPage; i++) {
                  pageNumbers.push(
                    <CPaginationItem
                      key={i}
                      active={i === currentPage}
                      onClick={() => paginate(i)}
                    >
                      {i}
                    </CPaginationItem>
                  );
                }
                
                return pageNumbers;
              })()}
              
              <CPaginationItem 
                disabled={currentPage === totalPages}
                onClick={() => paginate(currentPage + 1)}
              >
                Next
              </CPaginationItem>
            </CPagination>
          )}
        </CCardBody>
      </CCard>

      {/* Details Modal */}
      <CModal 
        visible={detailsModalVisible} 
        onClose={() => setDetailsModalVisible(false)}
        size="lg"
      >
        <CModalHeader>
          <CModalTitle>Approved Withdrawal Request Details</CModalTitle>
        </CModalHeader>
        <CModalBody>
          {selectedWithdrawal && (
            <div className="row">
              <div className="col-md-6">
                <table className="table table-striped">
                  <tbody>
                    <tr>
                      <th>User Name</th>
                      <td>{selectedWithdrawal.details?.name || 'N/A'}</td>
                    </tr>
                    <tr>
                      <th>User Mobile</th>
                      <td>{selectedWithdrawal.userMobile}</td>
                    </tr>
                    <tr>
                      <th>Amount</th>
                      <td>{selectedWithdrawal.amount}</td>
                    </tr>
                    <tr>
                      <th>Mode</th>
                      <td>{selectedWithdrawal.mode}</td>
                    </tr>
                    <tr>
                      <th>Provider</th>
                      <td>
                        <span className={`badge bg-${getProviderBadgeColor(getProvider(selectedWithdrawal))}`}>
                          {formatProviderName(getProvider(selectedWithdrawal))}
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <th>Date & Time</th>
                      <td>{formatDateTime(selectedWithdrawal.createdAt)}</td>
                    </tr>
                    <tr>
                      <th>Transaction ID</th>
                      <td>
                        {getTransactionId(selectedWithdrawal) ? (
                          <span className="text-primary" style={{ fontFamily: 'monospace' }}>
                            {getTransactionId(selectedWithdrawal)}
                          </span>
                        ) : (
                          <span className="text-muted">Not available</span>
                        )}
                      </td>
                    </tr>
                    <tr>
                      <th>Status</th>
                      <td>
                        <span className="badge bg-success">Approved</span>
                      </td>
                    </tr>
                    {selectedWithdrawal.note && (
                      <tr>
                        <th>Note</th>
                        <td className="text-success">{selectedWithdrawal.note}</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
              
              <div className="col-md-6">
                {selectedWithdrawal.details && (
                  <table className="table table-striped">
                    <tbody>
                      <tr>
                        <th colSpan="2" className="text-center">
                          Payment Details
                        </th>
                      </tr>
                      {selectedWithdrawal.details.name && (
                        <tr>
                          <th>Account Name</th>
                          <td>{selectedWithdrawal.details.name}</td>
                        </tr>
                      )}
                      {selectedWithdrawal.details.acno && (
                        <tr>
                          <th>Account Number</th>
                          <td>{selectedWithdrawal.details.acno}</td>
                        </tr>
                      )}
                      {selectedWithdrawal.details.ifsc && (
                        <tr>
                          <th>IFSC Code</th>
                          <td>{selectedWithdrawal.details.ifsc}</td>
                        </tr>
                      )}
                      {selectedWithdrawal.details.bank && (
                        <tr>
                          <th>Bank Name</th>
                          <td>{selectedWithdrawal.details.bank}</td>
                        </tr>
                      )}
                      {selectedWithdrawal.details.upi && (
                        <tr>
                          <th>UPI ID</th>
                          <td>{selectedWithdrawal.details.upi}</td>
                        </tr>
                      )}
                      {selectedWithdrawal.details.phonepe && (
                        <tr>
                          <th>PhonePe</th>
                          <td>{selectedWithdrawal.details.phonepe}</td>
                        </tr>
                      )}
                      {selectedWithdrawal.details.paytm && (
                        <tr>
                          <th>PayTM</th>
                          <td>{selectedWithdrawal.details.paytm}</td>
                        </tr>
                      )}
                      {selectedWithdrawal.details.gpay && (
                        <tr>
                          <th>Google Pay</th>
                          <td>{selectedWithdrawal.details.gpay}</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          )}
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={() => setDetailsModalVisible(false)}>
            Close
          </CButton>
        </CModalFooter>
      </CModal>
    </div>
  );
};

export default ApprovedWithdrawRequests;