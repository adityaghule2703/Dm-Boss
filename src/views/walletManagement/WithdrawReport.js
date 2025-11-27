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
//   CButton,
//   CFormInput,
//   CCol,
//   CRow,
//   CDropdown,
//   CDropdownToggle,
//   CDropdownMenu,
//   CDropdownItem,
//   CPagination,
//   CPaginationItem,
//   CInputGroup,
//   CFormLabel,
//   CModal,
//   CModalHeader,
//   CModalTitle,
//   CModalBody,
//   CModalFooter,
//   CBadge,
//   CSpinner
// } from '@coreui/react';
// import CIcon from '@coreui/icons-react';
// import {
//   cilCopy,
//   cilPrint,
//   cilDescription,
//   cilSpreadsheet,
//   cilListFilter,
//   cilArrowTop,
//   cilArrowBottom,
//   cilPencil,
//   cilTrash,
//   cilCheckCircle,
//   cilX,
//   cilZoom
// } from '@coreui/icons';
// import { exportToExcel, withdrawalHeaders } from '../excel/excelExport';
// import { exportWithdrawToPDF, withdrawHeaders } from '../pdf/withdrawPdf';

// const WithdrawReport = () => {
//   const [withdrawals, setWithdrawals] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' });
//   const [searchTerm, setSearchTerm] = useState('');
//   const [selectedWithdrawal, setSelectedWithdrawal] = useState(null);
//   const [detailsModalVisible, setDetailsModalVisible] = useState(false);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [statusFilter, setStatusFilter] = useState('all');
//   const itemsPerPage = 10;
//   const tableRef = useRef(null);

//   // Fetch withdrawals from API
//   useEffect(() => {
//     const fetchWithdrawals = async () => {
//       try {
//         setLoading(true);
//         const authToken = localStorage.getItem('authToken');
//         const response = await fetch('https://api.dmbossbusiness.com/api/v1/admin/withdraw', {
//           headers: {
//             'Authorization': `Bearer ${authToken}`
//           }
//         });
        
//         if (!response.ok) {
//           throw new Error('Failed to fetch withdrawals');
//         }
        
//         const data = await response.json();
//         if (data.success) {
//           setWithdrawals(data.data);
//         } else {
//           throw new Error(data.msg || 'Failed to fetch withdrawals');
//         }
//       } catch (err) {
//         setError(err.message);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchWithdrawals();
//   }, []);

//   const handlePDFExport = () => {
//     exportWithdrawToPDF(
//       filteredWithdrawals, 
//       withdrawHeaders, 
//       'withdraw-report', 
//       'Withdrawal Report'
//     );
//   };

//   // Handle sorting
//   const handleSort = (key) => {
//     let direction = 'ascending';
//     if (sortConfig.key === key && sortConfig.direction === 'ascending') {
//       direction = 'descending';
//     }
//     setSortConfig({ key, direction });

//     const sortedWithdrawals = [...withdrawals].sort((a, b) => {
//       if (a[key] < b[key]) {
//         return direction === 'ascending' ? -1 : 1;
//       }
//       if (a[key] > b[key]) {
//         return direction === 'ascending' ? 1 : -1;
//       }
//       return 0;
//     });

//     setWithdrawals(sortedWithdrawals);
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

//   // Get transaction ID based on payment method
//   const getTransactionId = (withdrawal) => {
//     if (withdrawal.payoutGatewayId) {
//       return withdrawal.payoutGatewayId; // For SafePPay
//     } else if (withdrawal.payoutOrderId) {
//       return withdrawal.payoutOrderId; // For FinixPay
//     } else if (withdrawal.payoutProvider) {
//       return withdrawal.payoutProvider; // For manual
//     } else if (withdrawal.payout?.transaction_id) {
//       return withdrawal.payout.transaction_id;
//     }
//     return null;
//   };

//   // Get note display with color coding
//   const getNoteDisplay = (withdrawal) => {
//     const noteText = withdrawal.rejection_note || withdrawal.note;
    
//     if (!noteText) return '-';
    
//     // Color based on status
//     if (withdrawal.status === 1) {
//       return <span className="text-success">{noteText}</span>;
//     } else if (withdrawal.status === 2) {
//       return <span className="text-danger">{noteText}</span>;
//     }
    
//     return noteText;
//   };

