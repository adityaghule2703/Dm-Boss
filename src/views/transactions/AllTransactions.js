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
  CFormInput,
  CPagination,
  CPaginationItem,
  CSpinner,
  CAlert,
  CBadge,
  CCol,
  CRow
} from '@coreui/react';
import CIcon from '@coreui/icons-react';
import { cilReload, cilMagnifyingGlass } from '@coreui/icons';

const AllTransactions = () => {
  const [apiData, setApiData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [activeTable, setActiveTable] = useState('financial'); // 'financial' or 'bet'
  const itemsPerPage = 10;

  useEffect(() => {
    fetchTransactionData();
  }, []);

  const fetchTransactionData = async () => {
    setLoading(true);
    setError('');
    
    try {
      const authToken = localStorage.getItem('authToken');
      
      const response = await fetch('https://api.dmbossbusiness.com/api/v1/admin/finance/transactions/all', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        }
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      if (data.success === 1) {
        setApiData(data);
        console.log(data);
        
      } else {
        throw new Error('API returned unsuccessful response');
      }
    } catch (err) {
      setError(err.message || 'An error occurred while fetching data');
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = () => {
    fetchTransactionData();
  };

  const formatAmount = (amount) => {
    return `₹${amount?.toLocaleString() || '0'}`;
  };

  const getTransactionStatusBadge = (status) => {
    switch(status) {
      case 'Approved':
        return 'success';
      case 'Rejected':
        return 'danger';
      case 'Pending':
        return 'warning';
      default:
        return 'secondary';
    }
  };

  const getTransactionTypeBadge = (type) => {
    switch(type) {
      case 'deposit':
        return 'success';
      case 'withdraw':
        return 'info';
      default:
        return 'secondary';
    }
  };

  const getSessionBadge = (session) => {
    switch(session) {
      case 'OPEN':
        return 'info';
      case 'CLOSE':
        return 'primary';
      default:
        return 'secondary';
    }
  };

  // Filter transactions based on search term
  const getFilteredTransactions = () => {
    if (!apiData) return [];
    
    const transactions = activeTable === 'financial' 
      ? apiData.financialTransactions.transactions 
      : apiData.betTransactions.transactions;
    
    return transactions.filter(transaction =>
      Object.values(transaction).some(value =>
        value && value.toString().toLowerCase().includes(searchTerm.toLowerCase())
      )
    );
  };

  const filteredTransactions = getFilteredTransactions();
  const totalPages = Math.ceil(filteredTransactions.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedTransactions = filteredTransactions.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  if (loading) {
    return (
      <div className="text-center p-4">
        <CSpinner />
        <p className="mt-2">Loading transactions...</p>
      </div>
    );
  }

  return (
    <div className="container-fluid py-1">
      <div className="d-flex justify-content-between align-items-center mb-2">
        <h5>Transaction Management</h5>
        <CButton 
          color="primary" 
          onClick={handleRefresh}
          disabled={loading}
        >
          <CIcon icon={cilReload} className="me-1" />
          Refresh
        </CButton>
      </div>
      
      {error && (
        <CAlert color="danger" className="mb-4">
          {error}
        </CAlert>
      )}
      
      
      
      <CCard className='table-container'>
        <CRow className="mb-3 mt-3">
        <CCol md={6}>
          <div className="d-flex ms-3">
            <CButton 
              color={activeTable === 'financial' ? 'primary' : 'secondary'} 
              className="me-2"
              onClick={() => {
                setActiveTable('financial');
                setCurrentPage(1);
              }}
            >
              Financial Transactions
            </CButton>
            <CButton 
              color={activeTable === 'bet' ? 'primary' : 'secondary'} 
              onClick={() => {
                setActiveTable('bet');
                setCurrentPage(1);
              }}
            >
              Bet Transactions
            </CButton>
          </div>
        </CCol>
        <CCol md={6}>
          <div className="d-flex justify-content-end me-3">
            <div className="position-relative">
              <CIcon icon={cilMagnifyingGlass} className="position-absolute top-50 start-0 translate-middle-y ms-2 text-muted" />
              <CFormInput
                type="text"
                placeholder="Search transactions..."
                style={{maxWidth: '300px', paddingLeft: '30px'}}
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
              />
            </div>
          </div>
        </CCol>
      </CRow>
        <CCardHeader className='card-header'>
          <strong>
            {activeTable === 'financial' ? 'Financial Transactions' : 'Bet Transactions'}
          </strong>
          <span className="ms-2 text-muted">
            (Showing {paginatedTransactions.length} of {filteredTransactions.length} transactions)
          </span>
        </CCardHeader>
        
        <CCardBody>
          {filteredTransactions.length === 0 && !loading ? (
            <CAlert color="info" className="text-center">
              No transactions found
            </CAlert>
          ) : (
            <>
              {activeTable === 'financial' ? (
                <CTable striped bordered hover responsive className='responsive-table'>
                  <CTableHead>
                    <CTableRow>
                      <CTableHeaderCell>#</CTableHeaderCell>
                      <CTableHeaderCell>Username</CTableHeaderCell>
                      <CTableHeaderCell>Mobile</CTableHeaderCell>
                      <CTableHeaderCell>Type</CTableHeaderCell>
                      <CTableHeaderCell>Amount</CTableHeaderCell>
                      <CTableHeaderCell>Status</CTableHeaderCell>
                      <CTableHeaderCell>Date & Time</CTableHeaderCell>
                      <CTableHeaderCell>Narration</CTableHeaderCell>
                    </CTableRow>
                  </CTableHead>
                  <CTableBody>
                    {paginatedTransactions.map((transaction, index) => (
                      <CTableRow key={`financial-${transaction._id}-${index}`}>
                        <CTableHeaderCell scope="row">{startIndex + index + 1}</CTableHeaderCell>
                        <CTableDataCell>{transaction.userName}</CTableDataCell>
                        <CTableDataCell>{transaction.userMobile}</CTableDataCell>
                        <CTableDataCell>
                          <CBadge color={getTransactionTypeBadge(transaction.type)}>
                            {transaction.type}
                          </CBadge>
                        </CTableDataCell>
                        <CTableDataCell>{formatAmount(transaction.amount)}</CTableDataCell>
                        <CTableDataCell>
                          <CBadge color={getTransactionStatusBadge(transaction.status)}>
                            {transaction.status}
                          </CBadge>
                        </CTableDataCell>
                        <CTableDataCell>{transaction.date} {transaction.time}</CTableDataCell>
                        <CTableDataCell>{transaction.narration}</CTableDataCell>
                      </CTableRow>
                    ))}
                  </CTableBody>
                </CTable>
              ) : (
                <CTable striped bordered hover responsive className='responsive-table'>
                  <CTableHead>
                    <CTableRow>
                      <CTableHeaderCell>#</CTableHeaderCell>
                      <CTableHeaderCell>Username</CTableHeaderCell>
                      <CTableHeaderCell>Mobile</CTableHeaderCell>
                      <CTableHeaderCell>Game Type</CTableHeaderCell>
                      <CTableHeaderCell>Number</CTableHeaderCell>
                      <CTableHeaderCell>Amount</CTableHeaderCell>
                      <CTableHeaderCell>Market</CTableHeaderCell>
                      <CTableHeaderCell>Session</CTableHeaderCell>
                      <CTableHeaderCell>Date</CTableHeaderCell>
                    </CTableRow>
                  </CTableHead>
                  <CTableBody>
                    {paginatedTransactions.map((transaction, index) => (
                      <CTableRow key={`bet-${transaction._id}-${index}`}>
                        <CTableHeaderCell scope="row">{startIndex + index + 1}</CTableHeaderCell>
                        <CTableDataCell>{transaction.userName}</CTableDataCell>
                        <CTableDataCell>{transaction.userMobile}</CTableDataCell>
                        <CTableDataCell>{transaction.gameType}</CTableDataCell>
                        <CTableDataCell>{transaction.number}</CTableDataCell>
                        <CTableDataCell>{formatAmount(transaction.amount)}</CTableDataCell>
                        <CTableDataCell>{transaction.market}</CTableDataCell>
                        <CTableDataCell>
                          <CBadge color={getSessionBadge(transaction.session)}>
                            {transaction.session}
                          </CBadge>
                        </CTableDataCell>
                        <CTableDataCell>{transaction.date}</CTableDataCell>
                      </CTableRow>
                    ))}
                  </CTableBody>
                </CTable>
              )}
              
              {totalPages > 1 && (
                <div className="d-flex justify-content-end mt-3">
                  <CPagination>
                    <CPaginationItem 
                      disabled={currentPage === 1}
                      onClick={() => handlePageChange(currentPage - 1)}
                    >
                      Previous
                    </CPaginationItem>
                    {[...Array(totalPages)].map((_, i) => (
                      <CPaginationItem
                        key={i}
                        active={i + 1 === currentPage}
                        onClick={() => handlePageChange(i + 1)}
                      >
                        {i + 1}
                      </CPaginationItem>
                    ))}
                    <CPaginationItem 
                      disabled={currentPage === totalPages}
                      onClick={() => handlePageChange(currentPage + 1)}
                    >
                      Next
                    </CPaginationItem>
                  </CPagination>
                </div>
              )}
            </>
          )}
        </CCardBody>
      </CCard>
    </div>
  );
};

export default AllTransactions;