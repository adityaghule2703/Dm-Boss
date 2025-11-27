import '../../css/table.css';
import React, { useState, useEffect, useRef } from 'react';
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
  CForm,
  CFormInput,
  CBadge,
  CSpinner,
  CAlert,
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
  CModal,
  CModalHeader,
  CModalTitle,
  CModalBody,
  CModalFooter,
  CFormTextarea,
  CInputGroup,
  CInputGroupText,
  CFormSelect
} from '@coreui/react';
import CIcon from '@coreui/icons-react';
import { 
  cilArrowTop, 
  cilArrowBottom, 
  cilCopy, 
  cilPrint, 
  cilDescription, 
  cilSpreadsheet, 
  cilCheckCircle, 
  cilXCircle,
  cilTrash,
  cilCalendar
} from '@coreui/icons';
import { exportToExcel } from '../excel/excelExport';
import { exportDepositToPDF, depositHeaders as pdfHeaders } from '../pdf/depositePdf';

const DepositeReport = () => {
  const [deposits, setDeposits] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' });
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedDeposit, setSelectedDeposit] = useState(null);
  const [actionType, setActionType] = useState('');
  const [note, setNote] = useState('');
  const [actionModalVisible, setActionModalVisible] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);
  const [statusFilter, setStatusFilter] = useState('all');
  const itemsPerPage = 10;
  const tableRef = useRef(null);

  // Delete modal states
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [deleteFormData, setDeleteFormData] = useState({
    fromDate: '',
    toDate: '',
    status: '0' // Default to pending
  });
  const [success, setSuccess] = useState('');

  // Define headers for Excel export
  const depositHeaders = [
    { header: 'ID', key: 'id', width: 10 },
    { header: 'Username', key: 'username', width: 20 },
    { header: 'Mobile No', key: 'mobileNo', width: 15 },
    { header: 'Amount', key: 'amount', width: 15 },
    { header: 'Method', key: 'method', width: 15 },
    { header: 'Transaction ID', key: 'transactionId', width: 20 },
    { header: 'Order ID', key: 'orderId', width: 20 },
    { header: 'Created At', key: 'createdAt', width: 20 },
    { header: 'Status', key: 'status', width: 15 },
    { header: 'Rejection Note', key: 'rejectionNote', width: 25 }
  ];

  // Helper function to get transaction ID based on payment method
  const getTransactionId = (deposit) => {
    if (deposit.method === 'LGPay') {
      return deposit.lgpay?.order_sn || deposit.transaction_id || '';
    }
    return deposit.transaction_id || 'N/A';
  };

  // Helper function to get order ID based on payment method
  const getOrderId = (deposit) => {
    if (deposit.method === 'LGPay') {
      return deposit.lgpay?.order_sn || 'N/A';
    }
    if (deposit.method === 'Norapay' && deposit.norapay) {
      return deposit.norapay.orderid || 'N/A';
    } else if (deposit.method === 'Finixpay' && deposit.finixpay) {
      return deposit.finixpay.orderid || 'N/A';
    } else if (deposit.method === 'Safeppay' && deposit.safeppay) {
      return deposit.safeppay.orderid || 'N/A';
    }
    return 'N/A';
  };

  // Fetch users from API
  const fetchUsers = async () => {
    try {
      const authToken = localStorage.getItem('authToken');
      
      if (!authToken) {
        throw new Error('Authentication token not found');
      }

      const response = await fetch('https://api.dmbossbusiness.com/api/v1/admin/users', {
        headers: {
          'Authorization': `Bearer ${authToken}`,
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      if (data.success) {
        setUsers(data.data);
        return data.data;
      } else {
        throw new Error(data.message || 'Failed to fetch users');
      }
    } catch (err) {
      console.error('Error fetching users:', err);
      setError(`Error fetching users: ${err.message}`);
      return [];
    }
  };

  // Determine status for non-MANUAL methods
  const getNonManualStatus = (deposit) => {
    // For Norapay
    if (deposit.method === 'Norapay' && deposit.norapay) {
      if (deposit.norapay.last_status === 'APPROVED' || deposit.norapay.last_status === 'SUCCESS') {
        return 'Approved';
      } else if (deposit.norapay.last_status === 'REJECTED' || deposit.norapay.last_status === 'FAILED') {
        return 'Rejected';
      }
      return 'Pending';
    }
    
    // For Finixpay
    if (deposit.method === 'Finixpay' && deposit.finixpay) {
      if (deposit.finixpay.last_status === 'APPROVED' || deposit.finixpay.last_status === 'SUCCESS') {
        return 'Approved';
      } else if (deposit.finixpay.last_status === 'REJECTED' || deposit.finixpay.last_status === 'FAILED') {
        return 'Rejected';
      }
      return 'Pending';
    }
    
    // For Safeppay
    if (deposit.method === 'Safeppay' && deposit.safeppay) {
      if (deposit.safeppay.last_status === 'APPROVED' || deposit.safeppay.last_status === 'SUCCESS') {
        return 'Approved';
      } else if (deposit.safeppay.last_status === 'REJECTED' || deposit.safeppay.last_status === 'FAILED') {
        return 'Rejected';
      }
      return 'Pending';
    }

    // For LGPay
    if (deposit.method === 'LGPay' && deposit.lgpay) {
      if (deposit.lgpay.last_status === 'SUCCESS') {
        return 'Approved';
      } else if (deposit.lgpay.last_status === 'FAILED') {
        return 'Rejected';
      }
      return 'Pending';
    }
    
    // Default for other non-MANUAL methods
    if (deposit.status === 1) return 'Approved';
    if (deposit.status === 2) return 'Rejected';
    return 'Pending';
  };

  // Fetch deposits from API
  const fetchDeposits = async (userList) => {
    try {
      const authToken = localStorage.getItem('authToken');
      
      if (!authToken) {
        throw new Error('Authentication token not found');
      }

      const response = await fetch('https://api.dmbossbusiness.com/api/v1/admin/deposit', {
        headers: {
          'Authorization': `Bearer ${authToken}`,
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      if (data.success) {
        // Filter deposits based on requirements
        const filteredDeposits = data.deposits.filter(deposit => {
          // For MANUAL method, show all statuses
          if (deposit.method === 'MANUAL') {
            return true;
          }
          
          // For Norapay, Finixpay, Safeppay, LGPay - show only Approved status
          const status = getNonManualStatus(deposit);
          return status === 'Approved';
        });

        // Transform API data to match our table structure
        const transformedData = filteredDeposits.map((deposit, index) => {
          // Find user by mobile number
          const user = userList.find(u => u.mobile === deposit.mobile);
          
          // Determine status text
          let statusText = 'Pending';
          if (deposit.method === 'MANUAL') {
            // For MANUAL method, use the status field directly
            if (deposit.status === 1) statusText = 'Approved';
            if (deposit.status === 2) statusText = 'Rejected';
          } else {
            // For non-MANUAL methods, use our status determination function
            statusText = getNonManualStatus(deposit);
          }
          
          return {
            id: index + 1,
            _id: deposit._id,
            username: user ? user.name : 'Unknown User',
            mobileNo: deposit.mobile,
            amount: deposit.amount,
            method: deposit.method,
            transactionId: getTransactionId(deposit),
            orderId: getOrderId(deposit),
            createdAt: new Date(deposit.created_at).toLocaleString(),
            status: statusText,
            originalStatus: deposit.status,
            rejectionNote: deposit.rejection_note || 'N/A',
            // Store the raw deposit data for reference
            rawData: deposit
          };
        });
        
        setDeposits(transformedData);
      } else {
        throw new Error(data.message || 'Failed to fetch deposits');
      }
    } catch (err) {
      setError(err.message);
      console.error('Error fetching deposits:', err);
    } finally {
      setLoading(false);
    }
  };

  // Fetch data on component mount
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const userList = await fetchUsers();
        await fetchDeposits(userList);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Handle delete by date range and status
  const handleDeleteByDate = async () => {
    if (!deleteFormData.fromDate || !deleteFormData.toDate) {
      setError('Please select both from and to dates');
      return;
    }

    try {
      setDeleteLoading(true);
      setError('');
      setSuccess('');
      
      const authToken = localStorage.getItem('authToken');
      const { fromDate, toDate, status } = deleteFormData;
      
      const response = await fetch(
        `https://api.dmbossbusiness.com/api/v1/admin/deposit/delete-by-date?fromDate=${fromDate}&toDate=${toDate}&status=${status}`,
        {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${authToken}`
          }
        }
      );
      
      if (!response.ok) {
        throw new Error('Failed to delete deposits');
      }
      
      const data = await response.json();
      if (data.success) {
        // Refresh the deposits list
        const userList = await fetchUsers();
        await fetchDeposits(userList);
        
        setDeleteModalVisible(false);
        setDeleteFormData({
          fromDate: '',
          toDate: '',
          status: '0'
        });
        setSuccess(`Successfully deleted ${data.deletedCount} ${getStatusText(parseInt(status))} deposit requests`);
      } else {
        throw new Error(data.message || 'Failed to delete deposits');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setDeleteLoading(false);
    }
  };

  // Get status text for display
  const getStatusText = (status) => {
    switch(status) {
      case 1:
        return 'approved';
      case 2:
        return 'rejected';
      case 0:
      default:
        return 'pending';
    }
  };

  // Handle delete form input changes
  const handleDeleteInputChange = (field, value) => {
    setDeleteFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Open delete modal
  const openDeleteModal = () => {
    setDeleteModalVisible(true);
    setError('');
    setSuccess('');
  };

  // Handle sorting
  const handleSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });

    const sortedDeposits = [...deposits].sort((a, b) => {
      // Handle numeric sorting for amount and id
      if (key === 'amount' || key === 'id') {
        return direction === 'ascending' ? a[key] - b[key] : b[key] - a[key];
      }
      
      // Handle string sorting for other fields
      if (a[key] < b[key]) {
        return direction === 'ascending' ? -1 : 1;
      }
      if (a[key] > b[key]) {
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

  // Filter deposits based on search term and status
  const filteredDeposits = deposits.filter(deposit => {
    // Apply status filter
    if (statusFilter !== 'all' && deposit.status !== statusFilter) {
      return false;
    }
    
    // Apply search term filter
    return Object.values(deposit).some(value =>
      value && value.toString().toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  // Function to copy table data to clipboard
  const handleCopyTableData = () => {
    try {
      // Get all table rows (excluding the header)
      const rows = Array.from(tableRef.current.querySelectorAll('tbody tr'));
      
      // Extract text from each cell
      const tableData = rows.map(row => {
        const cells = Array.from(row.querySelectorAll('td, th'));
        return cells.map(cell => cell.textContent.trim()).join('\t');
      }).join('\n');
      
      // Add headers
      const headerCells = Array.from(tableRef.current.querySelectorAll('thead th'));
      const headerRow = headerCells.map(cell => cell.textContent.trim()).join('\t');
      
      // Combine header and data
      const fullTableData = `${headerRow}\n${tableData}`;
      
      // Copy to clipboard
      navigator.clipboard.writeText(fullTableData)
        .then(() => {
          alert('Table data copied to clipboard!');
        })
        .catch(err => {
          console.error('Failed to copy: ', err);
          alert('Failed to copy table data');
        });
    } catch (error) {
      console.error('Error copying table data: ', error);
      alert('Error copying table data');
    }
  };

  // Handle Excel export
  const handleExportExcel = () => {
    const success = exportToExcel(
      filteredDeposits, 
      depositHeaders, 
      'deposit-report'
    );
    
    if (success) {
      console.log('Excel export successful');
    }
  };

  // Handle PDF export
  const handleExportPDF = () => {
    exportDepositToPDF(
      filteredDeposits, 
      pdfHeaders, 
      'deposit-report', 
      'Deposit Report'
    );
  };

  // Handle print
  const handlePrint = () => {
    window.print();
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
      setActionLoading(true);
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
        // Update local state with action taken
        const updatedDeposits = deposits.map(deposit =>
          deposit._id === selectedDeposit._id
            ? { 
                ...deposit, 
                status: actionType === 'approve' ? 'Approved' : 'Rejected',
                rejectionNote: actionType === 'reject' ? note : 'N/A'
              }
            : deposit
        );
        
        setDeposits(updatedDeposits);
        setActionModalVisible(false);
      } else {
        throw new Error(data.message || 'Failed to process request');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setActionLoading(false);
    }
  };

  // Pagination logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredDeposits.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredDeposits.length / itemsPerPage);

  // Get status badge color
  const getStatusBadge = (status) => {
    switch(status) {
      case 'Approved':
        return 'success';
      case 'Rejected':
        return 'danger';
      case 'Pending':
      default:
        return 'warning';
    }
  };

  // Check if action buttons should be shown
  const shouldShowActionButtons = (deposit) => {
    // Only show action buttons for pending deposits of manual methods
    return deposit.status === 'Pending' && deposit.method === 'MANUAL';
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
        <CSpinner color="primary" size="lg" />
      </div>
    );
  }

  if (error) {
    return (
      <CAlert color="danger">
        Error: {error}. Please check your authentication token and try again.
      </CAlert>
    );
  }

  return (
    <div>
      <h5 className="mb-0">Deposit Report</h5>
      
      {/* Success and Error Alerts */}
      {error && (
        <CAlert color="danger" className="mb-3">
          {error}
        </CAlert>
      )}
      {success && (
        <CAlert color="success" className="mb-3">
          {success}
        </CAlert>
      )}
      
      <CCard className='table-container'>
        <CCardHeader className='card-header'>
          <CRow className="align-items-center">
            <CCol md={6} className="d-flex align-items-center">
              <CButton className='bg-info text-white'>Deposit Report</CButton>
            </CCol>
            <CCol md={6} className="text-end">
              <CButton 
                color="danger" 
                onClick={openDeleteModal}
                className="me-2"
              >
                <CIcon icon={cilTrash} className="me-1" />
                Delete by Date Range
              </CButton>
              <CFormInput
                type="text"
                placeholder="Search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{maxWidth: '300px', display: 'inline-block'}}
              />
            </CCol>
          </CRow>
        </CCardHeader>
       
        <CCardBody>
          {/* Add export buttons and status filter */}
          <div className="d-flex justify-content-between mb-3">
            <div>
              <CButton 
                color="secondary" 
                size="sm" 
                className="me-1"
                onClick={handleCopyTableData}
              >
                <CIcon icon={cilCopy} /> Copy
              </CButton>
              <CButton 
                color="secondary" 
                size="sm" 
                className="me-1"
                onClick={handleExportExcel}
              >
                <CIcon icon={cilSpreadsheet}/> Excel
              </CButton>
              <CButton 
                color="secondary" 
                size="sm" 
                className="me-1"
                onClick={handleExportPDF}
              >
                <CIcon icon={cilDescription}/> PDF
              </CButton>
              <CButton 
                color="secondary" 
                size="sm" 
                className="me-1"
                onClick={handlePrint}
              >
                <CIcon icon={cilPrint}/> Print
              </CButton>
              
              {/* Status Filter Dropdown */}
              <CDropdown variant="btn-group" className="me-1">
                <CDropdownToggle color="secondary" size="sm">
                  Status: {statusFilter === 'all' ? 'All' : statusFilter}
                </CDropdownToggle>
                <CDropdownMenu>
                  <CDropdownItem onClick={() => setStatusFilter('all')}>All Statuses</CDropdownItem>
                  <CDropdownItem onClick={() => setStatusFilter('Pending')}>Pending</CDropdownItem>
                  <CDropdownItem onClick={() => setStatusFilter('Approved')}>Approved</CDropdownItem>
                  <CDropdownItem onClick={() => setStatusFilter('Rejected')}>Rejected</CDropdownItem>
                </CDropdownMenu>
              </CDropdown>
            </div>
          </div>

          {filteredDeposits.length === 0 ? (
            <div className="text-center py-4">
              {searchTerm || statusFilter !== 'all' ? 'No matching records found' : 'No deposit records available'}
            </div>
          ) : (
            <>
              <div className="table-responsive">
                <CTable 
                  striped 
                  bordered 
                  hover 
                  responsive 
                  className='responsive-table' 
                  ref={tableRef}
                >
                  <CTableHead>
                    <CTableRow>
                      <CTableHeaderCell scope="col" onClick={() => handleSort('id')} className="sortable-header">
                        # {getSortIcon('id')}
                      </CTableHeaderCell>
                      <CTableHeaderCell scope="col" onClick={() => handleSort('username')} className="sortable-header">
                        Username {getSortIcon('username')}
                      </CTableHeaderCell>
                      <CTableHeaderCell scope="col" onClick={() => handleSort('mobileNo')} className="sortable-header">
                        Mobile No {getSortIcon('mobileNo')}
                      </CTableHeaderCell>
                      <CTableHeaderCell scope="col" onClick={() => handleSort('amount')} className="sortable-header">
                        Amount {getSortIcon('amount')}
                      </CTableHeaderCell>
                      <CTableHeaderCell scope="col" onClick={() => handleSort('method')} className="sortable-header">
                        Method {getSortIcon('method')}
                      </CTableHeaderCell>
                      <CTableHeaderCell scope="col" onClick={() => handleSort('transactionId')} className="sortable-header">
                        Transaction ID {getSortIcon('transactionId')}
                      </CTableHeaderCell>
                      <CTableHeaderCell scope="col" onClick={() => handleSort('orderId')} className="sortable-header">
                        Order ID {getSortIcon('orderId')}
                      </CTableHeaderCell>
                      <CTableHeaderCell scope="col" onClick={() => handleSort('createdAt')} className="sortable-header">
                        Created At {getSortIcon('createdAt')}
                      </CTableHeaderCell>
                      <CTableHeaderCell scope="col" onClick={() => handleSort('status')} className="sortable-header">
                        Status {getSortIcon('status')}
                      </CTableHeaderCell>
                      <CTableHeaderCell scope="col" onClick={() => handleSort('rejectionNote')} className="sortable-header">
                        Rejection Note {getSortIcon('rejectionNote')}
                      </CTableHeaderCell>
                      <CTableHeaderCell scope="col">
                        Action
                      </CTableHeaderCell>
                    </CTableRow>
                  </CTableHead>
                  <CTableBody>
                    {currentItems.map((deposit) => (
                      <CTableRow key={deposit._id}>
                        <CTableHeaderCell scope="row">{deposit.id}</CTableHeaderCell>
                        <CTableDataCell style={{ wordWrap: 'break-word' }}>{deposit.username}</CTableDataCell>
                        <CTableDataCell style={{ wordWrap: 'break-word' }}>{deposit.mobileNo}</CTableDataCell>
                        <CTableDataCell style={{ wordWrap: 'break-word' }}>{deposit.amount}</CTableDataCell>
                        <CTableDataCell style={{ wordWrap: 'break-word' }}>{deposit.method}</CTableDataCell>
                        <CTableDataCell style={{ wordWrap: 'break-word' }}>{deposit.transactionId}</CTableDataCell>
                        <CTableDataCell style={{ wordWrap: 'break-word' }}>{deposit.orderId}</CTableDataCell>
                        <CTableDataCell style={{ wordWrap: 'break-word' }}>{deposit.createdAt}</CTableDataCell>
                        <CTableDataCell style={{ wordWrap: 'break-word' }}>
                          <CBadge color={getStatusBadge(deposit.status)}>
                            {deposit.status}
                          </CBadge>
                        </CTableDataCell>
                        <CTableDataCell style={{ wordWrap: 'break-word' }}>{deposit.rejectionNote}</CTableDataCell>
                        <CTableDataCell style={{ wordWrap: 'break-word' }}>
                          {shouldShowActionButtons(deposit) ? (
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
                    ))}
                  </CTableBody>
                </CTable>
              </div>

              {totalPages > 1 && (
                <CPagination align="end" className="mt-3">
                  <CPaginationItem 
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  >
                    Previous
                  </CPaginationItem>
                  
                  {/* Always show first page */}
                  {currentPage > 2 && (
                    <CPaginationItem
                      active={currentPage === 1}
                      onClick={() => setCurrentPage(1)}
                    >
                      1
                    </CPaginationItem>
                  )}
                  
                  {/* Show ellipsis if needed before current range */}
                  {currentPage > 3 && (
                    <CPaginationItem disabled>...</CPaginationItem>
                  )}
                  
                  {/* Show page numbers around current page */}
                  {[...Array(totalPages)].map((_, index) => {
                    const pageNumber = index + 1;
                    
                    // Show pages that are within 1 of the current page (but not first/last page)
                    if (
                      pageNumber > 0 && 
                      pageNumber <= totalPages && 
                      Math.abs(pageNumber - currentPage) <= 1
                    ) {
                      return (
                        <CPaginationItem
                          key={pageNumber}
                          active={currentPage === pageNumber}
                          onClick={() => setCurrentPage(pageNumber)}
                        >
                          {pageNumber}
                        </CPaginationItem>
                      );
                    }
                    return null;
                  })}
                  
                  {/* Show ellipsis if needed after current range */}
                  {currentPage < totalPages - 2 && (
                    <CPaginationItem disabled>...</CPaginationItem>
                  )}
                  
                  {/* Always show last page if there is more than one page */}
                  {totalPages > 1 && currentPage < totalPages - 1 && (
                    <CPaginationItem
                      active={currentPage === totalPages}
                      onClick={() => setCurrentPage(totalPages)}
                    >
                      {totalPages}
                    </CPaginationItem>
                  )}
                  
                  <CPaginationItem 
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  >
                    Next
                  </CPaginationItem>
                </CPagination>
              )}
            </>
          )}
        </CCardBody>
      </CCard>

      {/* Delete by Date Range Modal */}
      <CModal visible={deleteModalVisible} onClose={() => setDeleteModalVisible(false)}>
        <CModalHeader>
          <CModalTitle>Delete Deposits by Date Range</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <CRow className="g-3">
            <CCol md={6}>
              <CInputGroup className="mb-3">
                <CInputGroupText>
                  <CIcon icon={cilCalendar} />
                </CInputGroupText>
                <CFormInput
                  type="date"
                  placeholder="From Date"
                  value={deleteFormData.fromDate}
                  onChange={(e) => handleDeleteInputChange('fromDate', e.target.value)}
                />
              </CInputGroup>
            </CCol>
            <CCol md={6}>
              <CInputGroup className="mb-3">
                <CInputGroupText>
                  <CIcon icon={cilCalendar} />
                </CInputGroupText>
                <CFormInput
                  type="date"
                  placeholder="To Date"
                  value={deleteFormData.toDate}
                  onChange={(e) => handleDeleteInputChange('toDate', e.target.value)}
                />
              </CInputGroup>
            </CCol>
            <CCol md={12}>
              <CFormSelect
                id="deleteStatus"
                label="Status to Delete"
                value={deleteFormData.status}
                onChange={(e) => handleDeleteInputChange('status', e.target.value)}
              >
                <option value="0">Pending Deposits</option>
                <option value="1">Approved Deposits</option>
                <option value="2">Rejected Deposits</option>
              </CFormSelect>
            </CCol>
          </CRow>
          
          <div className="alert alert-warning">
            <strong>Warning:</strong> This action will permanently delete all <strong>{getStatusText(parseInt(deleteFormData.status))}</strong> deposit requests between the selected dates. This cannot be undone.
          </div>
          <div className="alert alert-info">
            <strong>Note:</strong> Date format: YYYY-MM-DD
          </div>
        </CModalBody>
        <CModalFooter>
          <CButton 
            color="secondary" 
            onClick={() => {
              setDeleteModalVisible(false);
              setError('');
            }}
            disabled={deleteLoading}
          >
            Cancel
          </CButton>
          <CButton 
            color="danger" 
            onClick={handleDeleteByDate}
            disabled={!deleteFormData.fromDate || !deleteFormData.toDate || deleteLoading}
          >
            {deleteLoading ? (
              <>
                <CSpinner size="sm" className="me-2" />
                Deleting...
              </>
            ) : (
              `Delete ${getStatusText(parseInt(deleteFormData.status))} Records`
            )}
          </CButton>
        </CModalFooter>
      </CModal>

      {/* Action Modal */}
      <CModal visible={actionModalVisible} onClose={() => setActionModalVisible(false)}>
        <CModalHeader>
          <CModalTitle>
            {actionType === 'approve' ? 'Approve' : 'Reject'} Deposit Request
          </CModalTitle>
        </CModalHeader>
        <CModalBody>
          {actionType === 'reject' && (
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
          {actionType === 'approve' && (
            <p>Are you sure you want to approve this deposit request?</p>
          )}
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={() => setActionModalVisible(false)}>
            Cancel
          </CButton>
          <CButton 
            color={actionType === 'approve' ? 'success' : 'danger'} 
            onClick={submitAction}
            disabled={actionType === 'reject' && !note.trim()}
          >
            {actionLoading ? <CSpinner size="sm" /> : actionType === 'approve' ? 'Approve' : 'Reject'}
          </CButton>
        </CModalFooter>
      </CModal>
    </div>
  );
};

export default DepositeReport;



// import '../../css/table.css';
// import React, { useState, useEffect, useRef } from 'react';
// import {
//   CTable,
//   CTableHead,
//   CTableRow,
//   CTableHeaderCell,
//   CTableBody,
//   CTableDataCell,
//   CCard,
//   CCardBody,
//   CCardHeader,
//   CCol,
//   CRow,
//   CPagination,
//   CPaginationItem,
//   CButton,
//   CForm,
//   CFormInput,
//   CBadge,
//   CSpinner,
//   CAlert,
//   CDropdown,
//   CDropdownToggle,
//   CDropdownMenu,
//   CDropdownItem,
//   CModal,
//   CModalHeader,
//   CModalTitle,
//   CModalBody,
//   CModalFooter,
//   CFormTextarea
// } from '@coreui/react';
// import CIcon from '@coreui/icons-react';
// import { cilArrowTop, cilArrowBottom, cilCopy, cilPrint, cilDescription, cilSpreadsheet, cilCheckCircle, cilXCircle } from '@coreui/icons';
// import { exportToExcel } from '../excel/excelExport';
// import { exportDepositToPDF, depositHeaders as pdfHeaders } from '../pdf/depositePdf';

// const DepositeReport = () => {
//   const [deposits, setDeposits] = useState([]);
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' });
//   const [searchTerm, setSearchTerm] = useState('');
//   const [currentPage, setCurrentPage] = useState(1);
//   const [selectedDeposit, setSelectedDeposit] = useState(null);
//   const [actionType, setActionType] = useState('');
//   const [note, setNote] = useState('');
//   const [actionModalVisible, setActionModalVisible] = useState(false);
//   const [actionLoading, setActionLoading] = useState(false);
//   const [statusFilter, setStatusFilter] = useState('all');
//   const itemsPerPage = 10;
//   const tableRef = useRef(null);

//   // Define headers for Excel export
//   const depositHeaders = [
//     { header: 'ID', key: 'id', width: 10 },
//     { header: 'Username', key: 'username', width: 20 },
//     { header: 'Mobile No', key: 'mobileNo', width: 15 },
//     { header: 'Amount', key: 'amount', width: 15 },
//     { header: 'Method', key: 'method', width: 15 },
//     { header: 'Transaction ID', key: 'transactionId', width: 20 },
//     { header: 'Order ID', key: 'orderId', width: 20 },
//     { header: 'Created At', key: 'createdAt', width: 20 },
//     { header: 'Status', key: 'status', width: 15 },
//     { header: 'Rejection Note', key: 'rejectionNote', width: 25 }
//   ];

//   // Fetch users from API
//   const fetchUsers = async () => {
//     try {
//       const authToken = localStorage.getItem('authToken');
      
//       if (!authToken) {
//         throw new Error('Authentication token not found');
//       }

//       const response = await fetch('https://api.dmbossbusiness.com/api/v1/admin/users', {
//         headers: {
//           'Authorization': `Bearer ${authToken}`,
//           'Content-Type': 'application/json'
//         }
//       });

//       if (!response.ok) {
//         throw new Error(`HTTP error! status: ${response.status}`);
//       }

//       const data = await response.json();
      
//       if (data.success) {
//         setUsers(data.data);
//         return data.data;
//       } else {
//         throw new Error(data.message || 'Failed to fetch users');
//       }
//     } catch (err) {
//       console.error('Error fetching users:', err);
//       setError(`Error fetching users: ${err.message}`);
//       return [];
//     }
//   };

//   // Determine status for non-MANUAL methods
//   const getNonManualStatus = (deposit) => {
//     // For Norapay
//     if (deposit.method === 'Norapay' && deposit.norapay) {
//       if (deposit.norapay.last_status === 'APPROVED' || deposit.norapay.last_status === 'SUCCESS') {
//         return 'Approved';
//       } else if (deposit.norapay.last_status === 'REJECTED' || deposit.norapay.last_status === 'FAILED') {
//         return 'Rejected';
//       }
//       return 'Pending';
//     }
    
//     // For Finixpay
//     if (deposit.method === 'Finixpay' && deposit.finixpay) {
//       if (deposit.finixpay.last_status === 'APPROVED' || deposit.finixpay.last_status === 'SUCCESS') {
//         return 'Approved';
//       } else if (deposit.finixpay.last_status === 'REJECTED' || deposit.finixpay.last_status === 'FAILED') {
//         return 'Rejected';
//       }
//       return 'Pending';
//     }
    
//     // For Safeppay
//     if (deposit.method === 'Safeppay' && deposit.safeppay) {
//       if (deposit.safeppay.last_status === 'APPROVED' || deposit.safeppay.last_status === 'SUCCESS') {
//         return 'Approved';
//       } else if (deposit.safeppay.last_status === 'REJECTED' || deposit.safeppay.last_status === 'FAILED') {
//         return 'Rejected';
//       }
//       return 'Pending';
//     }
    
//     // Default for other non-MANUAL methods
//     if (deposit.status === 1) return 'Approved';
//     if (deposit.status === 2) return 'Rejected';
//     return 'Pending';
//   };

//   // Fetch deposits from API
//   const fetchDeposits = async (userList) => {
//     try {
//       const authToken = localStorage.getItem('authToken');
      
//       if (!authToken) {
//         throw new Error('Authentication token not found');
//       }

//       const response = await fetch('https://api.dmbossbusiness.com/api/v1/admin/deposit', {
//         headers: {
//           'Authorization': `Bearer ${authToken}`,
//           'Content-Type': 'application/json'
//         }
//       });

//       if (!response.ok) {
//         throw new Error(`HTTP error! status: ${response.status}`);
//       }

//       const data = await response.json();
      
//       if (data.success) {
//         // Filter deposits based on requirements
//         const filteredDeposits = data.deposits.filter(deposit => {
//           // For MANUAL method, show all statuses
//           if (deposit.method === 'MANUAL') {
//             return true;
//           }
          
//           // For Norapay, Finixpay, Safeppay - show only Approved status
//           const status = getNonManualStatus(deposit);
//           return status === 'Approved';
//         });

//         // Transform API data to match our table structure
//         const transformedData = filteredDeposits.map((deposit, index) => {
//           // Find user by mobile number
//           const user = userList.find(u => u.mobile === deposit.mobile);
          
//           // Determine status text
//           let statusText = 'Pending';
//           if (deposit.method === 'MANUAL') {
//             // For MANUAL method, use the status field directly
//             if (deposit.status === 1) statusText = 'Approved';
//             if (deposit.status === 2) statusText = 'Rejected';
//           } else {
//             // For non-MANUAL methods, use our status determination function
//             statusText = getNonManualStatus(deposit);
//           }
          
//           // Get order ID based on method
//           let orderId = 'N/A';
//           if (deposit.method === 'Norapay' && deposit.norapay) {
//             orderId = deposit.norapay.orderid || 'N/A';
//           } else if (deposit.method === 'Finixpay' && deposit.finixpay) {
//             orderId = deposit.finixpay.orderid || 'N/A';
//           } else if (deposit.method === 'Safeppay' && deposit.safeppay) {
//             orderId = deposit.safeppay.orderid || 'N/A';
//           }
          
//           return {
//             id: index + 1,
//             _id: deposit._id,
//             username: user ? user.name : 'Unknown User',
//             mobileNo: deposit.mobile,
//             amount: deposit.amount,
//             method: deposit.method,
//             transactionId: deposit.transaction_id || 'N/A',
//             orderId: orderId,
//             createdAt: new Date(deposit.created_at).toLocaleString(),
//             status: statusText,
//             originalStatus: deposit.status,
//             rejectionNote: deposit.rejection_note || 'N/A',
//             // Store the raw deposit data for reference
//             rawData: deposit
//           };
//         });
        
//         setDeposits(transformedData);
//       } else {
//         throw new Error(data.message || 'Failed to fetch deposits');
//       }
//     } catch (err) {
//       setError(err.message);
//       console.error('Error fetching deposits:', err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Fetch data on component mount
//   useEffect(() => {
//     const fetchData = async () => {
//       setLoading(true);
//       try {
//         const userList = await fetchUsers();
//         await fetchDeposits(userList);
//       } catch (err) {
//         setError(err.message);
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, []);

//   // Handle sorting
//   const handleSort = (key) => {
//     let direction = 'ascending';
//     if (sortConfig.key === key && sortConfig.direction === 'ascending') {
//       direction = 'descending';
//     }
//     setSortConfig({ key, direction });

//     const sortedDeposits = [...deposits].sort((a, b) => {
//       // Handle numeric sorting for amount and id
//       if (key === 'amount' || key === 'id') {
//         return direction === 'ascending' ? a[key] - b[key] : b[key] - a[key];
//       }
      
//       // Handle string sorting for other fields
//       if (a[key] < b[key]) {
//         return direction === 'ascending' ? -1 : 1;
//       }
//       if (a[key] > b[key]) {
//         return direction === 'ascending' ? 1 : -1;
//       }
//       return 0;
//     });

//     setDeposits(sortedDeposits);
//   };

//   // Get sort icon for a column
//   const getSortIcon = (key) => {
//     if (sortConfig.key !== key) {
//       return null;
//     }
//     return sortConfig.direction === 'ascending'
//       ? <CIcon icon={cilArrowTop} className="ms-1" />
//       : <CIcon icon={cilArrowBottom} className="ms-1" />;
//   };

//   // Filter deposits based on search term and status
//   const filteredDeposits = deposits.filter(deposit => {
//     // Apply status filter
//     if (statusFilter !== 'all' && deposit.status !== statusFilter) {
//       return false;
//     }
    
//     // Apply search term filter
//     return Object.values(deposit).some(value =>
//       value && value.toString().toLowerCase().includes(searchTerm.toLowerCase())
//     );
//   });

//   // Function to copy table data to clipboard
//   const handleCopyTableData = () => {
//     try {
//       // Get all table rows (excluding the header)
//       const rows = Array.from(tableRef.current.querySelectorAll('tbody tr'));
      
//       // Extract text from each cell
//       const tableData = rows.map(row => {
//         const cells = Array.from(row.querySelectorAll('td, th'));
//         return cells.map(cell => cell.textContent.trim()).join('\t');
//       }).join('\n');
      
//       // Add headers
//       const headerCells = Array.from(tableRef.current.querySelectorAll('thead th'));
//       const headerRow = headerCells.map(cell => cell.textContent.trim()).join('\t');
      
//       // Combine header and data
//       const fullTableData = `${headerRow}\n${tableData}`;
      
//       // Copy to clipboard
//       navigator.clipboard.writeText(fullTableData)
//         .then(() => {
//           alert('Table data copied to clipboard!');
//         })
//         .catch(err => {
//           console.error('Failed to copy: ', err);
//           alert('Failed to copy table data');
//         });
//     } catch (error) {
//       console.error('Error copying table data: ', error);
//       alert('Error copying table data');
//     }
//   };

//   // Handle Excel export
//   const handleExportExcel = () => {
//     const success = exportToExcel(
//       filteredDeposits, 
//       depositHeaders, 
//       'deposit-report'
//     );
    
//     if (success) {
//       console.log('Excel export successful');
//     }
//   };

//   // Handle PDF export
//   const handleExportPDF = () => {
//     exportDepositToPDF(
//       filteredDeposits, 
//       pdfHeaders, 
//       'deposit-report', 
//       'Deposit Report'
//     );
//   };

//   // Handle print
//   const handlePrint = () => {
//     window.print();
//   };

//   // Handle approve/reject action
//   const handleAction = (deposit, type) => {
//     setSelectedDeposit(deposit);
//     setActionType(type);
//     setNote('');
//     setActionModalVisible(true);
//   };

//   // Submit approve/reject action
//   const submitAction = async () => {
//     try {
//       setActionLoading(true);
//       const authToken = localStorage.getItem('authToken');
//       const endpoint = `https://api.dmbossbusiness.com/api/v1/admin/deposit/${selectedDeposit._id}/${actionType}`;
      
//       const requestOptions = {
//         method: 'PUT',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${authToken}`
//         }
//       };
      
//       // For reject requests, add the note to the body
//       if (actionType === 'reject') {
//         requestOptions.body = JSON.stringify({ note });
//       }
      
//       const response = await fetch(endpoint, requestOptions);
      
//       if (!response.ok) {
//         throw new Error('Failed to process request');
//       }
      
//       const data = await response.json();
//       if (data.success) {
//         // Update local state with action taken
//         const updatedDeposits = deposits.map(deposit =>
//           deposit._id === selectedDeposit._id
//             ? { 
//                 ...deposit, 
//                 status: actionType === 'approve' ? 'Approved' : 'Rejected',
//                 rejectionNote: actionType === 'reject' ? note : 'N/A'
//               }
//             : deposit
//         );
        
//         setDeposits(updatedDeposits);
//         setActionModalVisible(false);
//       } else {
//         throw new Error(data.message || 'Failed to process request');
//       }
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setActionLoading(false);
//     }
//   };

//   // Pagination logic
//   const indexOfLastItem = currentPage * itemsPerPage;
//   const indexOfFirstItem = indexOfLastItem - itemsPerPage;
//   const currentItems = filteredDeposits.slice(indexOfFirstItem, indexOfLastItem);
//   const totalPages = Math.ceil(filteredDeposits.length / itemsPerPage);

//   // Get status badge color
//   const getStatusBadge = (status) => {
//     switch(status) {
//       case 'Approved':
//         return 'success';
//       case 'Rejected':
//         return 'danger';
//       case 'Pending':
//       default:
//         return 'warning';
//     }
//   };

//   // Check if action buttons should be shown
//   const shouldShowActionButtons = (deposit) => {
//     // Only show action buttons for pending deposits of manual methods
//     return deposit.status === 'Pending' && deposit.method === 'MANUAL';
//   };

//   if (loading) {
//     return (
//       <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
//         <CSpinner color="primary" size="lg" />
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <CAlert color="danger">
//         Error: {error}. Please check your authentication token and try again.
//       </CAlert>
//     );
//   }

//   return (
//     <div>
//       <h5 className="mb-0">Deposit Report</h5>
//       <CCard className='table-container'>
//         <CCardHeader className='card-header'>
//           <CRow className="align-items-center">
//             <CCol md={6} className="d-flex align-items-center">
//               <CButton className='bg-info text-white'>Deposit Report</CButton>
//             </CCol>
//             <CCol md={6} className="text-end">
//               <CFormInput
//                 type="text"
//                 placeholder="Search"
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 style={{maxWidth: '300px', display: 'inline-block'}}
//               />
//             </CCol>
//           </CRow>
//         </CCardHeader>
       
//         <CCardBody>
//           {/* Add export buttons and status filter */}
//           <div className="d-flex justify-content-between mb-3">
//             <div>
//               <CButton 
//                 color="secondary" 
//                 size="sm" 
//                 className="me-1"
//                 onClick={handleCopyTableData}
//               >
//                 <CIcon icon={cilCopy} /> Copy
//               </CButton>
//               <CButton 
//                 color="secondary" 
//                 size="sm" 
//                 className="me-1"
//                 onClick={handleExportExcel}
//               >
//                 <CIcon icon={cilSpreadsheet}/> Excel
//               </CButton>
//               <CButton 
//                 color="secondary" 
//                 size="sm" 
//                 className="me-1"
//                 onClick={handleExportPDF}
//               >
//                 <CIcon icon={cilDescription}/> PDF
//               </CButton>
//               <CButton 
//                 color="secondary" 
//                 size="sm" 
//                 className="me-1"
//                 onClick={handlePrint}
//               >
//                 <CIcon icon={cilPrint}/> Print
//               </CButton>
              
//               {/* Status Filter Dropdown */}
//               <CDropdown variant="btn-group" className="me-1">
//                 <CDropdownToggle color="secondary" size="sm">
//                   Status: {statusFilter === 'all' ? 'All' : statusFilter}
//                 </CDropdownToggle>
//                 <CDropdownMenu>
//                   <CDropdownItem onClick={() => setStatusFilter('all')}>All Statuses</CDropdownItem>
//                   <CDropdownItem onClick={() => setStatusFilter('Pending')}>Pending</CDropdownItem>
//                   <CDropdownItem onClick={() => setStatusFilter('Approved')}>Approved</CDropdownItem>
//                   <CDropdownItem onClick={() => setStatusFilter('Rejected')}>Rejected</CDropdownItem>
//                 </CDropdownMenu>
//               </CDropdown>
//             </div>
//           </div>

//           {filteredDeposits.length === 0 ? (
//             <div className="text-center py-4">
//               {searchTerm || statusFilter !== 'all' ? 'No matching records found' : 'No deposit records available'}
//             </div>
//           ) : (
//             <>
//               <CTable striped bordered hover responsive className='responsive-table' ref={tableRef}>
//                 <CTableHead>
//                   <CTableRow>
//                     <CTableHeaderCell scope="col" onClick={() => handleSort('id')} className="sortable-header">
//                       # {getSortIcon('id')}
//                     </CTableHeaderCell>
//                     <CTableHeaderCell scope="col" onClick={() => handleSort('username')} className="sortable-header">
//                       Username {getSortIcon('username')}
//                     </CTableHeaderCell>
//                     <CTableHeaderCell scope="col" onClick={() => handleSort('mobileNo')} className="sortable-header">
//                       Mobile No {getSortIcon('mobileNo')}
//                     </CTableHeaderCell>
//                     <CTableHeaderCell scope="col" onClick={() => handleSort('amount')} className="sortable-header">
//                       Amount {getSortIcon('amount')}
//                     </CTableHeaderCell>
//                     <CTableHeaderCell scope="col" onClick={() => handleSort('method')} className="sortable-header">
//                       Method {getSortIcon('method')}
//                     </CTableHeaderCell>
//                     <CTableHeaderCell scope="col" onClick={() => handleSort('transactionId')} className="sortable-header">
//                       Transaction ID {getSortIcon('transactionId')}
//                     </CTableHeaderCell>
//                     <CTableHeaderCell scope="col" onClick={() => handleSort('orderId')} className="sortable-header">
//                       Order ID {getSortIcon('orderId')}
//                     </CTableHeaderCell>
//                     <CTableHeaderCell scope="col" onClick={() => handleSort('createdAt')} className="sortable-header">
//                       Created At {getSortIcon('createdAt')}
//                     </CTableHeaderCell>
//                     <CTableHeaderCell scope="col" onClick={() => handleSort('status')} className="sortable-header">
//                       Status {getSortIcon('status')}
//                     </CTableHeaderCell>
//                     <CTableHeaderCell scope="col" onClick={() => handleSort('rejectionNote')} className="sortable-header">
//                       Rejection Note {getSortIcon('rejectionNote')}
//                     </CTableHeaderCell>
//                     <CTableHeaderCell scope="col">
//                       Action
//                     </CTableHeaderCell>
//                   </CTableRow>
//                 </CTableHead>
//                 <CTableBody>
//                   {currentItems.map((deposit) => (
//                     <CTableRow key={deposit._id}>
//                       <CTableHeaderCell scope="row">{deposit.id}</CTableHeaderCell>
//                       <CTableDataCell>{deposit.username}</CTableDataCell>
//                       <CTableDataCell>{deposit.mobileNo}</CTableDataCell>
//                       <CTableDataCell>{deposit.amount}</CTableDataCell>
//                       <CTableDataCell>{deposit.method}</CTableDataCell>
//                       <CTableDataCell>{deposit.transactionId}</CTableDataCell>
//                       <CTableDataCell>{deposit.orderId}</CTableDataCell>
//                       <CTableDataCell>{deposit.createdAt}</CTableDataCell>
//                       <CTableDataCell>
//                         <CBadge color={getStatusBadge(deposit.status)}>
//                           {deposit.status}
//                         </CBadge>
//                       </CTableDataCell>
//                       <CTableDataCell>{deposit.rejectionNote}</CTableDataCell>
//                       <CTableDataCell>
//                         {shouldShowActionButtons(deposit) ? (
//                           <>
//                             <CButton
//                               color=""
//                               size="sm"
//                               className="me-2"
//                               style={{ color: 'white', fontSize: '14px', padding: '6px 12px' }}
//                               onClick={() => handleAction(deposit, 'approve')}
//                             >
//                               <CIcon icon={cilCheckCircle} className='bg-success' /> 
//                             </CButton>
//                             <CButton
//                               color=""
//                               size="sm"
//                               style={{ color: 'white', fontSize: '14px', padding: '6px 12px' }}
//                               onClick={() => handleAction(deposit, 'reject')}
//                             >
//                               <CIcon icon={cilXCircle} className='bg-danger'/>
//                             </CButton>
//                           </>
//                         ) : (
//                           <span className="text-muted">Action Taken</span>
//                         )}
//                       </CTableDataCell>
//                     </CTableRow>
//                   ))}
//                 </CTableBody>
//               </CTable>

//               {totalPages > 1 && (
//                 <CPagination align="end" className="mt-3">
//                   <CPaginationItem 
//                     disabled={currentPage === 1}
//                     onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
//                   >
//                     Previous
//                   </CPaginationItem>
                  
//                   {/* Always show first page */}
//                   {currentPage > 2 && (
//                     <CPaginationItem
//                       active={currentPage === 1}
//                       onClick={() => setCurrentPage(1)}
//                     >
//                       1
//                     </CPaginationItem>
//                   )}
                  
//                   {/* Show ellipsis if needed before current range */}
//                   {currentPage > 3 && (
//                     <CPaginationItem disabled>...</CPaginationItem>
//                   )}
                  
//                   {/* Show page numbers around current page */}
//                   {[...Array(totalPages)].map((_, index) => {
//                     const pageNumber = index + 1;
                    
//                     // Show pages that are within 1 of the current page (but not first/last page)
//                     if (
//                       pageNumber > 0 && 
//                       pageNumber <= totalPages && 
//                       Math.abs(pageNumber - currentPage) <= 1
//                     ) {
//                       return (
//                         <CPaginationItem
//                           key={pageNumber}
//                           active={currentPage === pageNumber}
//                           onClick={() => setCurrentPage(pageNumber)}
//                         >
//                           {pageNumber}
//                         </CPaginationItem>
//                       );
//                     }
//                     return null;
//                   })}
                  
//                   {/* Show ellipsis if needed after current range */}
//                   {currentPage < totalPages - 2 && (
//                     <CPaginationItem disabled>...</CPaginationItem>
//                   )}
                  
//                   {/* Always show last page if there is more than one page */}
//                   {totalPages > 1 && currentPage < totalPages - 1 && (
//                     <CPaginationItem
//                       active={currentPage === totalPages}
//                       onClick={() => setCurrentPage(totalPages)}
//                     >
//                       {totalPages}
//                     </CPaginationItem>
//                   )}
                  
//                   <CPaginationItem 
//                     disabled={currentPage === totalPages}
//                     onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
//                   >
//                     Next
//                   </CPaginationItem>
//                 </CPagination>
//               )}
//             </>
//           )}
//         </CCardBody>
//       </CCard>

//       {/* Action Modal */}
//       <CModal visible={actionModalVisible} onClose={() => setActionModalVisible(false)}>
//         <CModalHeader>
//           <CModalTitle>
//             {actionType === 'approve' ? 'Approve' : 'Reject'} Deposit Request
//           </CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           {actionType === 'reject' && (
//             <div className="mb-3">
//               <label htmlFor="note" className="form-label">Note (Required)</label>
//               <CFormTextarea
//                 id="note"
//                 rows="3"
//                 value={note}
//                 onChange={(e) => setNote(e.target.value)}
//                 required
//                 placeholder="Enter reason for rejection"
//               />
//             </div>
//           )}
//           {actionType === 'approve' && (
//             <p>Are you sure you want to approve this deposit request?</p>
//           )}
//         </CModalBody>
//         <CModalFooter>
//           <CButton color="secondary" onClick={() => setActionModalVisible(false)}>
//             Cancel
//           </CButton>
//           <CButton 
//             color={actionType === 'approve' ? 'success' : 'danger'} 
//             onClick={submitAction}
//             disabled={actionType === 'reject' && !note.trim()}
//           >
//             {actionLoading ? <CSpinner size="sm" /> : actionType === 'approve' ? 'Approve' : 'Reject'}
//           </CButton>
//         </CModalFooter>
//       </CModal>
//     </div>
//   );
// };

// export default DepositeReport;





// import '../../css/table.css';
// import React, { useState, useEffect, useRef, useCallback } from 'react';
// import {
//   CTable,
//   CTableHead,
//   CTableRow,
//   CTableHeaderCell,
//   CTableBody,
//   CTableDataCell,
//   CCard,
//   CCardBody,
//   CCardHeader,
//   CCol,
//   CRow,
//   CPagination,
//   CPaginationItem,
//   CButton,
//   CForm,
//   CFormInput,
//   CBadge,
//   CSpinner,
//   CAlert,
//   CDropdown,
//   CDropdownToggle,
//   CDropdownMenu,
//   CDropdownItem,
//   CModal,
//   CModalHeader,
//   CModalTitle,
//   CModalBody,
//   CModalFooter,
//   CFormTextarea
// } from '@coreui/react';
// import CIcon from '@coreui/icons-react';
// import { cilArrowTop, cilArrowBottom, cilCopy, cilPrint, cilDescription, cilSpreadsheet, cilCheckCircle, cilXCircle } from '@coreui/icons';
// import { exportToExcel } from '../excel/excelExport';
// import { exportDepositToPDF, depositHeaders as pdfHeaders } from '../pdf/depositePdf';
// import axios from 'axios';

// const DepositeReport = () => {
//   const [deposits, setDeposits] = useState([]);
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' });
//   const [searchTerm, setSearchTerm] = useState('');
//   const [currentPage, setCurrentPage] = useState(1);
//   const [selectedDeposit, setSelectedDeposit] = useState(null);
//   const [actionType, setActionType] = useState('');
//   const [note, setNote] = useState('');
//   const [actionModalVisible, setActionModalVisible] = useState(false);
//   const [actionLoading, setActionLoading] = useState(false);
//   const [statusFilter, setStatusFilter] = useState('all');
//   const itemsPerPage = 10;
//   const tableRef = useRef(null);

//   // Create axios instance with default config
//   const api = axios.create({
//     baseURL: 'https://api.dmbossbusiness.com/api/v1/admin',
//     timeout: 10000, // 10 second timeout
//   });

//   // Add request interceptor for auth token
//   api.interceptors.request.use(
//     (config) => {
//       const authToken = localStorage.getItem('authToken');
//       if (authToken) {
//         config.headers.Authorization = `Bearer ${authToken}`;
//       }
//       return config;
//     },
//     (error) => {
//       return Promise.reject(error);
//     }
//   );

//   // Add response interceptor for error handling
//   api.interceptors.response.use(
//     (response) => response,
//     (error) => {
//       if (error.response?.status === 401) {
//         setError('Authentication failed. Please login again.');
//       } else if (error.code === 'ECONNABORTED') {
//         setError('Request timeout. Please try again.');
//       } else {
//         setError(error.message || 'An error occurred');
//       }
//       return Promise.reject(error);
//     }
//   );

//   // Define headers for Excel export
//   const depositHeaders = [
//     { header: 'ID', key: 'id', width: 10 },
//     { header: 'Username', key: 'username', width: 20 },
//     { header: 'Mobile No', key: 'mobileNo', width: 15 },
//     { header: 'Amount', key: 'amount', width: 15 },
//     { header: 'Method', key: 'method', width: 15 },
//     { header: 'Transaction ID', key: 'transactionId', width: 20 },
//     { header: 'Order ID', key: 'orderId', width: 20 },
//     { header: 'Created At', key: 'createdAt', width: 20 },
//     { header: 'Status', key: 'status', width: 15 },
//     { header: 'Rejection Note', key: 'rejectionNote', width: 25 }
//   ];

//   // Memoized status determination
//   const getNonManualStatus = useCallback((deposit) => {
//     const methodDataMap = {
//       'Norapay': deposit.norapay,
//       'Finixpay': deposit.finixpay,
//       'Safeppay': deposit.safeppay
//     };

//     const methodData = methodDataMap[deposit.method];
//     if (methodData) {
//       if (methodData.last_status === 'APPROVED' || methodData.last_status === 'SUCCESS') {
//         return 'Approved';
//       } else if (methodData.last_status === 'REJECTED' || methodData.last_status === 'FAILED') {
//         return 'Rejected';
//       }
//     }
//     return 'Pending';
//   }, []);

//   // Memoized data transformation
//   const transformDepositData = useCallback((depositsData, userList) => {
//     return depositsData
//       .filter(deposit => {
//         if (deposit.method === 'MANUAL') return true;
//         const status = getNonManualStatus(deposit);
//         return status === 'Approved';
//       })
//       .map((deposit, index) => {
//         const user = userList.find(u => u.mobile === deposit.mobile);
        
//         let statusText = 'Pending';
//         if (deposit.method === 'MANUAL') {
//           if (deposit.status === 1) statusText = 'Approved';
//           if (deposit.status === 2) statusText = 'Rejected';
//         } else {
//           statusText = getNonManualStatus(deposit);
//         }
        
//         let orderId = 'N/A';
//         const methodDataMap = {
//           'Norapay': deposit.norapay,
//           'Finixpay': deposit.finixpay,
//           'Safeppay': deposit.safeppay
//         };
        
//         const methodData = methodDataMap[deposit.method];
//         if (methodData) {
//           orderId = methodData.orderid || 'N/A';
//         }
        
//         return {
//           id: index + 1,
//           _id: deposit._id,
//           username: user ? user.name : 'Unknown User',
//           mobileNo: deposit.mobile,
//           amount: deposit.amount,
//           method: deposit.method,
//           transactionId: deposit.transaction_id || 'N/A',
//           orderId: orderId,
//           createdAt: new Date(deposit.created_at).toLocaleString(),
//           status: statusText,
//           originalStatus: deposit.status,
//           rejectionNote: deposit.rejection_note || 'N/A',
//           rawData: deposit
//         };
//       });
//   }, [getNonManualStatus]);

//   // Fetch data in parallel
//   const fetchData = useCallback(async () => {
//     try {
//       setLoading(true);
//       setError(null);

//       // Fetch users and deposits in parallel
//       const [usersResponse, depositsResponse] = await Promise.all([
//         api.get('/users'),
//         api.get('/deposit')
//       ]);

//       if (usersResponse.data.success && depositsResponse.data.success) {
//         const userList = usersResponse.data.data;
//         const depositsData = depositsResponse.data.deposits;
        
//         setUsers(userList);
//         const transformedData = transformDepositData(depositsData, userList);
//         setDeposits(transformedData);
//       } else {
//         throw new Error('Failed to fetch data from server');
//       }
//     } catch (err) {
//       // Error is handled by interceptor, but we need to set loading to false
//       console.error('Error fetching data:', err);
//     } finally {
//       setLoading(false);
//     }
//   }, [api, transformDepositData]);

//   // Fetch data on component mount
//   useEffect(() => {
//     fetchData();
//   }, [fetchData]);

//   // Optimized sorting with useCallback
//   const handleSort = useCallback((key) => {
//     setSortConfig(prevConfig => {
//       const direction = prevConfig.key === key && prevConfig.direction === 'ascending' 
//         ? 'descending' 
//         : 'ascending';
      
//       return { key, direction };
//     });

//     setDeposits(prevDeposits => {
//       const sortedDeposits = [...prevDeposits].sort((a, b) => {
//         // Handle numeric sorting for amount and id
//         if (key === 'amount' || key === 'id') {
//           return sortConfig.direction === 'ascending' ? a[key] - b[key] : b[key] - a[key];
//         }
        
//         // Handle string sorting for other fields
//         const aValue = a[key] || '';
//         const bValue = b[key] || '';
        
//         if (aValue < bValue) {
//           return sortConfig.direction === 'ascending' ? -1 : 1;
//         }
//         if (aValue > bValue) {
//           return sortConfig.direction === 'ascending' ? 1 : -1;
//         }
//         return 0;
//       });

//       return sortedDeposits;
//     });
//   }, [sortConfig.direction]);

//   // Get sort icon for a column
//   const getSortIcon = useCallback((key) => {
//     if (sortConfig.key !== key) {
//       return null;
//     }
//     return sortConfig.direction === 'ascending'
//       ? <CIcon icon={cilArrowTop} className="ms-1" />
//       : <CIcon icon={cilArrowBottom} className="ms-1" />;
//   }, [sortConfig]);

//   // Memoized filtered deposits
//   const filteredDeposits = React.useMemo(() => {
//     return deposits.filter(deposit => {
//       if (statusFilter !== 'all' && deposit.status !== statusFilter) {
//         return false;
//       }
      
//       return Object.values(deposit).some(value =>
//         value && value.toString().toLowerCase().includes(searchTerm.toLowerCase())
//       );
//     });
//   }, [deposits, searchTerm, statusFilter]);

//   // Function to copy table data to clipboard
//   const handleCopyTableData = useCallback(() => {
//     try {
//       const rows = Array.from(tableRef.current.querySelectorAll('tbody tr'));
//       const tableData = rows.map(row => {
//         const cells = Array.from(row.querySelectorAll('td, th'));
//         return cells.map(cell => cell.textContent.trim()).join('\t');
//       }).join('\n');
      
//       const headerCells = Array.from(tableRef.current.querySelectorAll('thead th'));
//       const headerRow = headerCells.map(cell => cell.textContent.trim()).join('\t');
//       const fullTableData = `${headerRow}\n${tableData}`;
      
//       navigator.clipboard.writeText(fullTableData)
//         .then(() => {
//           alert('Table data copied to clipboard!');
//         })
//         .catch(err => {
//           console.error('Failed to copy: ', err);
//           alert('Failed to copy table data');
//         });
//     } catch (error) {
//       console.error('Error copying table data: ', error);
//       alert('Error copying table data');
//     }
//   }, []);

//   // Handle Excel export
//   const handleExportExcel = useCallback(() => {
//     const success = exportToExcel(
//       filteredDeposits, 
//       depositHeaders, 
//       'deposit-report'
//     );
    
//     if (success) {
//       console.log('Excel export successful');
//     }
//   }, [filteredDeposits]);

//   // Handle PDF export
//   const handleExportPDF = useCallback(() => {
//     exportDepositToPDF(
//       filteredDeposits, 
//       pdfHeaders, 
//       'deposit-report', 
//       'Deposit Report'
//     );
//   }, [filteredDeposits]);

//   // Handle print
//   const handlePrint = useCallback(() => {
//     window.print();
//   }, []);

//   // Handle approve/reject action
//   const handleAction = useCallback((deposit, type) => {
//     setSelectedDeposit(deposit);
//     setActionType(type);
//     setNote('');
//     setActionModalVisible(true);
//   }, []);

//   // Submit approve/reject action
//   const submitAction = useCallback(async () => {
//     try {
//       setActionLoading(true);
      
//       const endpoint = `/deposit/${selectedDeposit._id}/${actionType}`;
//       const config = actionType === 'reject' 
//         ? { data: { note } }
//         : {};
      
//       const response = await api.put(endpoint, config);
      
//       if (response.data.success) {
//         const updatedDeposits = deposits.map(deposit =>
//           deposit._id === selectedDeposit._id
//             ? { 
//                 ...deposit, 
//                 status: actionType === 'approve' ? 'Approved' : 'Rejected',
//                 rejectionNote: actionType === 'reject' ? note : 'N/A'
//               }
//             : deposit
//         );
        
//         setDeposits(updatedDeposits);
//         setActionModalVisible(false);
//       } else {
//         throw new Error(response.data.message || 'Failed to process request');
//       }
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setActionLoading(false);
//     }
//   }, [selectedDeposit, actionType, note, deposits, api]);

//   // Pagination logic
//   const currentItems = React.useMemo(() => {
//     const indexOfLastItem = currentPage * itemsPerPage;
//     const indexOfFirstItem = indexOfLastItem - itemsPerPage;
//     return filteredDeposits.slice(indexOfFirstItem, indexOfLastItem);
//   }, [filteredDeposits, currentPage, itemsPerPage]);

//   const totalPages = Math.ceil(filteredDeposits.length / itemsPerPage);

//   // Get status badge color
//   const getStatusBadge = useCallback((status) => {
//     switch(status) {
//       case 'Approved':
//         return 'success';
//       case 'Rejected':
//         return 'danger';
//       case 'Pending':
//       default:
//         return 'warning';
//     }
//   }, []);

//   // Check if action buttons should be shown
//   const shouldShowActionButtons = useCallback((deposit) => {
//     return deposit.status === 'Pending' && deposit.method === 'MANUAL';
//   }, []);

//   if (loading) {
//     return (
//       <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
//         <CSpinner color="primary" size="lg" />
//         <span className="ms-2">Loading deposit data...</span>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <CAlert color="danger" className="m-3">
//         Error: {error}
//         <div className="mt-2">
//           <CButton color="primary" size="sm" onClick={fetchData}>
//             Retry
//           </CButton>
//         </div>
//       </CAlert>
//     );
//   }

//   return (
//     <div>
//       <h5 className="mb-0">Deposit Report</h5>
//       <CCard className='table-container'>
//         <CCardHeader className='card-header'>
//           <CRow className="align-items-center">
//             <CCol md={6} className="d-flex align-items-center">
//               <CButton className='bg-info text-white'>Deposit Report</CButton>
//             </CCol>
//             <CCol md={6} className="text-end">
//               <CFormInput
//                 type="text"
//                 placeholder="Search"
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 style={{maxWidth: '300px', display: 'inline-block'}}
//               />
//             </CCol>
//           </CRow>
//         </CCardHeader>
       
//         <CCardBody>
//           {/* Export buttons and status filter */}
//           <div className="d-flex justify-content-between mb-3">
//             <div>
//               <CButton 
//                 color="secondary" 
//                 size="sm" 
//                 className="me-1"
//                 onClick={handleCopyTableData}
//               >
//                 <CIcon icon={cilCopy} /> Copy
//               </CButton>
//               <CButton 
//                 color="secondary" 
//                 size="sm" 
//                 className="me-1"
//                 onClick={handleExportExcel}
//               >
//                 <CIcon icon={cilSpreadsheet}/> Excel
//               </CButton>
//               <CButton 
//                 color="secondary" 
//                 size="sm" 
//                 className="me-1"
//                 onClick={handleExportPDF}
//               >
//                 <CIcon icon={cilDescription}/> PDF
//               </CButton>
//               <CButton 
//                 color="secondary" 
//                 size="sm" 
//                 className="me-1"
//                 onClick={handlePrint}
//               >
//                 <CIcon icon={cilPrint}/> Print
//               </CButton>
              
//               <CDropdown variant="btn-group" className="me-1">
//                 <CDropdownToggle color="secondary" size="sm">
//                   Status: {statusFilter === 'all' ? 'All' : statusFilter}
//                 </CDropdownToggle>
//                 <CDropdownMenu>
//                   <CDropdownItem onClick={() => setStatusFilter('all')}>All Statuses</CDropdownItem>
//                   <CDropdownItem onClick={() => setStatusFilter('Pending')}>Pending</CDropdownItem>
//                   <CDropdownItem onClick={() => setStatusFilter('Approved')}>Approved</CDropdownItem>
//                   <CDropdownItem onClick={() => setStatusFilter('Rejected')}>Rejected</CDropdownItem>
//                 </CDropdownMenu>
//               </CDropdown>
//             </div>
//           </div>

//           {filteredDeposits.length === 0 ? (
//             <div className="text-center py-4">
//               {searchTerm || statusFilter !== 'all' ? 'No matching records found' : 'No deposit records available'}
//             </div>
//           ) : (
//             <>
//               <CTable striped bordered hover responsive className='responsive-table' ref={tableRef}>
//                 <CTableHead>
//                   <CTableRow>
//                     <CTableHeaderCell scope="col" onClick={() => handleSort('id')} className="sortable-header">
//                       # {getSortIcon('id')}
//                     </CTableHeaderCell>
//                     <CTableHeaderCell scope="col" onClick={() => handleSort('username')} className="sortable-header">
//                       Username {getSortIcon('username')}
//                     </CTableHeaderCell>
//                     <CTableHeaderCell scope="col" onClick={() => handleSort('mobileNo')} className="sortable-header">
//                       Mobile No {getSortIcon('mobileNo')}
//                     </CTableHeaderCell>
//                     <CTableHeaderCell scope="col" onClick={() => handleSort('amount')} className="sortable-header">
//                       Amount {getSortIcon('amount')}
//                     </CTableHeaderCell>
//                     <CTableHeaderCell scope="col" onClick={() => handleSort('method')} className="sortable-header">
//                       Method {getSortIcon('method')}
//                     </CTableHeaderCell>
//                     <CTableHeaderCell scope="col" onClick={() => handleSort('transactionId')} className="sortable-header">
//                       Transaction ID {getSortIcon('transactionId')}
//                     </CTableHeaderCell>
//                     <CTableHeaderCell scope="col" onClick={() => handleSort('orderId')} className="sortable-header">
//                       Order ID {getSortIcon('orderId')}
//                     </CTableHeaderCell>
//                     <CTableHeaderCell scope="col" onClick={() => handleSort('createdAt')} className="sortable-header">
//                       Created At {getSortIcon('createdAt')}
//                     </CTableHeaderCell>
//                     <CTableHeaderCell scope="col" onClick={() => handleSort('status')} className="sortable-header">
//                       Status {getSortIcon('status')}
//                     </CTableHeaderCell>
//                     <CTableHeaderCell scope="col" onClick={() => handleSort('rejectionNote')} className="sortable-header">
//                       Rejection Note {getSortIcon('rejectionNote')}
//                     </CTableHeaderCell>
//                     <CTableHeaderCell scope="col">
//                       Action
//                     </CTableHeaderCell>
//                   </CTableRow>
//                 </CTableHead>
//                 <CTableBody>
//                   {currentItems.map((deposit) => (
//                     <CTableRow key={deposit._id}>
//                       <CTableHeaderCell scope="row">{deposit.id}</CTableHeaderCell>
//                       <CTableDataCell>{deposit.username}</CTableDataCell>
//                       <CTableDataCell>{deposit.mobileNo}</CTableDataCell>
//                       <CTableDataCell>{deposit.amount}</CTableDataCell>
//                       <CTableDataCell>{deposit.method}</CTableDataCell>
//                       <CTableDataCell>{deposit.transactionId}</CTableDataCell>
//                       <CTableDataCell>{deposit.orderId}</CTableDataCell>
//                       <CTableDataCell>{deposit.createdAt}</CTableDataCell>
//                       <CTableDataCell>
//                         <CBadge color={getStatusBadge(deposit.status)}>
//                           {deposit.status}
//                         </CBadge>
//                       </CTableDataCell>
//                       <CTableDataCell>{deposit.rejectionNote}</CTableDataCell>
//                       <CTableDataCell>
//                         {shouldShowActionButtons(deposit) ? (
//                           <>
//                             <CButton
//                               color=""
//                               size="sm"
//                               className="me-2"
//                               style={{ color: 'white', fontSize: '14px', padding: '6px 12px' }}
//                               onClick={() => handleAction(deposit, 'approve')}
//                             >
//                               <CIcon icon={cilCheckCircle} className='bg-success' /> 
//                             </CButton>
//                             <CButton
//                               color=""
//                               size="sm"
//                               style={{ color: 'white', fontSize: '14px', padding: '6px 12px' }}
//                               onClick={() => handleAction(deposit, 'reject')}
//                             >
//                               <CIcon icon={cilXCircle} className='bg-danger'/>
//                             </CButton>
//                           </>
//                         ) : (
//                           <span className="text-muted">Action Taken</span>
//                         )}
//                       </CTableDataCell>
//                     </CTableRow>
//                   ))}
//                 </CTableBody>
//               </CTable>

//               {totalPages > 1 && (
//                 <CPagination align="end" className="mt-3">
//                   <CPaginationItem 
//                     disabled={currentPage === 1}
//                     onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
//                   >
//                     Previous
//                   </CPaginationItem>
                  
//                   {currentPage > 2 && (
//                     <CPaginationItem
//                       active={currentPage === 1}
//                       onClick={() => setCurrentPage(1)}
//                     >
//                       1
//                     </CPaginationItem>
//                   )}
                  
//                   {currentPage > 3 && (
//                     <CPaginationItem disabled>...</CPaginationItem>
//                   )}
                  
//                   {[...Array(totalPages)].map((_, index) => {
//                     const pageNumber = index + 1;
                    
//                     if (
//                       pageNumber > 0 && 
//                       pageNumber <= totalPages && 
//                       Math.abs(pageNumber - currentPage) <= 1
//                     ) {
//                       return (
//                         <CPaginationItem
//                           key={pageNumber}
//                           active={currentPage === pageNumber}
//                           onClick={() => setCurrentPage(pageNumber)}
//                         >
//                           {pageNumber}
//                         </CPaginationItem>
//                       );
//                     }
//                     return null;
//                   })}
                  
//                   {currentPage < totalPages - 2 && (
//                     <CPaginationItem disabled>...</CPaginationItem>
//                   )}
                  
//                   {totalPages > 1 && currentPage < totalPages - 1 && (
//                     <CPaginationItem
//                       active={currentPage === totalPages}
//                       onClick={() => setCurrentPage(totalPages)}
//                     >
//                       {totalPages}
//                     </CPaginationItem>
//                   )}
                  
//                   <CPaginationItem 
//                     disabled={currentPage === totalPages}
//                     onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
//                   >
//                     Next
//                   </CPaginationItem>
//                 </CPagination>
//               )}
//             </>
//           )}
//         </CCardBody>
//       </CCard>

//       {/* Action Modal */}
//       <CModal visible={actionModalVisible} onClose={() => setActionModalVisible(false)}>
//         <CModalHeader>
//           <CModalTitle>
//             {actionType === 'approve' ? 'Approve' : 'Reject'} Deposit Request
//           </CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           {actionType === 'reject' && (
//             <div className="mb-3">
//               <label htmlFor="note" className="form-label">Note (Required)</label>
//               <CFormTextarea
//                 id="note"
//                 rows="3"
//                 value={note}
//                 onChange={(e) => setNote(e.target.value)}
//                 required
//                 placeholder="Enter reason for rejection"
//               />
//             </div>
//           )}
//           {actionType === 'approve' && (
//             <p>Are you sure you want to approve this deposit request?</p>
//           )}
//         </CModalBody>
//         <CModalFooter>
//           <CButton color="secondary" onClick={() => setActionModalVisible(false)}>
//             Cancel
//           </CButton>
//           <CButton 
//             color={actionType === 'approve' ? 'success' : 'danger'} 
//             onClick={submitAction}
//             disabled={actionType === 'reject' && !note.trim()}
//           >
//             {actionLoading ? <CSpinner size="sm" /> : actionType === 'approve' ? 'Approve' : 'Reject'}
//           </CButton>
//         </CModalFooter>
//       </CModal>
//     </div>
//   );
// };

// export default DepositeReport;







// import '../../css/table.css';
// import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
// import {
//   CTable,
//   CTableHead,
//   CTableRow,
//   CTableHeaderCell,
//   CTableBody,
//   CTableDataCell,
//   CCard,
//   CCardBody,
//   CCardHeader,
//   CCol,
//   CRow,
//   CPagination,
//   CPaginationItem,
//   CButton,
//   CForm,
//   CFormInput,
//   CBadge,
//   CSpinner,
//   CAlert,
//   CDropdown,
//   CDropdownToggle,
//   CDropdownMenu,
//   CDropdownItem,
//   CModal,
//   CModalHeader,
//   CModalTitle,
//   CModalBody,
//   CModalFooter,
//   CFormTextarea
// } from '@coreui/react';
// import CIcon from '@coreui/icons-react';
// import { cilArrowTop, cilArrowBottom, cilCopy, cilPrint, cilDescription, cilSpreadsheet, cilCheckCircle, cilXCircle } from '@coreui/icons';
// import { exportToExcel } from '../excel/excelExport';
// import { exportDepositToPDF, depositHeaders as pdfHeaders } from '../pdf/depositePdf';
// import axios from 'axios';

// const DepositeReport = () => {
//   // Create axios instance with default config
//   const api = useMemo(() => axios.create({
//     baseURL: 'https://api.dmbossbusiness.com/api/v1/admin',
//     timeout: 10000,
//   }), []);

//   // Add request interceptor for auth token
//   useEffect(() => {
//     const requestInterceptor = api.interceptors.request.use(
//       (config) => {
//         const token = localStorage.getItem('authToken');
//         if (token) {
//           config.headers.Authorization = `Bearer ${token}`;
//         }
//         return config;
//       },
//       (error) => Promise.reject(error)
//     );

//     const responseInterceptor = api.interceptors.response.use(
//       (response) => response,
//       (error) => {
//         console.error('API Error:', error);
//         if (error.response?.status === 401) {
//           setError('Authentication failed. Please login again.');
//         } else if (error.code === 'ECONNABORTED') {
//           setError('Request timeout. Please try again.');
//         } else {
//           setError(error.message || 'An error occurred');
//         }
//         return Promise.reject(error);
//       }
//     );

//     return () => {
//       api.interceptors.request.eject(requestInterceptor);
//       api.interceptors.response.eject(responseInterceptor);
//     };
//   }, [api]);

//   const [deposits, setDeposits] = useState([]);
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' });
//   const [searchTerm, setSearchTerm] = useState('');
//   const [currentPage, setCurrentPage] = useState(1);
//   const [selectedDeposit, setSelectedDeposit] = useState(null);
//   const [actionType, setActionType] = useState('');
//   const [note, setNote] = useState('');
//   const [actionModalVisible, setActionModalVisible] = useState(false);
//   const [actionLoading, setActionLoading] = useState(false);
//   const [statusFilter, setStatusFilter] = useState('all');
//   const itemsPerPage = 10;
//   const tableRef = useRef(null);

//   // Define headers for Excel export
//   const depositHeaders = useMemo(() => [
//     { header: 'ID', key: 'id', width: 10 },
//     { header: 'Username', key: 'username', width: 20 },
//     { header: 'Mobile No', key: 'mobileNo', width: 15 },
//     { header: 'Amount', key: 'amount', width: 15 },
//     { header: 'Method', key: 'method', width: 15 },
//     { header: 'Transaction ID', key: 'transactionId', width: 20 },
//     { header: 'Order ID', key: 'orderId', width: 20 },
//     { header: 'Created At', key: 'createdAt', width: 20 },
//     { header: 'Status', key: 'status', width: 15 },
//     { header: 'Rejection Note', key: 'rejectionNote', width: 25 }
//   ], []);

//   // Memoized status determination
//   const getNonManualStatus = useCallback((deposit) => {
//     const methodDataMap = {
//       'Norapay': deposit.norapay,
//       'Finixpay': deposit.finixpay,
//       'Safeppay': deposit.safeppay
//     };

//     const methodData = methodDataMap[deposit.method];
//     if (methodData) {
//       if (methodData.last_status === 'APPROVED' || methodData.last_status === 'SUCCESS') {
//         return 'Approved';
//       } else if (methodData.last_status === 'REJECTED' || methodData.last_status === 'FAILED') {
//         return 'Rejected';
//       }
//     }
//     return 'Pending';
//   }, []);

//   // Memoized data transformation
//   const transformDepositData = useCallback((depositsData, userList) => {
//     return depositsData
//       .filter(deposit => {
//         if (deposit.method === 'MANUAL') return true;
//         const status = getNonManualStatus(deposit);
//         return status === 'Approved';
//       })
//       .map((deposit, index) => {
//         const user = userList.find(u => u.mobile === deposit.mobile);
        
//         let statusText = 'Pending';
//         if (deposit.method === 'MANUAL') {
//           if (deposit.status === 1) statusText = 'Approved';
//           if (deposit.status === 2) statusText = 'Rejected';
//         } else {
//           statusText = getNonManualStatus(deposit);
//         }
        
//         let orderId = 'N/A';
//         const methodDataMap = {
//           'Norapay': deposit.norapay,
//           'Finixpay': deposit.finixpay,
//           'Safeppay': deposit.safeppay
//         };
        
//         const methodData = methodDataMap[deposit.method];
//         if (methodData) {
//           orderId = methodData.orderid || 'N/A';
//         }
        
//         return {
//           id: index + 1,
//           _id: deposit._id,
//           username: user ? user.name : 'Unknown User',
//           mobileNo: deposit.mobile,
//           amount: deposit.amount,
//           method: deposit.method,
//           transactionId: deposit.transaction_id || 'N/A',
//           orderId: orderId,
//           createdAt: new Date(deposit.created_at).toLocaleString(),
//           status: statusText,
//           originalStatus: deposit.status,
//           rejectionNote: deposit.rejection_note || 'N/A',
//           rawData: deposit
//         };
//       });
//   }, [getNonManualStatus]);

//   // Fetch users and deposits in parallel
//   const fetchData = useCallback(async () => {
//     try {
//       setLoading(true);
//       setError(null);

//       const [usersResponse, depositsResponse] = await Promise.all([
//         api.get('/users'),
//         api.get('/deposit')
//       ]);

//       if (usersResponse.data?.success && depositsResponse.data?.success) {
//         const userList = usersResponse.data.data;
//         const depositsData = depositsResponse.data.deposits;
        
//         setUsers(userList);
//         const transformedData = transformDepositData(depositsData, userList);
//         setDeposits(transformedData);
//       } else {
//         throw new Error('Failed to fetch data from server');
//       }
//     } catch (err) {
//       console.error('Error fetching data:', err);
//       // Error is handled by interceptor
//     } finally {
//       setLoading(false);
//     }
//   }, [api, transformDepositData]);

//   // Fetch data on component mount
//   useEffect(() => {
//     fetchData();
//   }, [fetchData]);

//   // Optimized sorting
//   const handleSort = useCallback((key) => {
//     setSortConfig(prevConfig => {
//       const direction = prevConfig.key === key && prevConfig.direction === 'ascending' 
//         ? 'descending' 
//         : 'ascending';
      
//       return { key, direction };
//     });

//     setDeposits(prevDeposits => {
//       const sortedDeposits = [...prevDeposits].sort((a, b) => {
//         // Handle numeric sorting for amount and id
//         if (key === 'amount' || key === 'id') {
//           return sortConfig.direction === 'ascending' ? a[key] - b[key] : b[key] - a[key];
//         }
        
//         // Handle string sorting for other fields
//         const aValue = a[key] || '';
//         const bValue = b[key] || '';
        
//         if (aValue < bValue) {
//           return sortConfig.direction === 'ascending' ? -1 : 1;
//         }
//         if (aValue > bValue) {
//           return sortConfig.direction === 'ascending' ? 1 : -1;
//         }
//         return 0;
//       });

//       return sortedDeposits;
//     });
//   }, [sortConfig.direction]);

//   // Get sort icon for a column
//   const getSortIcon = useCallback((key) => {
//     if (sortConfig.key !== key) {
//       return null;
//     }
//     return sortConfig.direction === 'ascending'
//       ? <CIcon icon={cilArrowTop} className="ms-1" />
//       : <CIcon icon={cilArrowBottom} className="ms-1" />;
//   }, [sortConfig]);

//   // Memoized filtered deposits
//   const filteredDeposits = useMemo(() => {
//     return deposits.filter(deposit => {
//       if (statusFilter !== 'all' && deposit.status !== statusFilter) {
//         return false;
//       }
      
//       return Object.values(deposit).some(value =>
//         value && value.toString().toLowerCase().includes(searchTerm.toLowerCase())
//       );
//     });
//   }, [deposits, searchTerm, statusFilter]);

//   // Function to copy table data to clipboard
//   const handleCopyTableData = useCallback(() => {
//     try {
//       const rows = Array.from(tableRef.current.querySelectorAll('tbody tr'));
//       const tableData = rows.map(row => {
//         const cells = Array.from(row.querySelectorAll('td, th'));
//         return cells.map(cell => cell.textContent.trim()).join('\t');
//       }).join('\n');
      
//       const headerCells = Array.from(tableRef.current.querySelectorAll('thead th'));
//       const headerRow = headerCells.map(cell => cell.textContent.trim()).join('\t');
//       const fullTableData = `${headerRow}\n${tableData}`;
      
//       navigator.clipboard.writeText(fullTableData)
//         .then(() => {
//           alert('Table data copied to clipboard!');
//         })
//         .catch(err => {
//           console.error('Failed to copy: ', err);
//           alert('Failed to copy table data');
//         });
//     } catch (error) {
//       console.error('Error copying table data: ', error);
//       alert('Error copying table data');
//     }
//   }, []);

//   // Handle Excel export
//   const handleExportExcel = useCallback(() => {
//     const success = exportToExcel(
//       filteredDeposits, 
//       depositHeaders, 
//       'deposit-report'
//     );
    
//     if (success) {
//       console.log('Excel export successful');
//     }
//   }, [filteredDeposits, depositHeaders]);

//   // Handle PDF export
//   const handleExportPDF = useCallback(() => {
//     exportDepositToPDF(
//       filteredDeposits, 
//       pdfHeaders, 
//       'deposit-report', 
//       'Deposit Report'
//     );
//   }, [filteredDeposits]);

//   // Handle print
//   const handlePrint = useCallback(() => {
//     window.print();
//   }, []);

//   // Handle approve/reject action
//   const handleAction = useCallback((deposit, type) => {
//     setSelectedDeposit(deposit);
//     setActionType(type);
//     setNote('');
//     setActionModalVisible(true);
//   }, []);

//   // Submit approve/reject action
//   const submitAction = useCallback(async () => {
//     try {
//       setActionLoading(true);
      
//       const endpoint = `/deposit/${selectedDeposit._id}/${actionType}`;
//       const config = actionType === 'reject' 
//         ? { data: { note } }
//         : {};
      
//       const response = await api.put(endpoint, config);
      
//       if (response.data.success) {
//         const updatedDeposits = deposits.map(deposit =>
//           deposit._id === selectedDeposit._id
//             ? { 
//                 ...deposit, 
//                 status: actionType === 'approve' ? 'Approved' : 'Rejected',
//                 rejectionNote: actionType === 'reject' ? note : 'N/A'
//               }
//             : deposit
//         );
        
//         setDeposits(updatedDeposits);
//         setActionModalVisible(false);
//       } else {
//         throw new Error(response.data.message || 'Failed to process request');
//       }
//     } catch (err) {
//       console.error('Action error:', err);
//     } finally {
//       setActionLoading(false);
//     }
//   }, [selectedDeposit, actionType, note, deposits, api]);

//   // Pagination logic
//   const currentItems = useMemo(() => {
//     const indexOfLastItem = currentPage * itemsPerPage;
//     const indexOfFirstItem = indexOfLastItem - itemsPerPage;
//     return filteredDeposits.slice(indexOfFirstItem, indexOfLastItem);
//   }, [filteredDeposits, currentPage, itemsPerPage]);

//   const totalPages = Math.ceil(filteredDeposits.length / itemsPerPage);

//   // Get status badge color
//   const getStatusBadge = useCallback((status) => {
//     switch(status) {
//       case 'Approved':
//         return 'success';
//       case 'Rejected':
//         return 'danger';
//       case 'Pending':
//       default:
//         return 'warning';
//     }
//   }, []);

//   // Check if action buttons should be shown
//   const shouldShowActionButtons = useCallback((deposit) => {
//     return deposit.status === 'Pending' && deposit.method === 'MANUAL';
//   }, []);

//   // Memoized table headers
//   const tableHeaders = useMemo(() => [
//     { key: 'id', label: '#' },
//     { key: 'username', label: 'Username' },
//     { key: 'mobileNo', label: 'Mobile No' },
//     { key: 'amount', label: 'Amount' },
//     { key: 'method', label: 'Method' },
//     { key: 'transactionId', label: 'Transaction ID' },
//     { key: 'orderId', label: 'Order ID' },
//     { key: 'createdAt', label: 'Created At' },
//     { key: 'status', label: 'Status' },
//     { key: 'rejectionNote', label: 'Rejection Note' }
//   ], []);

//   // Memoized export buttons and status filter
//   const exportButtons = useMemo(() => (
//     <div className="d-flex justify-content-between mb-3">
//       <div>
//         <CButton 
//           color="secondary" 
//           size="sm" 
//           className="me-1"
//           onClick={handleCopyTableData}
//         >
//           <CIcon icon={cilCopy} /> Copy
//         </CButton>
//         <CButton 
//           color="secondary" 
//           size="sm" 
//           className="me-1"
//           onClick={handleExportExcel}
//         >
//           <CIcon icon={cilSpreadsheet}/> Excel
//         </CButton>
//         <CButton 
//           color="secondary" 
//           size="sm" 
//           className="me-1"
//           onClick={handleExportPDF}
//         >
//           <CIcon icon={cilDescription}/> PDF
//         </CButton>
//         <CButton 
//           color="secondary" 
//           size="sm" 
//           className="me-1"
//           onClick={handlePrint}
//         >
//           <CIcon icon={cilPrint}/> Print
//         </CButton>
        
//         <CDropdown variant="btn-group" className="me-1">
//           <CDropdownToggle color="secondary" size="sm">
//             Status: {statusFilter === 'all' ? 'All' : statusFilter}
//           </CDropdownToggle>
//           <CDropdownMenu>
//             <CDropdownItem onClick={() => setStatusFilter('all')}>All Statuses</CDropdownItem>
//             <CDropdownItem onClick={() => setStatusFilter('Pending')}>Pending</CDropdownItem>
//             <CDropdownItem onClick={() => setStatusFilter('Approved')}>Approved</CDropdownItem>
//             <CDropdownItem onClick={() => setStatusFilter('Rejected')}>Rejected</CDropdownItem>
//           </CDropdownMenu>
//         </CDropdown>
//       </div>
//     </div>
//   ), [statusFilter, handleCopyTableData, handleExportExcel, handleExportPDF, handlePrint]);

//   // Memoized table rows
//   const tableRows = useMemo(() => 
//     currentItems.map((deposit) => (
//       <CTableRow key={deposit._id}>
//         <CTableHeaderCell scope="row">{deposit.id}</CTableHeaderCell>
//         <CTableDataCell>{deposit.username}</CTableDataCell>
//         <CTableDataCell>{deposit.mobileNo}</CTableDataCell>
//         <CTableDataCell>{deposit.amount}</CTableDataCell>
//         <CTableDataCell>{deposit.method}</CTableDataCell>
//         <CTableDataCell>{deposit.transactionId}</CTableDataCell>
//         <CTableDataCell>{deposit.orderId}</CTableDataCell>
//         <CTableDataCell>{deposit.createdAt}</CTableDataCell>
//         <CTableDataCell>
//           <CBadge color={getStatusBadge(deposit.status)}>
//             {deposit.status}
//           </CBadge>
//         </CTableDataCell>
//         <CTableDataCell>{deposit.rejectionNote}</CTableDataCell>
//         <CTableDataCell>
//           {shouldShowActionButtons(deposit) ? (
//             <>
//               <CButton
//                 color=""
//                 size="sm"
//                 className="me-2"
//                 style={{ color: 'white', fontSize: '14px', padding: '6px 12px' }}
//                 onClick={() => handleAction(deposit, 'approve')}
//               >
//                 <CIcon icon={cilCheckCircle} className='bg-success' /> 
//               </CButton>
//               <CButton
//                 color=""
//                 size="sm"
//                 style={{ color: 'white', fontSize: '14px', padding: '6px 12px' }}
//                 onClick={() => handleAction(deposit, 'reject')}
//               >
//                 <CIcon icon={cilXCircle} className='bg-danger'/>
//               </CButton>
//             </>
//           ) : (
//             <span className="text-muted">Action Taken</span>
//           )}
//         </CTableDataCell>
//       </CTableRow>
//     )), [currentItems, getStatusBadge, shouldShowActionButtons, handleAction]
//   );

//   // Memoized action modal
//   const actionModal = useMemo(() => (
//     <CModal visible={actionModalVisible} onClose={() => setActionModalVisible(false)}>
//       <CModalHeader>
//         <CModalTitle>
//           {actionType === 'approve' ? 'Approve' : 'Reject'} Deposit Request
//         </CModalTitle>
//       </CModalHeader>
//       <CModalBody>
//         {actionType === 'reject' && (
//           <div className="mb-3">
//             <label htmlFor="note" className="form-label">Note (Required)</label>
//             <CFormTextarea
//               id="note"
//               rows="3"
//               value={note}
//               onChange={(e) => setNote(e.target.value)}
//               required
//               placeholder="Enter reason for rejection"
//             />
//           </div>
//         )}
//         {actionType === 'approve' && (
//           <p>Are you sure you want to approve this deposit request?</p>
//         )}
//       </CModalBody>
//       <CModalFooter>
//         <CButton color="secondary" onClick={() => setActionModalVisible(false)}>
//           Cancel
//         </CButton>
//         <CButton 
//           color={actionType === 'approve' ? 'success' : 'danger'} 
//           onClick={submitAction}
//           disabled={actionType === 'reject' && !note.trim()}
//         >
//           {actionLoading ? <CSpinner size="sm" /> : actionType === 'approve' ? 'Approve' : 'Reject'}
//         </CButton>
//       </CModalFooter>
//     </CModal>
//   ), [actionModalVisible, actionType, note, actionLoading, submitAction]);

//   if (loading) {
//     return (
//       <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
//         <CSpinner color="primary" size="lg" />
//         <span className="ms-2">Loading deposit data...</span>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <CAlert color="danger" className="m-3" onClose={() => setError(null)}>
//         Error: {error}
//         <div className="mt-2">
//           <CButton color="primary" size="sm" onClick={fetchData}>
//             Retry
//           </CButton>
//         </div>
//       </CAlert>
//     );
//   }

//   return (
//     <div>
//       <h5 className="mb-0">Deposit Report</h5>
//       <CCard className='table-container'>
//         <CCardHeader className='card-header'>
//           <CRow className="align-items-center">
//             <CCol md={6} className="d-flex align-items-center">
//               <CButton className='bg-info text-white'>Deposit Report</CButton>
//             </CCol>
//             <CCol md={6} className="text-end">
//               <CFormInput
//                 type="text"
//                 placeholder="Search"
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 style={{maxWidth: '300px', display: 'inline-block'}}
//               />
//             </CCol>
//           </CRow>
//         </CCardHeader>
       
//         <CCardBody>
//           {exportButtons}

//           {filteredDeposits.length === 0 ? (
//             <div className="text-center py-4">
//               {searchTerm || statusFilter !== 'all' ? 'No matching records found' : 'No deposit records available'}
//             </div>
//           ) : (
//             <>
//               <CTable striped bordered hover responsive className='responsive-table' ref={tableRef}>
//                 <CTableHead>
//                   <CTableRow>
//                     {tableHeaders.map((header) => (
//                       <CTableHeaderCell 
//                         key={header.key}
//                         scope="col" 
//                         onClick={() => handleSort(header.key)} 
//                         className="sortable-header"
//                       >
//                         {header.label} {getSortIcon(header.key)}
//                       </CTableHeaderCell>
//                     ))}
//                     <CTableHeaderCell scope="col">
//                       Action
//                     </CTableHeaderCell>
//                   </CTableRow>
//                 </CTableHead>
//                 <CTableBody>
//                   {tableRows}
//                 </CTableBody>
//               </CTable>

//               {totalPages > 1 && (
//                 <CPagination align="end" className="mt-3">
//                   <CPaginationItem 
//                     disabled={currentPage === 1}
//                     onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
//                   >
//                     Previous
//                   </CPaginationItem>
                  
//                   {currentPage > 2 && (
//                     <CPaginationItem
//                       active={currentPage === 1}
//                       onClick={() => setCurrentPage(1)}
//                     >
//                       1
//                     </CPaginationItem>
//                   )}
                  
//                   {currentPage > 3 && (
//                     <CPaginationItem disabled>...</CPaginationItem>
//                   )}
                  
//                   {[...Array(totalPages)].map((_, index) => {
//                     const pageNumber = index + 1;
                    
//                     if (
//                       pageNumber > 0 && 
//                       pageNumber <= totalPages && 
//                       Math.abs(pageNumber - currentPage) <= 1
//                     ) {
//                       return (
//                         <CPaginationItem
//                           key={pageNumber}
//                           active={currentPage === pageNumber}
//                           onClick={() => setCurrentPage(pageNumber)}
//                         >
//                           {pageNumber}
//                         </CPaginationItem>
//                       );
//                     }
//                     return null;
//                   })}
                  
//                   {currentPage < totalPages - 2 && (
//                     <CPaginationItem disabled>...</CPaginationItem>
//                   )}
                  
//                   {totalPages > 1 && currentPage < totalPages - 1 && (
//                     <CPaginationItem
//                       active={currentPage === totalPages}
//                       onClick={() => setCurrentPage(totalPages)}
//                     >
//                       {totalPages}
//                     </CPaginationItem>
//                   )}
                  
//                   <CPaginationItem 
//                     disabled={currentPage === totalPages}
//                     onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
//                   >
//                     Next
//                   </CPaginationItem>
//                 </CPagination>
//               )}
//             </>
//           )}
//         </CCardBody>
//       </CCard>

//       {/* Action Modal */}
//       {actionModal}
//     </div>
//   );
// };

// export default DepositeReport;