//   // Filter withdrawals based on search term and status
//   const filteredWithdrawals = withdrawals.filter(withdrawal => {
//     // Apply status filter
//     if (statusFilter !== 'all' && withdrawal.status.toString() !== statusFilter) {
//       return false;
//     }
    
//     // Apply search term filter
//     return Object.values(withdrawal).some(value =>
//       value && value.toString().toLowerCase().includes(searchTerm.toLowerCase())
//     );
//   });

//   // Handle view details
//   const handleViewDetails = (withdrawal) => {
//     setSelectedWithdrawal(withdrawal);
//     setDetailsModalVisible(true);
//   };

//   // Get status text and color
//   const getStatusInfo = (status) => {
//     switch(status) {
//       case 1:
//         return { text: 'Approved', color: 'success' };
//       case 2:
//         return { text: 'Rejected', color: 'danger' };
//       case 0:
//       default:
//         return { text: 'Pending', color: 'warning' };
//     }
//   };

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
//       filteredWithdrawals, 
//       withdrawalHeaders, 
//       'withdraw-report'
//     );
    
//     if (success) {
//       console.log('Excel export successful');
//     }
//   };

//   // Pagination logic
//   const indexOfLastItem = currentPage * itemsPerPage;
//   const indexOfFirstItem = indexOfLastItem - itemsPerPage;
//   const currentItems = filteredWithdrawals.slice(indexOfFirstItem, indexOfLastItem);
//   const totalPages = Math.ceil(filteredWithdrawals.length / itemsPerPage);

//   const paginate = (pageNumber) => setCurrentPage(pageNumber);

//   if (loading) {
//     return (
//       <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
//         <CSpinner color="info" />
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="alert alert-danger" role="alert">
//         Error: {error}
//       </div>
//     );
//   }

//   return (
//     <div>
//       <h5>Withdraw Report</h5>
//       <CCard className='table-container mt-4'>
//         <CCardHeader className='card-header'>
//           <CRow className="align-items-center">
//             <CCol md={6} className="d-flex align-items-center">
//               <CButton color='info' className='text-white'>
//                 Withdraw Report
//               </CButton>
//             </CCol>
//           </CRow>
//         </CCardHeader>
       
//         <CCardBody>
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
//                 onClick={handlePDFExport}
//               >
//                 <CIcon icon={cilDescription}/> PDF
//               </CButton>
              
//               {/* Status Filter Dropdown */}
//               <CDropdown variant="btn-group" className="me-1">
//                 <CDropdownToggle color="secondary" size="sm">
//                   <CIcon icon={cilListFilter} /> Status: {statusFilter === 'all' ? 'All' : getStatusInfo(parseInt(statusFilter)).text}
//                 </CDropdownToggle>
//                 <CDropdownMenu>
//                   <CDropdownItem onClick={() => setStatusFilter('all')}>All Statuses</CDropdownItem>
//                   <CDropdownItem onClick={() => setStatusFilter('0')}>Pending</CDropdownItem>
//                   <CDropdownItem onClick={() => setStatusFilter('1')}>Approved</CDropdownItem>
//                   <CDropdownItem onClick={() => setStatusFilter('2')}>Rejected</CDropdownItem>
//                 </CDropdownMenu>
//               </CDropdown>
//             </div>
//             <div>
//               <CFormInput
//                 type="text"
//                 placeholder="Search"
//                 style={{maxWidth: '350px'}}
//                 className="d-inline-block"
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//               />
//             </div>
//           </div>
         
//           <CTable 
//             striped 
//             bordered 
//             hover 
//             responsive 
//             className='responsive-table'
//             ref={tableRef}
//           >
//             <CTableHead>
//               <CTableRow>
//                 <CTableHeaderCell scope="col" onClick={() => handleSort('_id')} className="sortable-header">
//                   # {getSortIcon('_id')}
//                 </CTableHeaderCell>
//                 <CTableHeaderCell scope="col" onClick={() => handleSort('userMobile')} className="sortable-header">
//                   User Mobile {getSortIcon('userMobile')}
//                 </CTableHeaderCell>
//                 <CTableHeaderCell scope="col" onClick={() => handleSort('amount')} className="sortable-header">
//                   Amount {getSortIcon('amount')}
//                 </CTableHeaderCell>
//                 <CTableHeaderCell scope="col" onClick={() => handleSort('mode')} className="sortable-header">
//                   Mode {getSortIcon('mode')}
//                 </CTableHeaderCell>
//                 <CTableHeaderCell scope="col" onClick={() => handleSort('createdAt')} className="sortable-header">
//                   Date & Time {getSortIcon('createdAt')}
//                 </CTableHeaderCell>
//                 <CTableHeaderCell scope="col">
//                   Status
//                 </CTableHeaderCell>
//                 <CTableHeaderCell scope="col">
//                   Transaction ID
//                 </CTableHeaderCell>
//                 <CTableHeaderCell scope="col">
//                   Note
//                 </CTableHeaderCell>
//                 <CTableHeaderCell scope="col">
//                   Actions
//                 </CTableHeaderCell>
//               </CTableRow>
//             </CTableHead>
//             <CTableBody>
//               {currentItems.length > 0 ? (
//                 currentItems.map((withdrawal, index) => {
//                   const statusInfo = getStatusInfo(withdrawal.status);
//                   const transactionId = getTransactionId(withdrawal);
                  
//                   return (
//                     <CTableRow key={withdrawal._id}>
//                       <CTableHeaderCell scope="row">{indexOfFirstItem + index + 1}</CTableHeaderCell>
//                       <CTableDataCell>{withdrawal.userMobile}</CTableDataCell>
//                       <CTableDataCell>{withdrawal.amount}</CTableDataCell>
//                       <CTableDataCell>{withdrawal.mode}</CTableDataCell>
//                       <CTableDataCell>{new Date(withdrawal.createdAt).toLocaleString()}</CTableDataCell>
//                       <CTableDataCell>
//                         <CBadge color={statusInfo.color}>{statusInfo.text}</CBadge>
//                       </CTableDataCell>
//                       <CTableDataCell>
//                         {transactionId ? (
//                           <span className="text-primary" style={{ fontSize: '0.85rem', fontFamily: 'monospace' }}>
//                             {transactionId}
//                           </span>
//                         ) : (
//                           <span className="text-muted">-</span>
//                         )}
//                       </CTableDataCell>
//                       <CTableDataCell>
//                         {getNoteDisplay(withdrawal)}
//                       </CTableDataCell>
//                       <CTableDataCell>
//                         <CButton 
//                           color="info" 
//                           size="sm" 
//                           className="text-white"
//                           onClick={() => handleViewDetails(withdrawal)}
//                         >
//                           <CIcon icon={cilZoom} /> View
//                         </CButton>
//                       </CTableDataCell>
//                     </CTableRow>
//                   );
//                 })
//               ) : (
//                 <CTableRow>
//                   <CTableDataCell colSpan="9" className="text-center">
//                     No withdrawal requests found
//                   </CTableDataCell>
//                 </CTableRow>
//               )}
//             </CTableBody>
//           </CTable>
          
//           {filteredWithdrawals.length > itemsPerPage && (
//             <CPagination align="end" className="mt-2">
//               <CPaginationItem 
//                 disabled={currentPage === 1}
//                 onClick={() => paginate(currentPage - 1)}
//               >
//                 Previous
//               </CPaginationItem>
              
//               {/* Calculate which page numbers to show */}
//               {(() => {
//                 const pageNumbers = [];
//                 const maxVisiblePages = 5;
//                 let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
//                 const endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
                
//                 // Adjust startPage if we're near the end
//                 if (endPage - startPage + 1 < maxVisiblePages) {
//                   startPage = Math.max(1, endPage - maxVisiblePages + 1);
//                 }
                
//                 // Generate page numbers
//                 for (let i = startPage; i <= endPage; i++) {
//                   pageNumbers.push(
//                     <CPaginationItem
//                       key={i}
//                       active={i === currentPage}
//                       onClick={() => paginate(i)}
//                     >
//                       {i}
//                     </CPaginationItem>
//                   );
//                 }
                
//                 return pageNumbers;
//               })()}
              
//               <CPaginationItem 
//                 disabled={currentPage === totalPages}
//                 onClick={() => paginate(currentPage + 1)}
//               >
//                 Next
//               </CPaginationItem>
//             </CPagination>
//           )}
//         </CCardBody>
//       </CCard>

//       {/* Details Modal */}
//       <CModal 
//         visible={detailsModalVisible} 
//         onClose={() => setDetailsModalVisible(false)}
//         size="lg"
//       >
//         <CModalHeader>
//           <CModalTitle>Withdrawal Request Details</CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           {selectedWithdrawal && (
//             <CRow>
//               <CCol md={6}>
//                 <CTable striped responsive>
//                   <CTableBody>
//                     <CTableRow>
//                       <CTableHeaderCell>User Mobile</CTableHeaderCell>
//                       <CTableDataCell>{selectedWithdrawal.userMobile}</CTableDataCell>
//                     </CTableRow>
//                     <CTableRow>
//                       <CTableHeaderCell>Amount</CTableHeaderCell>
//                       <CTableDataCell>{selectedWithdrawal.amount}</CTableDataCell>
//                     </CTableRow>
//                     <CTableRow>
//                       <CTableHeaderCell>Mode</CTableHeaderCell>
//                       <CTableDataCell>{selectedWithdrawal.mode}</CTableDataCell>
//                     </CTableRow>
//                     <CTableRow>
//                       <CTableHeaderCell>Date & Time</CTableHeaderCell>
//                       <CTableDataCell>{new Date(selectedWithdrawal.createdAt).toLocaleString()}</CTableDataCell>
//                     </CTableRow>
//                     <CTableRow>
//                       <CTableHeaderCell>Status</CTableHeaderCell>
//                       <CTableDataCell>
//                         <CBadge color={getStatusInfo(selectedWithdrawal.status).color}>
//                           {getStatusInfo(selectedWithdrawal.status).text}
//                         </CBadge>
//                       </CTableDataCell>
//                     </CTableRow>
//                     <CTableRow>
//                       <CTableHeaderCell>Transaction ID</CTableHeaderCell>
//                       <CTableDataCell>
//                         {getTransactionId(selectedWithdrawal) ? (
//                           <span className="text-primary" style={{ fontFamily: 'monospace' }}>
//                             {getTransactionId(selectedWithdrawal)}
//                           </span>
//                         ) : (
//                           <span className="text-muted">Not available</span>
//                         )}
//                       </CTableDataCell>
//                     </CTableRow>
//                     <CTableRow>
//                       <CTableHeaderCell>Note</CTableHeaderCell>
//                       <CTableDataCell>
//                         {getNoteDisplay(selectedWithdrawal)}
//                       </CTableDataCell>
//                     </CTableRow>
//                   </CTableBody>
//                 </CTable>
//               </CCol>
              
//               <CCol md={6}>
//                 {selectedWithdrawal.details && (
//                   <CTable striped responsive>
//                     <CTableBody>
//                       <CTableRow>
//                         <CTableHeaderCell colSpan="2" className="text-center">
//                           <strong>Payment Details</strong>
//                         </CTableHeaderCell>
//                       </CTableRow>
//                       {selectedWithdrawal.details.name && (
//                         <CTableRow>
//                           <CTableHeaderCell>Account Name</CTableHeaderCell>
//                           <CTableDataCell>{selectedWithdrawal.details.name}</CTableDataCell>
//                         </CTableRow>
//                       )}
//                       {selectedWithdrawal.details.acno && (
//                         <CTableRow>
//                           <CTableHeaderCell>Account Number</CTableHeaderCell>
//                           <CTableDataCell>{selectedWithdrawal.details.acno}</CTableDataCell>
//                         </CTableRow>
//                       )}
//                       {selectedWithdrawal.details.ifsc && (
//                         <CTableRow>
//                           <CTableHeaderCell>IFSC Code</CTableHeaderCell>
//                           <CTableDataCell>{selectedWithdrawal.details.ifsc}</CTableDataCell>
//                         </CTableRow>
//                       )}
//                       {selectedWithdrawal.details.bank && (
//                         <CTableRow>
//                           <CTableHeaderCell>Bank Name</CTableHeaderCell>
//                           <CTableDataCell>{selectedWithdrawal.details.bank}</CTableDataCell>
//                         </CTableRow>
//                       )}
//                       {selectedWithdrawal.details.upi && (
//                         <CTableRow>
//                           <CTableHeaderCell>UPI ID</CTableHeaderCell>
//                           <CTableDataCell>{selectedWithdrawal.details.upi}</CTableDataCell>
//                         </CTableRow>
//                       )}
//                       {selectedWithdrawal.details.phonepe && (
//                         <CTableRow>
//                           <CTableHeaderCell>PhonePe</CTableHeaderCell>
//                           <CTableDataCell>{selectedWithdrawal.details.phonepe}</CTableDataCell>
//                         </CTableRow>
//                       )}
//                       {selectedWithdrawal.details.paytm && (
//                         <CTableRow>
//                           <CTableHeaderCell>PayTM</CTableHeaderCell>
//                           <CTableDataCell>{selectedWithdrawal.details.paytm}</CTableDataCell>
//                         </CTableRow>
//                       )}
//                       {selectedWithdrawal.details.gpay && (
//                         <CTableRow>
//                           <CTableHeaderCell>Google Pay</CTableHeaderCell>
//                           <CTableDataCell>{selectedWithdrawal.details.gpay}</CTableDataCell>
//                         </CTableRow>
//                       )}
//                     </CTableBody>
//                   </CTable>
//                 )}
//               </CCol>
//             </CRow>
//           )}
//         </CModalBody>
//         <CModalFooter>
//           <CButton color="secondary" onClick={() => setDetailsModalVisible(false)}>
//             Close
//           </CButton>
//         </CModalFooter>
//       </CModal>
//     </div>
//   );
// };

// export default WithdrawReport;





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
  CButton,
  CFormInput,
  CCol,
  CRow,
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
  CPagination,
  CPaginationItem,
  CInputGroup,
  CFormLabel,
  CModal,
  CModalHeader,
  CModalTitle,
  CModalBody,
  CModalFooter,
  CBadge,
  CSpinner,
  CAlert,
  CFormSelect,
  CInputGroupText
} from '@coreui/react';
import CIcon from '@coreui/icons-react';
import {
  cilCopy,
  cilPrint,
  cilDescription,
  cilSpreadsheet,
  cilListFilter,
  cilArrowTop,
  cilArrowBottom,
  cilPencil,
  cilTrash,
  cilCheckCircle,
  cilX,
  cilZoom,
  cilCalendar
} from '@coreui/icons';
import { exportToExcel, withdrawalHeaders } from '../excel/excelExport';
import { exportWithdrawToPDF, withdrawHeaders } from '../pdf/withdrawPdf';

const WithdrawReport = () => {
  const [withdrawals, setWithdrawals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' });
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedWithdrawal, setSelectedWithdrawal] = useState(null);
  const [detailsModalVisible, setDetailsModalVisible] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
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

  // Fetch withdrawals from API
  useEffect(() => {
    fetchWithdrawals();
  }, []);

  const fetchWithdrawals = async () => {
    try {
      setLoading(true);
      const authToken = localStorage.getItem('authToken');
      const response = await fetch('https://api.dmbossbusiness.com/api/v1/admin/withdraw', {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });
      
      if (!response.ok) {
        throw new Error('Failed to fetch withdrawals');
      }
      
      const data = await response.json();
      if (data.success) {
        setWithdrawals(data.data);
      } else {
        throw new Error(data.msg || 'Failed to fetch withdrawals');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handlePDFExport = () => {
    exportWithdrawToPDF(
      filteredWithdrawals, 
      withdrawHeaders, 
      'withdraw-report', 
      'Withdrawal Report'
    );
  };

  // Handle sorting
  const handleSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });

    const sortedWithdrawals = [...withdrawals].sort((a, b) => {
      if (a[key] < b[key]) {
        return direction === 'ascending' ? -1 : 1;
      }
      if (a[key] > b[key]) {
        return direction === 'ascending' ? 1 : -1;
      }
      return 0;
    });

    setWithdrawals(sortedWithdrawals);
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
    }
    return null;
  };

  // Get note display with color coding
  const getNoteDisplay = (withdrawal) => {
    const noteText = withdrawal.rejection_note || withdrawal.note;
    
    if (!noteText) return '-';
    
    // Color based on status
    if (withdrawal.status === 1) {
      return <span className="text-success">{noteText}</span>;
    } else if (withdrawal.status === 2) {
      return <span className="text-danger">{noteText}</span>;
    }
    
    return noteText;
  };

  // Filter withdrawals based on search term and status
  const filteredWithdrawals = withdrawals.filter(withdrawal => {
    // Apply status filter
    if (statusFilter !== 'all' && withdrawal.status.toString() !== statusFilter) {
      return false;
    }
    
    // Apply search term filter
    return Object.values(withdrawal).some(value =>
      value && value.toString().toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  // Handle view details
  const handleViewDetails = (withdrawal) => {
    setSelectedWithdrawal(withdrawal);
    setDetailsModalVisible(true);
  };

  // Get status text and color
  const getStatusInfo = (status) => {
    switch(status) {
      case 1:
        return { text: 'Approved', color: 'success' };
      case 2:
        return { text: 'Rejected', color: 'danger' };
      case 0:
      default:
        return { text: 'Pending', color: 'warning' };
    }
  };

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
      filteredWithdrawals, 
      withdrawalHeaders, 
      'withdraw-report'
    );
    
    if (success) {
      console.log('Excel export successful');
    }
  };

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
        `https://api.dmbossbusiness.com/api/v1/admin/withdraw/delete-by-date?fromDate=${fromDate}&toDate=${toDate}&status=${status}`,
        {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${authToken}`
          }
        }
      );
      
      if (!response.ok) {
        throw new Error('Failed to delete withdrawals');
      }
      
      const data = await response.json();
      if (data.success) {
        // Refresh the withdrawals list
        fetchWithdrawals();
        setDeleteModalVisible(false);
        setDeleteFormData({
          fromDate: '',
          toDate: '',
          status: '0'
        });
        setSuccess(`Successfully deleted ${data.data.deletedCount} ${getStatusInfo(parseInt(status)).text.toLowerCase()} withdrawal requests`);
      } else {
        throw new Error(data.msg || 'Failed to delete withdrawals');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setDeleteLoading(false);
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

  // Pagination logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredWithdrawals.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredWithdrawals.length / itemsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
        <CSpinner color="info" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-danger" role="alert">
        Error: {error}
      </div>
    );
  }

  return (
    <div>
      <h5>Withdraw Report</h5>
      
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
      
      <CCard className='table-container mt-4'>
        <CCardHeader className='card-header'>
          <CRow className="align-items-center">
            <CCol md={6} className="d-flex align-items-center">
              <CButton color='info' className='text-white'>
                Withdraw Report
              </CButton>
            </CCol>
            <CCol md={6} className="text-end">
              <CButton 
                color="danger" 
                onClick={openDeleteModal}
              >
                <CIcon icon={cilTrash} className="me-1" />
                Delete by Date Range
              </CButton>
            </CCol>
          </CRow>
        </CCardHeader>
       
        <CCardBody>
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
                onClick={handlePDFExport}
              >
                <CIcon icon={cilDescription}/> PDF
              </CButton>
              
              {/* Status Filter Dropdown */}
              <CDropdown variant="btn-group" className="me-1">
                <CDropdownToggle color="secondary" size="sm">
                  <CIcon icon={cilListFilter} /> Status: {statusFilter === 'all' ? 'All' : getStatusInfo(parseInt(statusFilter)).text}
                </CDropdownToggle>
                <CDropdownMenu>
                  <CDropdownItem onClick={() => setStatusFilter('all')}>All Statuses</CDropdownItem>
                  <CDropdownItem onClick={() => setStatusFilter('0')}>Pending</CDropdownItem>
                  <CDropdownItem onClick={() => setStatusFilter('1')}>Approved</CDropdownItem>
                  <CDropdownItem onClick={() => setStatusFilter('2')}>Rejected</CDropdownItem>
                </CDropdownMenu>
              </CDropdown>
            </div>
            <div>
              <CFormInput
                type="text"
                placeholder="Search"
                style={{maxWidth: '350px'}}
                className="d-inline-block"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
         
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
                <CTableHeaderCell scope="col" onClick={() => handleSort('_id')} className="sortable-header">
                  # {getSortIcon('_id')}
                </CTableHeaderCell>
                <CTableHeaderCell scope="col" onClick={() => handleSort('userName')} className="sortable-header">
                  User Name {getSortIcon('userName')}
                </CTableHeaderCell>
                <CTableHeaderCell scope="col" onClick={() => handleSort('userMobile')} className="sortable-header">
                  User Mobile {getSortIcon('userMobile')}
                </CTableHeaderCell>
                <CTableHeaderCell scope="col" onClick={() => handleSort('amount')} className="sortable-header">
                  Amount {getSortIcon('amount')}
                </CTableHeaderCell>
                <CTableHeaderCell scope="col" onClick={() => handleSort('mode')} className="sortable-header">
                  Mode {getSortIcon('mode')}
                </CTableHeaderCell>
                <CTableHeaderCell scope="col" onClick={() => handleSort('createdAt')} className="sortable-header">
                  Date & Time {getSortIcon('createdAt')}
                </CTableHeaderCell>
                <CTableHeaderCell scope="col">
                  Status
                </CTableHeaderCell>
                <CTableHeaderCell scope="col">
                  Transaction ID
                </CTableHeaderCell>
                <CTableHeaderCell scope="col">
                  Note
                </CTableHeaderCell>
                <CTableHeaderCell scope="col">
                  Actions
                </CTableHeaderCell>
              </CTableRow>
            </CTableHead>
            <CTableBody>
              {currentItems.length > 0 ? (
                currentItems.map((withdrawal, index) => {
                  const statusInfo = getStatusInfo(withdrawal.status);
                  const transactionId = getTransactionId(withdrawal);
                  
                  return (
                    <CTableRow key={withdrawal._id}>
                      <CTableHeaderCell scope="row">{indexOfFirstItem + index + 1}</CTableHeaderCell>
                      <CTableDataCell>{withdrawal.userName || 'N/A'}</CTableDataCell>
                      <CTableDataCell>{withdrawal.userMobile}</CTableDataCell>
                      <CTableDataCell>{withdrawal.amount}</CTableDataCell>
                      <CTableDataCell>{withdrawal.mode}</CTableDataCell>
                      <CTableDataCell>{new Date(withdrawal.createdAt).toLocaleString()}</CTableDataCell>
                      <CTableDataCell>
                        <CBadge color={statusInfo.color}>{statusInfo.text}</CBadge>
                      </CTableDataCell>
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
                        {getNoteDisplay(withdrawal)}
                      </CTableDataCell>
                      <CTableDataCell>
                        <CButton 
                          color="info" 
                          size="sm" 
                          className="text-white"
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
                  <CTableDataCell colSpan="10" className="text-center">
                    No withdrawal requests found
                  </CTableDataCell>
                </CTableRow>
              )}
            </CTableBody>
          </CTable>
          
          {filteredWithdrawals.length > itemsPerPage && (
            <CPagination align="end" className="mt-2">
              <CPaginationItem 
                disabled={currentPage === 1}
                onClick={() => paginate(currentPage - 1)}
              >
                Previous
              </CPaginationItem>
              
              {/* Calculate which page numbers to show */}
              {(() => {
                const pageNumbers = [];
                const maxVisiblePages = 5;
                let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
                const endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
                
                // Adjust startPage if we're near the end
                if (endPage - startPage + 1 < maxVisiblePages) {
                  startPage = Math.max(1, endPage - maxVisiblePages + 1);
                }
                
                // Generate page numbers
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

      {/* Delete by Date Range Modal */}
      <CModal visible={deleteModalVisible} onClose={() => setDeleteModalVisible(false)}>
        <CModalHeader>
          <CModalTitle>Delete Withdrawals by Date Range</CModalTitle>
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
                <option value="0">Pending Withdrawals</option>
                <option value="1">Approved Withdrawals</option>
                <option value="2">Rejected Withdrawals</option>
              </CFormSelect>
            </CCol>
          </CRow>
          
          <div className="alert alert-warning">
            <strong>Warning:</strong> This action will permanently delete all <strong>{getStatusInfo(parseInt(deleteFormData.status)).text.toLowerCase()}</strong> withdrawal requests between the selected dates. This cannot be undone.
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
              `Delete ${getStatusInfo(parseInt(deleteFormData.status)).text} Records`
            )}
          </CButton>
        </CModalFooter>
      </CModal>

      {/* Details Modal */}
      <CModal 
        visible={detailsModalVisible} 
        onClose={() => setDetailsModalVisible(false)}
        size="lg"
      >
        <CModalHeader>
          <CModalTitle>Withdrawal Request Details</CModalTitle>
        </CModalHeader>
        <CModalBody>
          {selectedWithdrawal && (
            <CRow>
              <CCol md={6}>
                <CTable striped responsive>
                  <CTableBody>
                    <CTableRow>
                      <CTableHeaderCell>User Name</CTableHeaderCell>
                      <CTableDataCell>{selectedWithdrawal.userName || 'N/A'}</CTableDataCell>
                    </CTableRow>
                    <CTableRow>
                      <CTableHeaderCell>User Mobile</CTableHeaderCell>
                      <CTableDataCell>{selectedWithdrawal.userMobile}</CTableDataCell>
                    </CTableRow>
                    <CTableRow>
                      <CTableHeaderCell>Amount</CTableHeaderCell>
                      <CTableDataCell>{selectedWithdrawal.amount}</CTableDataCell>
                    </CTableRow>
                    <CTableRow>
                      <CTableHeaderCell>Mode</CTableHeaderCell>
                      <CTableDataCell>{selectedWithdrawal.mode}</CTableDataCell>
                    </CTableRow>
                    <CTableRow>
                      <CTableHeaderCell>Date & Time</CTableHeaderCell>
                      <CTableDataCell>{new Date(selectedWithdrawal.createdAt).toLocaleString()}</CTableDataCell>
                    </CTableRow>
                    <CTableRow>
                      <CTableHeaderCell>Status</CTableHeaderCell>
                      <CTableDataCell>
                        <CBadge color={getStatusInfo(selectedWithdrawal.status).color}>
                          {getStatusInfo(selectedWithdrawal.status).text}
                        </CBadge>
                      </CTableDataCell>
                    </CTableRow>
                    <CTableRow>
                      <CTableHeaderCell>Transaction ID</CTableHeaderCell>
                      <CTableDataCell>
                        {getTransactionId(selectedWithdrawal) ? (
                          <span className="text-primary" style={{ fontFamily: 'monospace' }}>
                            {getTransactionId(selectedWithdrawal)}
                          </span>
                        ) : (
                          <span className="text-muted">Not available</span>
                        )}
                      </CTableDataCell>
                    </CTableRow>
                    <CTableRow>
                      <CTableHeaderCell>Note</CTableHeaderCell>
                      <CTableDataCell>
                        {getNoteDisplay(selectedWithdrawal)}
                      </CTableDataCell>
                    </CTableRow>
                  </CTableBody>
                </CTable>
              </CCol>
              
              <CCol md={6}>
                {selectedWithdrawal.details && (
                  <CTable striped responsive>
                    <CTableBody>
                      <CTableRow>
                        <CTableHeaderCell colSpan="2" className="text-center">
                          <strong>Payment Details</strong>
                        </CTableHeaderCell>
                      </CTableRow>
                      {selectedWithdrawal.details.name && (
                        <CTableRow>
                          <CTableHeaderCell>User Bank Name</CTableHeaderCell>
                          <CTableDataCell>{selectedWithdrawal.details.name}</CTableDataCell>
                        </CTableRow>
                      )}
                      {selectedWithdrawal.details.acno && (
                        <CTableRow>
                          <CTableHeaderCell>Account Number</CTableHeaderCell>
                          <CTableDataCell>{selectedWithdrawal.details.acno}</CTableDataCell>
                        </CTableRow>
                      )}
                      {selectedWithdrawal.details.ifsc && (
                        <CTableRow>
                          <CTableHeaderCell>IFSC Code</CTableHeaderCell>
                          <CTableDataCell>{selectedWithdrawal.details.ifsc}</CTableDataCell>
                        </CTableRow>
                      )}
                      {selectedWithdrawal.details.bank && (
                        <CTableRow>
                          <CTableHeaderCell>Bank Name</CTableHeaderCell>
                          <CTableDataCell>{selectedWithdrawal.details.bank}</CTableDataCell>
                        </CTableRow>
                      )}
                      {selectedWithdrawal.details.upi && (
                        <CTableRow>
                          <CTableHeaderCell>UPI ID</CTableHeaderCell>
                          <CTableDataCell>{selectedWithdrawal.details.upi}</CTableDataCell>
                        </CTableRow>
                      )}
                      {selectedWithdrawal.details.phonepe && (
                        <CTableRow>
                          <CTableHeaderCell>PhonePe</CTableHeaderCell>
                          <CTableDataCell>{selectedWithdrawal.details.phonepe}</CTableDataCell>
                        </CTableRow>
                      )}
                      {selectedWithdrawal.details.paytm && (
                        <CTableRow>
                          <CTableHeaderCell>PayTM</CTableHeaderCell>
                          <CTableDataCell>{selectedWithdrawal.details.paytm}</CTableDataCell>
                        </CTableRow>
                      )}
                      {selectedWithdrawal.details.gpay && (
                        <CTableRow>
                          <CTableHeaderCell>Google Pay</CTableHeaderCell>
                          <CTableDataCell>{selectedWithdrawal.details.gpay}</CTableDataCell>
                        </CTableRow>
                      )}
                    </CTableBody>
                  </CTable>
                )}
              </CCol>
            </CRow>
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

export default WithdrawReport;