// import '../../css/table.css';
// import React, { useState, useEffect } from 'react';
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
//   CModal,
//   CModalHeader,
//   CModalTitle,
//   CModalBody,
//   CModalFooter,
//   CFormTextarea,
//   CBadge,
//   CSpinner,
//   CFormInput,
//   CCol,
//   CRow,
//   CInputGroup,
//   CInputGroupText,
//   CPagination,
//   CPaginationItem,
//   CFormSelect
// } from '@coreui/react';
// import { cilCheckCircle, cilXCircle, cilCalendar, cilTrash, cilChevronLeft, cilChevronRight } from '@coreui/icons';
// import CIcon from '@coreui/icons-react';

// const WithdrawPoint = () => {
//   const [withdrawals, setWithdrawals] = useState([]);
//   const [pendingWithdrawals, setPendingWithdrawals] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [selectedWithdrawal, setSelectedWithdrawal] = useState(null);
//   const [actionType, setActionType] = useState('');
//   const [note, setNote] = useState('');
//   const [actionModalVisible, setActionModalVisible] = useState(false);
//   const [detailsModalVisible, setDetailsModalVisible] = useState(false);
//   const [fromDate, setFromDate] = useState('');
//   const [toDate, setToDate] = useState('');
//   const [deleteModalVisible, setDeleteModalVisible] = useState(false);
//   const [deleteLoading, setDeleteLoading] = useState(false);
  
//   // New states for method selection
//   const [methodModalVisible, setMethodModalVisible] = useState(false);
//   const [selectedMethod, setSelectedMethod] = useState('');
//   const [utr, setUtr] = useState('');
  
//   // Pagination state
//   const [currentPage, setCurrentPage] = useState(1);
//   const [itemsPerPage] = useState(10);

//   // Loading states for individual actions
//   const [processingWithdrawals, setProcessingWithdrawals] = useState({});
//   const [actionLoading, setActionLoading] = useState(false);

//   // Fetch withdrawals from API
//   useEffect(() => {
//     fetchWithdrawals();
//   }, []);

//   const fetchWithdrawals = async () => {
//     try {
//       setLoading(true);
//       const authToken = localStorage.getItem('authToken');
//       const response = await fetch('https://api.dmbossbusiness.com/api/v1/admin/withdraw', {
//         headers: {
//           'Authorization': `Bearer ${authToken}`
//         }
//       });
      
//       if (!response.ok) {
//         throw new Error('Failed to fetch withdrawals');
//       }
      
//       const data = await response.json();
//       if (data.success) {
//         setWithdrawals(data.data);
//         // Filter only pending withdrawals (status = 0)
//         const pendingData = data.data.filter(withdrawal => withdrawal.status === 0);
//         setPendingWithdrawals(pendingData);
//       } else {
//         throw new Error(data.msg || 'Failed to fetch withdrawals');
//       }
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Check if withdrawal has transaction ID for SafePPay or FinixPay
//   const hasTransactionId = (withdrawal) => {
//     // For SafePPay
//     if (withdrawal.payoutGatewayId) {
//       return true;
//     }
//     // For FinixPay
//     if (withdrawal.payoutOrderId) {
//       return true;
//     }
//     // For manual transfer (UTR)
//     if (withdrawal.payoutProvider) {
//       return true;
//     }
//     return false;
//   };

//   // Check if approve button should be disabled
//   const isApproveDisabled = (withdrawal) => {
//     return hasTransactionId(withdrawal) || processingWithdrawals[withdrawal._id];
//   };

//   // Get approve button tooltip message
//   const getApproveTooltip = (withdrawal) => {
//     if (hasTransactionId(withdrawal)) {
//       return 'This withdrawal already has a transaction ID and cannot be approved again';
//     }
//     if (processingWithdrawals[withdrawal._id]) {
//       return 'Processing...';
//     }
//     return 'Approve withdrawal';
//   };

//   // Pagination logic
//   const indexOfLastItem = currentPage * itemsPerPage;
//   const indexOfFirstItem = indexOfLastItem - itemsPerPage;
//   const currentItems = pendingWithdrawals.slice(indexOfFirstItem, indexOfLastItem);
//   const totalPages = Math.ceil(pendingWithdrawals.length / itemsPerPage);

//   // Change page
//   const paginate = (pageNumber) => setCurrentPage(pageNumber);
  

//   // Handle delete by date range
//   const handleDeleteByDate = async () => {
//     if (!fromDate || !toDate) {
//       setError('Please select both from and to dates');
//       return;
//     }

//     try {
//       setDeleteLoading(true);
//       const authToken = localStorage.getItem('authToken');
//       const response = await fetch(
//         `https://api.dmbossbusiness.com/api/v1/admin/withdraw/delete-by-date?fromDate=${fromDate}&toDate=${toDate}`,
//         {
//           method: 'DELETE',
//           headers: {
//             'Authorization': `Bearer ${authToken}`
//           }
//         }
//       );
      
//       if (!response.ok) {
//         throw new Error('Failed to delete withdrawals');
//       }
      
//       const data = await response.json();
//       if (data.success) {
//         // Refresh the withdrawals list
//         fetchWithdrawals();
//         setDeleteModalVisible(false);
//         setFromDate('');
//         setToDate('');
//         alert(`Successfully deleted ${data.data.deletedCount} withdrawal requests`);
//       } else {
//         throw new Error(data.msg || 'Failed to delete withdrawals');
//       }
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setDeleteLoading(false);
//     }
//   };

//   // Handle approve action - show method selection first
//   const handleApprove = (withdrawal) => {
//     // Check if already has transaction ID
//     if (hasTransactionId(withdrawal)) {
//       setError('This withdrawal already has a transaction ID and cannot be approved again');
//       return;
//     }
    
//     setSelectedWithdrawal(withdrawal);
//     setActionType('approve');
//     setSelectedMethod('');
//     setUtr('');
//     setNote('');
//     setMethodModalVisible(true);
//   };

//   // Handle reject action
//   const handleReject = (withdrawal) => {
//     setSelectedWithdrawal(withdrawal);
//     setActionType('reject');
//     setNote('');
//     setActionModalVisible(true);
//   };

//   // Proceed to approval after method selection
//   const proceedToApprove = () => {
//     if (!selectedMethod) {
//       setError('Please select a payment method');
//       return;
//     }
    
//     if (selectedMethod === 'manual' && !utr) {
//       setError('Please enter UTR number for manual transfer');
//       return;
//     }
    
//     setMethodModalVisible(false);
//     setActionModalVisible(true);
//   };

//   // Submit approve/reject action
//   const submitAction = async () => {
//     // Prevent multiple clicks
//     if (actionLoading) return;

//     // Validate note for reject
//     if (actionType === 'reject' && !note.trim()) {
//       setError('Note is required for rejection');
//       return;
//     }

//     setActionLoading(true);

//     try {
//       const authToken = localStorage.getItem('authToken');
//       let requestBody = {};
      
//       if (actionType === 'approve') {
//         // Prepare request body based on selected method
//         switch(selectedMethod) {
//           case 'safeppay':
//             requestBody = {
//               method: 'safeppay',
//               note: note || undefined
//             };
//             break;
//           case 'finixpay':
//             requestBody = {
//               method: 'finixpay',
//               note: note || undefined
//             };
//             break;
//           case 'manual':
//             requestBody = {
//               method: 'manual',
//               utr: utr,
//               note: note || undefined
//             };
//             break;
//           default:
//             throw new Error('Invalid payment method selected');
//         }
//       } else {
//         // For reject, note is required
//         requestBody = { note: note.trim() };
//       }
      
//       // Remove undefined values from request body
//       Object.keys(requestBody).forEach(key => {
//         if (requestBody[key] === undefined) {
//           delete requestBody[key];
//         }
//       });
      
//       const endpoint = actionType === 'approve' 
//         ? `https://api.dmbossbusiness.com/api/v1/admin/withdraw/approve/${selectedWithdrawal._id}`
//         : `https://api.dmbossbusiness.com/api/v1/admin/withdraw/reject/${selectedWithdrawal._id}`;
      
//       const response = await fetch(endpoint, {
//         method: 'PATCH',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${authToken}`
//         },
//         body: JSON.stringify(requestBody)
//       });
      
//       if (!response.ok) {
//         throw new Error('Failed to process request');
//       }
      
//       const data = await response.json();
//       if (data.success) {
//         // Refresh the data to show updated status
//         fetchWithdrawals();
//         setActionModalVisible(false);
//         setMethodModalVisible(false);
//         setSelectedMethod('');
//         setUtr('');
//         setNote('');
//         setError(null);
//       } else {
//         throw new Error(data.msg || 'Failed to process request');
//       }
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setActionLoading(false);
//     }
//   };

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

//   // Format date with time
//   const formatDateTime = (dateString) => {
//     return new Date(dateString).toLocaleString('en-IN', {
//       day: '2-digit',
//       month: '2-digit',
//       year: 'numeric',
//       hour: '2-digit',
//       minute: '2-digit',
//       hour12: true
//     });
//   };

//   if (loading) {
//     return (
//       <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
//         <CSpinner color="info" />
//       </div>
//     );
//   }

//   return (
//     <div>
//       <h4>Withdraw Pending Request</h4>
//       {error && (
//         <div className="alert alert-danger" role="alert">
//           {error}
//         </div>
//       )}
//       <CCard>
//         <CCardHeader className="d-flex justify-content-between align-items-center">
//           <button className='table-button'>Withdraw Points</button>
//           <CButton 
//             color="danger" 
//             onClick={() => setDeleteModalVisible(true)}
//           >
//             <CIcon icon={cilTrash} className="me-1" />
//             Delete by Date Range
//           </CButton>
//         </CCardHeader>
//         <CCardBody>
//           <CTable striped bordered hover responsive>
//             <CTableHead>
//               <CTableRow>
//                 <CTableHeaderCell scope="col">#</CTableHeaderCell>
//                 <CTableHeaderCell scope="col">User Name</CTableHeaderCell>
//                 <CTableHeaderCell scope="col">User Mobile</CTableHeaderCell>
//                 <CTableHeaderCell scope="col">Mode</CTableHeaderCell>
//                 <CTableHeaderCell scope="col">Amount</CTableHeaderCell>
//                 <CTableHeaderCell scope="col">Date & Time</CTableHeaderCell>
//                 <CTableHeaderCell scope="col">Transaction ID</CTableHeaderCell>
//                 <CTableHeaderCell scope="col">Status</CTableHeaderCell>
//                 <CTableHeaderCell scope="col">Note</CTableHeaderCell>
//                 <CTableHeaderCell scope="col">View</CTableHeaderCell>
//                 <CTableHeaderCell scope="col">Action</CTableHeaderCell>
//               </CTableRow>
//             </CTableHead>
//             <CTableBody>
//               {currentItems.length > 0 ? (
//                 currentItems.map((withdrawal, index) => {
//                   const statusInfo = getStatusInfo(withdrawal.status);
//                   const transactionId = getTransactionId(withdrawal);
//                   const isProcessing = processingWithdrawals[withdrawal._id];
//                   const approveDisabled = isApproveDisabled(withdrawal);
//                   const approveTooltip = getApproveTooltip(withdrawal);
                  
//                   return (
//                     <CTableRow key={withdrawal._id}>
//                       <CTableHeaderCell scope="row">{(currentPage - 1) * itemsPerPage + index + 1}</CTableHeaderCell>
//                       <CTableDataCell>{withdrawal.details?.name || 'N/A'}</CTableDataCell>
//                       <CTableDataCell>{withdrawal.userMobile}</CTableDataCell>
//                       <CTableDataCell>{withdrawal.mode}</CTableDataCell>
//                       <CTableDataCell>{withdrawal.amount}</CTableDataCell>
//                       <CTableDataCell>{formatDateTime(withdrawal.createdAt)}</CTableDataCell>
//                       <CTableDataCell>
//                         {transactionId ? (
//                           <span 
//                             className="text-primary" 
//                             style={{ fontSize: '0.85rem', fontFamily: 'monospace' }}
//                             title="Transaction ID exists - Cannot approve again"
//                           >
//                             {transactionId}
//                           </span>
//                         ) : (
//                           <span className="text-muted">-</span>
//                         )}
//                       </CTableDataCell>
//                       <CTableDataCell>
//                         <CBadge color={statusInfo.color}>
//                           {statusInfo.text}
//                         </CBadge>
//                       </CTableDataCell>
//                       <CTableDataCell>
//                         {getNoteDisplay(withdrawal)}
//                       </CTableDataCell>
//                       <CTableDataCell>
//                         <CButton 
//                           color="info" 
//                           className='text-white' 
//                           size="sm"
//                           onClick={() => handleViewDetails(withdrawal)}
//                           disabled={isProcessing}
//                         >
//                           View
//                         </CButton>
//                       </CTableDataCell>
//                       <CTableDataCell>
//                         <CButton
//                           color=""
//                           size="sm"
//                           style={{ 
//                             color: 'white', 
//                             marginRight: '8px', 
//                             fontSize: '14px', 
//                             padding: '6px 12px' 
//                           }}
//                           onClick={() => handleApprove(withdrawal)}
//                           disabled={approveDisabled}
//                           title={approveTooltip}
//                         >
//                           {isProcessing ? (
//                             <CSpinner size="sm" />
//                           ) : (
//                             <CIcon 
//                               icon={cilCheckCircle} 
//                               className={approveDisabled ? 'bg-secondary' : 'bg-success'}
//                             />
//                           )}
//                         </CButton>
//                         <CButton
//                           color=""
//                           size="sm"
//                           style={{ 
//                             color: 'white', 
//                             fontSize: '14px', 
//                             padding: '6px 12px' 
//                           }}
//                           onClick={() => handleReject(withdrawal)}
//                           disabled={isProcessing}
//                         >
//                           {isProcessing ? (
//                             <CSpinner size="sm" />
//                           ) : (
//                             <CIcon icon={cilXCircle} className='bg-danger'/>
//                           )}
//                         </CButton>
//                       </CTableDataCell>
//                     </CTableRow>
//                   );
//                 })
//               ) : (
//                 <CTableRow>
//                   <CTableDataCell colSpan="11" className="text-center">
//                     No pending withdrawal requests found
//                   </CTableDataCell>
//                 </CTableRow>
//               )}
//             </CTableBody>
//           </CTable>
          
//           {/* Pagination */}
//           {pendingWithdrawals.length > itemsPerPage && (
//             <div className="d-flex justify-content-center mt-3">
//               <CPagination>
//                 <CPaginationItem 
//                   onClick={() => paginate(currentPage - 1)} 
//                   disabled={currentPage === 1}
//                   style={{ cursor: currentPage === 1 ? 'not-allowed' : 'pointer' }}
//                 >
//                   <CIcon icon={cilChevronLeft} />
//                 </CPaginationItem>
                
//                 {[...Array(totalPages)].map((_, index) => (
//                   <CPaginationItem
//                     key={index + 1}
//                     active={index + 1 === currentPage}
//                     onClick={() => paginate(index + 1)}
//                     style={{ cursor: 'pointer' }}
//                   >
//                     {index + 1}
//                   </CPaginationItem>
//                 ))}
                
//                 <CPaginationItem 
//                   onClick={() => paginate(currentPage + 1)} 
//                   disabled={currentPage === totalPages}
//                   style={{ cursor: currentPage === totalPages ? 'not-allowed' : 'pointer' }}
//                 >
//                   <CIcon icon={cilChevronRight} />
//                 </CPaginationItem>
//               </CPagination>
//             </div>
//           )}
//         </CCardBody>
//       </CCard>

//       {/* Method Selection Modal */}
//       <CModal visible={methodModalVisible} onClose={() => setMethodModalVisible(false)}>
//         <CModalHeader>
//           <CModalTitle>Select Payment Method</CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           <div className="mb-3">
//             <label htmlFor="paymentMethod" className="form-label">
//               Choose Payment Method
//             </label>
//             <CFormSelect
//               id="paymentMethod"
//               value={selectedMethod}
//               onChange={(e) => setSelectedMethod(e.target.value)}
//             >
//               <option value="">Select a method</option>
//               <option value="safeppay">SafePPay</option>
//               <option value="finixpay">FinixPay</option>
//               <option value="manual">Manual Transfer</option>
//             </CFormSelect>
//           </div>
          
//           {selectedMethod === 'manual' && (
//             <div className="mb-3">
//               <label htmlFor="utr" className="form-label">
//                 UTR Number (Required for manual transfer)
//               </label>
//               <CFormInput
//                 id="utr"
//                 type="text"
//                 value={utr}
//                 onChange={(e) => setUtr(e.target.value)}
//                 placeholder="Enter UTR number"
//               />
//             </div>
//           )}
//         </CModalBody>
//         <CModalFooter>
//           <CButton 
//             color="secondary" 
//             onClick={() => setMethodModalVisible(false)}
//             disabled={actionLoading}
//           >
//             Cancel
//           </CButton>
//           <CButton 
//             color="primary" 
//             onClick={proceedToApprove}
//             disabled={!selectedMethod || (selectedMethod === 'manual' && !utr) || actionLoading}
//           >
//             {actionLoading ? (
//               <>
//                 <CSpinner size="sm" className="me-2" />
//                 Processing...
//               </>
//             ) : (
//               'Proceed to Approve'
//             )}
//           </CButton>
//         </CModalFooter>
//       </CModal>

//       {/* Action Modal */}
//       <CModal visible={actionModalVisible} onClose={() => setActionModalVisible(false)}>
//         <CModalHeader>
//           <CModalTitle>
//             {actionType === 'approve' ? 'Approve' : 'Reject'} Withdrawal Request
//           </CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           {actionType === 'approve' && selectedMethod && (
//             <div className="alert alert-info mb-3">
//               <strong>Payment Method:</strong> {selectedMethod.toUpperCase()}
//               {selectedMethod === 'manual' && utr && (
//                 <div><strong>UTR:</strong> {utr}</div>
//               )}
//             </div>
//           )}
//           <div className="mb-3">
//             <label htmlFor="note" className="form-label">
//               Note {actionType === 'approve' ? '(Optional)' : '(Required)'}
//             </label>
//             <CFormTextarea
//               id="note"
//               rows="3"
//               value={note}
//               onChange={(e) => setNote(e.target.value)}
//               placeholder={`Enter note for ${actionType === 'approve' ? 'approval' : 'rejection'}`}
//               required={actionType === 'reject'}
//             />
//             {actionType === 'reject' && (
//               <div className="form-text text-danger">
//                 Note is required for rejection
//               </div>
//             )}
//           </div>
//           {error && (
//             <div className="alert alert-danger" role="alert">
//               {error}
//             </div>
//           )}
//         </CModalBody>
//         <CModalFooter>
//           <CButton 
//             color="secondary" 
//             onClick={() => {
//               setActionModalVisible(false);
//               setError(null);
//             }}
//             disabled={actionLoading}
//           >
//             Cancel
//           </CButton>
//           <CButton 
//             color={actionType === 'approve' ? 'success' : 'danger'} 
//             onClick={submitAction}
//             disabled={(actionType === 'reject' && !note.trim()) || actionLoading}
//           >
//             {actionLoading ? (
//               <>
//                 <CSpinner size="sm" className="me-2" />
//                 Processing...
//               </>
//             ) : (
//               actionType === 'approve' ? 'Approve' : 'Reject'
//             )}
//           </CButton>
//         </CModalFooter>
//       </CModal>

//       {/* Delete by Date Range Modal */}
//       <CModal visible={deleteModalVisible} onClose={() => setDeleteModalVisible(false)}>
//         <CModalHeader>
//           <CModalTitle>Delete Withdrawals by Date Range</CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           <CRow>
//             <CCol md={6}>
//               <CInputGroup className="mb-3">
//                 <CInputGroupText>
//                   <CIcon icon={cilCalendar} />
//                 </CInputGroupText>
//                 <CFormInput
//                   type="date"
//                   placeholder="From Date"
//                   value={fromDate}
//                   onChange={(e) => setFromDate(e.target.value)}
//                 />
//               </CInputGroup>
//             </CCol>
//             <CCol md={6}>
//               <CInputGroup className="mb-3">
//                 <CInputGroupText>
//                   <CIcon icon={cilCalendar} />
//                 </CInputGroupText>
//                 <CFormInput
//                   type="date"
//                   placeholder="To Date"
//                   value={toDate}
//                   onChange={(e) => setToDate(e.target.value)}
//                 />
//               </CInputGroup>
//             </CCol>
//           </CRow>
//           <div className="alert alert-warning">
//             <strong>Warning:</strong> This action will permanently delete all withdrawal requests between the selected dates. This cannot be undone.
//           </div>
//         </CModalBody>
//         <CModalFooter>
//           <CButton 
//             color="secondary" 
//             onClick={() => setDeleteModalVisible(false)}
//             disabled={deleteLoading}
//           >
//             Cancel
//           </CButton>
//           <CButton 
//             color="danger" 
//             onClick={handleDeleteByDate}
//             disabled={!fromDate || !toDate || deleteLoading}
//           >
//             {deleteLoading ? (
//               <>
//                 <CSpinner size="sm" className="me-2" />
//                 Deleting...
//               </>
//             ) : (
//               'Delete Records'
//             )}
//           </CButton>
//         </CModalFooter>
//       </CModal>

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
//             <div className="row">
//               <div className="col-md-6">
//                 <table className="table table-striped">
//                   <tbody>
//                     <tr>
//                       <th>User Name</th>
//                       <td>{selectedWithdrawal.details?.name || 'N/A'}</td>
//                     </tr>
//                     <tr>
//                       <th>User Mobile</th>
//                       <td>{selectedWithdrawal.userMobile}</td>
//                     </tr>
//                     <tr>
//                       <th>Amount</th>
//                       <td>{selectedWithdrawal.amount}</td>
//                     </tr>
//                     <tr>
//                       <th>Mode</th>
//                       <td>{selectedWithdrawal.mode}</td>
//                     </tr>
//                     <tr>
//                       <th>Date & Time</th>
//                       <td>{formatDateTime(selectedWithdrawal.createdAt)}</td>
//                     </tr>
//                     <tr>
//                       <th>Transaction ID</th>
//                       <td>
//                         {getTransactionId(selectedWithdrawal) ? (
//                           <span 
//                             className="text-primary" 
//                             style={{ fontFamily: 'monospace' }}
//                             title="Transaction ID exists - Cannot approve again"
//                           >
//                             {getTransactionId(selectedWithdrawal)}
//                           </span>
//                         ) : (
//                           <span className="text-muted">Not available</span>
//                         )}
//                       </td>
//                     </tr>
//                     <tr>
//                       <th>Status</th>
//                       <td>
//                         <span className={`badge bg-${getStatusInfo(selectedWithdrawal.status).color}`}>
//                           {getStatusInfo(selectedWithdrawal.status).text}
//                         </span>
//                       </td>
//                     </tr>
//                     {(selectedWithdrawal.rejection_note || selectedWithdrawal.note) && (
//                       <tr>
//                         <th>Note</th>
//                         <td>{getNoteDisplay(selectedWithdrawal)}</td>
//                       </tr>
//                     )}
//                   </tbody>
//                 </table>
//               </div>
              
//               <div className="col-md-6">
//                 {selectedWithdrawal.details && (
//                   <table className="table table-striped">
//                     <tbody>
//                       <tr>
//                         <th colSpan="2" className="text-center">
//                           Payment Details
//                         </th>
//                       </tr>
//                       {selectedWithdrawal.details.name && (
//                         <tr>
//                           <th>Account Name</th>
//                           <td>{selectedWithdrawal.details.name}</td>
//                         </tr>
//                       )}
//                       {selectedWithdrawal.details.acno && (
//                         <tr>
//                           <th>Account Number</th>
//                           <td>{selectedWithdrawal.details.acno}</td>
//                         </tr>
//                       )}
//                       {selectedWithdrawal.details.ifsc && (
//                         <tr>
//                           <th>IFSC Code</th>
//                           <td>{selectedWithdrawal.details.ifsc}</td>
//                         </tr>
//                       )}
//                       {selectedWithdrawal.details.bank && (
//                         <tr>
//                           <th>Bank Name</th>
//                           <td>{selectedWithdrawal.details.bank}</td>
//                         </tr>
//                       )}
//                       {selectedWithdrawal.details.upi && (
//                         <tr>
//                           <th>UPI ID</th>
//                           <td>{selectedWithdrawal.details.upi}</td>
//                         </tr>
//                       )}
//                       {selectedWithdrawal.details.phonepe && (
//                         <tr>
//                           <th>PhonePe</th>
//                           <td>{selectedWithdrawal.details.phonepe}</td>
//                         </tr>
//                       )}
//                       {selectedWithdrawal.details.paytm && (
//                         <tr>
//                           <th>PayTM</th>
//                           <td>{selectedWithdrawal.details.paytm}</td>
//                         </tr>
//                       )}
//                       {selectedWithdrawal.details.gpay && (
//                         <tr>
//                           <th>Google Pay</th>
//                           <td>{selectedWithdrawal.details.gpay}</td>
//                         </tr>
//                       )}
//                     </tbody>
//                   </table>
//                 )}
//               </div>
//             </div>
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

// export default WithdrawPoint;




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
  CButton,
  CModal,
  CModalHeader,
  CModalTitle,
  CModalBody,
  CModalFooter,
  CFormTextarea,
  CBadge,
  CSpinner,
  CFormInput,
  CCol,
  CRow,
  CInputGroup,
  CInputGroupText,
  CPagination,
  CPaginationItem,
  CFormSelect,
  CAlert
} from '@coreui/react';
import { cilCheckCircle, cilXCircle, cilCalendar, cilTrash, cilChevronLeft, cilChevronRight } from '@coreui/icons';
import CIcon from '@coreui/icons-react';

const WithdrawPoint = () => {
  const [withdrawals, setWithdrawals] = useState([]);
  const [pendingWithdrawals, setPendingWithdrawals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedWithdrawal, setSelectedWithdrawal] = useState(null);
  const [actionType, setActionType] = useState('');
  const [note, setNote] = useState('');
  const [actionModalVisible, setActionModalVisible] = useState(false);
  const [detailsModalVisible, setDetailsModalVisible] = useState(false);
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  
  // New states for method selection
  const [methodModalVisible, setMethodModalVisible] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState('');
  const [utr, setUtr] = useState('');
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);

  // Loading states for individual actions
  const [processingWithdrawals, setProcessingWithdrawals] = useState({});
  const [actionLoading, setActionLoading] = useState(false);

  // Success message state
  const [success, setSuccess] = useState('');

  // Fetch withdrawals from API without date filter
  useEffect(() => {
    fetchWithdrawals();
  }, []);

  const fetchWithdrawals = async () => {
    try {
      setLoading(true);
      const authToken = localStorage.getItem('authToken');
      // Remove date parameter from API call
      const response = await fetch(`https://api.dmbossbusiness.com/api/v1/admin/withdraw`, {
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
        // Filter only pending withdrawals (status = 0)
        const pendingData = data.data.filter(withdrawal => withdrawal.status === 0);
        setPendingWithdrawals(pendingData);
      } else {
        throw new Error(data.msg || 'Failed to fetch withdrawals');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Check if withdrawal has transaction ID for SafePPay or FinixPay
  const hasTransactionId = (withdrawal) => {
    // For SafePPay
    if (withdrawal.payoutGatewayId) {
      return true;
    }
    // For FinixPay
    if (withdrawal.payoutOrderId) {
      return true;
    }
    // For manual transfer (UTR)
    if (withdrawal.payoutProvider) {
      return true;
    }
    return false;
  };

  // Check if approve button should be disabled
  const isApproveDisabled = (withdrawal) => {
    return hasTransactionId(withdrawal) || processingWithdrawals[withdrawal._id];
  };

  // Get approve button tooltip message
  const getApproveTooltip = (withdrawal) => {
    if (hasTransactionId(withdrawal)) {
      return 'This withdrawal already has a transaction ID and cannot be approved again';
    }
    if (processingWithdrawals[withdrawal._id]) {
      return 'Processing...';
    }
    return 'Approve withdrawal';
  };

  // Pagination logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = pendingWithdrawals.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(pendingWithdrawals.length / itemsPerPage);

  // Change page
  const paginate = (pageNumber) => setCurrentPage(pageNumber);
  

  // Handle delete by date range - UPDATED WITH STATUS PARAMETER
  const handleDeleteByDate = async () => {
    if (!fromDate || !toDate) {
      setError('Please select both from and to dates');
      return;
    }

    try {
      setDeleteLoading(true);
      setError('');
      setSuccess('');
      
      const authToken = localStorage.getItem('authToken');
      
      // Since this is for pending requests, we'll use status=0 by default
      const status = 0; // 0 for pending withdrawals
      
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
        setFromDate('');
        setToDate('');
        setSuccess(`Successfully deleted ${data.data.deletedCount} pending withdrawal requests`);
      } else {
        throw new Error(data.msg || 'Failed to delete withdrawals');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setDeleteLoading(false);
    }
  };

  // Handle approve action - show method selection first
  const handleApprove = (withdrawal) => {
    // Check if already has transaction ID
    if (hasTransactionId(withdrawal)) {
      setError('This withdrawal already has a transaction ID and cannot be approved again');
      return;
    }
    
    setSelectedWithdrawal(withdrawal);
    setActionType('approve');
    setSelectedMethod('');
    setUtr('');
    setNote('');
    setMethodModalVisible(true);
  };

  // Handle reject action
  const handleReject = (withdrawal) => {
    setSelectedWithdrawal(withdrawal);
    setActionType('reject');
    setNote('');
    setActionModalVisible(true);
  };

  // Proceed to approval after method selection
  const proceedToApprove = () => {
    if (!selectedMethod) {
      setError('Please select a payment method');
      return;
    }
    
    if (selectedMethod === 'manual' && !utr) {
      setError('Please enter UTR number for manual transfer');
      return;
    }
    
    setMethodModalVisible(false);
    setActionModalVisible(true);
  };

  // Submit approve/reject action
  const submitAction = async () => {
    // Prevent multiple clicks
    if (actionLoading) return;

    // Validate note for reject
    if (actionType === 'reject' && !note.trim()) {
      setError('Note is required for rejection');
      return;
    }

    setActionLoading(true);
    setError('');

    try {
      const authToken = localStorage.getItem('authToken');
      let requestBody = {};
      
      if (actionType === 'approve') {
        // Prepare request body based on selected method
        switch(selectedMethod) {
          case 'safeppay':
            requestBody = {
              method: 'safeppay',
              note: note || undefined
            };
            break;
          case 'finixpay':
            requestBody = {
              method: 'finixpay',
              note: note || undefined
            };
            break;
          case 'manual':
            requestBody = {
              method: 'manual',
              utr: utr,
              note: note || undefined
            };
            break;
          default:
            throw new Error('Invalid payment method selected');
        }
      } else {
        // For reject, note is required
        requestBody = { note: note.trim() };
      }
      
      // Remove undefined values from request body
      Object.keys(requestBody).forEach(key => {
        if (requestBody[key] === undefined) {
          delete requestBody[key];
        }
      });
      
      const endpoint = actionType === 'approve' 
        ? `https://api.dmbossbusiness.com/api/v1/admin/withdraw/approve/${selectedWithdrawal._id}`
        : `https://api.dmbossbusiness.com/api/v1/admin/withdraw/reject/${selectedWithdrawal._id}`;
      
      const response = await fetch(endpoint, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify(requestBody)
      });
      
      if (!response.ok) {
        throw new Error('Failed to process request');
      }
      
      const data = await response.json();
      if (data.success) {
        // Refresh the data to show updated status
        fetchWithdrawals();
        setActionModalVisible(false);
        setMethodModalVisible(false);
        setSelectedMethod('');
        setUtr('');
        setNote('');
        setSuccess(`Withdrawal request ${actionType === 'approve' ? 'approved' : 'rejected'} successfully`);
      } else {
        throw new Error(data.msg || 'Failed to process request');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setActionLoading(false);
    }
  };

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

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
        <CSpinner color="info" />
      </div>
    );
  }

  return (
    <div>
      <h4>Withdraw Pending Request</h4>
      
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
      
      <CCard>
        <CCardHeader className="d-flex justify-content-between align-items-center">
          <button className='table-button'>Withdraw Points</button>
          {/* Date filter removed from here */}
          {/* <CButton 
            color="danger" 
            onClick={() => setDeleteModalVisible(true)}
          >
            <CIcon icon={cilTrash} className="me-1" />
            Delete by Date Range
          </CButton> */}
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
                <CTableHeaderCell scope="col">Date & Time</CTableHeaderCell>
                <CTableHeaderCell scope="col">Transaction ID</CTableHeaderCell>
                <CTableHeaderCell scope="col">Status</CTableHeaderCell>
                <CTableHeaderCell scope="col">Note</CTableHeaderCell>
                <CTableHeaderCell scope="col">View</CTableHeaderCell>
                <CTableHeaderCell scope="col">Action</CTableHeaderCell>
              </CTableRow>
            </CTableHead>
            <CTableBody>
              {currentItems.length > 0 ? (
                currentItems.map((withdrawal, index) => {
                  const statusInfo = getStatusInfo(withdrawal.status);
                  const transactionId = getTransactionId(withdrawal);
                  const isProcessing = processingWithdrawals[withdrawal._id];
                  const approveDisabled = isApproveDisabled(withdrawal);
                  const approveTooltip = getApproveTooltip(withdrawal);
                  
                  return (
                    <CTableRow key={withdrawal._id}>
                      <CTableHeaderCell scope="row">{(currentPage - 1) * itemsPerPage + index + 1}</CTableHeaderCell>
                      <CTableDataCell>{withdrawal.userName || 'N/A'}</CTableDataCell>
                      <CTableDataCell>{withdrawal.userMobile}</CTableDataCell>
                      <CTableDataCell>{withdrawal.mode}</CTableDataCell>
                      <CTableDataCell>{withdrawal.amount}</CTableDataCell>
                      <CTableDataCell>{formatDateTime(withdrawal.createdAt)}</CTableDataCell>
                      <CTableDataCell>
                        {transactionId ? (
                          <span 
                            className="text-primary" 
                            style={{ fontSize: '0.85rem', fontFamily: 'monospace' }}
                            title="Transaction ID exists - Cannot approve again"
                          >
                            {transactionId}
                          </span>
                        ) : (
                          <span className="text-muted">-</span>
                        )}
                      </CTableDataCell>
                      <CTableDataCell>
                        <CBadge color={statusInfo.color}>
                          {statusInfo.text}
                        </CBadge>
                      </CTableDataCell>
                      <CTableDataCell>
                        {getNoteDisplay(withdrawal)}
                      </CTableDataCell>
                      <CTableDataCell>
                        <CButton 
                          color="info" 
                          className='text-white' 
                          size="sm"
                          onClick={() => handleViewDetails(withdrawal)}
                          disabled={isProcessing}
                        >
                          View
                        </CButton>
                      </CTableDataCell>
                      <CTableDataCell>
                        <CButton
                          color=""
                          size="sm"
                          style={{ 
                            color: 'white', 
                            marginRight: '8px', 
                            fontSize: '14px', 
                            padding: '6px 12px' 
                          }}
                          onClick={() => handleApprove(withdrawal)}
                          disabled={approveDisabled}
                          title={approveTooltip}
                        >
                          {isProcessing ? (
                            <CSpinner size="sm" />
                          ) : (
                            <CIcon 
                              icon={cilCheckCircle} 
                              className={approveDisabled ? 'bg-secondary' : 'bg-success'}
                            />
                          )}
                        </CButton>
                        <CButton
                          color=""
                          size="sm"
                          style={{ 
                            color: 'white', 
                            fontSize: '14px', 
                            padding: '6px 12px' 
                          }}
                          onClick={() => handleReject(withdrawal)}
                          disabled={isProcessing}
                        >
                          {isProcessing ? (
                            <CSpinner size="sm" />
                          ) : (
                            <CIcon icon={cilXCircle} className='bg-danger'/>
                          )}
                        </CButton>
                      </CTableDataCell>
                    </CTableRow>
                  );
                })
              ) : (
                <CTableRow>
                  <CTableDataCell colSpan="11" className="text-center">
                    No pending withdrawal requests found
                  </CTableDataCell>
                </CTableRow>
              )}
            </CTableBody>
          </CTable>
          
          {/* Pagination */}
          {pendingWithdrawals.length > itemsPerPage && (
            <div className="d-flex justify-content-center mt-3">
              <CPagination>
                <CPaginationItem 
                  onClick={() => paginate(currentPage - 1)} 
                  disabled={currentPage === 1}
                  style={{ cursor: currentPage === 1 ? 'not-allowed' : 'pointer' }}
                >
                  <CIcon icon={cilChevronLeft} />
                </CPaginationItem>
                
                {[...Array(totalPages)].map((_, index) => (
                  <CPaginationItem
                    key={index + 1}
                    active={index + 1 === currentPage}
                    onClick={() => paginate(index + 1)}
                    style={{ cursor: 'pointer' }}
                  >
                    {index + 1}
                  </CPaginationItem>
                ))}
                
                <CPaginationItem 
                  onClick={() => paginate(currentPage + 1)} 
                  disabled={currentPage === totalPages}
                  style={{ cursor: currentPage === totalPages ? 'not-allowed' : 'pointer' }}
                >
                  <CIcon icon={cilChevronRight} />
                </CPaginationItem>
              </CPagination>
            </div>
          )}
        </CCardBody>
      </CCard>

      {/* Method Selection Modal */}
      <CModal visible={methodModalVisible} onClose={() => setMethodModalVisible(false)}>
        <CModalHeader>
          <CModalTitle>Select Payment Method</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <div className="mb-3">
            <label htmlFor="paymentMethod" className="form-label">
              Choose Payment Method
            </label>
            <CFormSelect
              id="paymentMethod"
              value={selectedMethod}
              onChange={(e) => setSelectedMethod(e.target.value)}
            >
              <option value="">Select a method</option>
              <option value="safeppay">SafePPay</option>
              <option value="finixpay">FinixPay</option>
              <option value="manual">Manual Transfer</option>
            </CFormSelect>
          </div>
          
          {selectedMethod === 'manual' && (
            <div className="mb-3">
              <label htmlFor="utr" className="form-label">
                UTR Number (Required for manual transfer)
              </label>
              <CFormInput
                id="utr"
                type="text"
                value={utr}
                onChange={(e) => setUtr(e.target.value)}
                placeholder="Enter UTR number"
              />
            </div>
          )}
        </CModalBody>
        <CModalFooter>
          <CButton 
            color="secondary" 
            onClick={() => setMethodModalVisible(false)}
            disabled={actionLoading}
          >
            Cancel
          </CButton>
          <CButton 
            color="primary" 
            onClick={proceedToApprove}
            disabled={!selectedMethod || (selectedMethod === 'manual' && !utr) || actionLoading}
          >
            {actionLoading ? (
              <>
                <CSpinner size="sm" className="me-2" />
                Processing...
              </>
            ) : (
              'Proceed to Approve'
            )}
          </CButton>
        </CModalFooter>
      </CModal>

      {/* Action Modal */}
      <CModal visible={actionModalVisible} onClose={() => setActionModalVisible(false)}>
        <CModalHeader>
          <CModalTitle>
            {actionType === 'approve' ? 'Approve' : 'Reject'} Withdrawal Request
          </CModalTitle>
        </CModalHeader>
        <CModalBody>
          {actionType === 'approve' && selectedMethod && (
            <div className="alert alert-info mb-3">
              <strong>Payment Method:</strong> {selectedMethod.toUpperCase()}
              {selectedMethod === 'manual' && utr && (
                <div><strong>UTR:</strong> {utr}</div>
              )}
            </div>
          )}
          <div className="mb-3">
            <label htmlFor="note" className="form-label">
              Note {actionType === 'approve' ? '(Optional)' : '(Required)'}
            </label>
            <CFormTextarea
              id="note"
              rows="3"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={`Enter note for ${actionType === 'approve' ? 'approval' : 'rejection'}`}
              required={actionType === 'reject'}
            />
            {actionType === 'reject' && (
              <div className="form-text text-danger">
                Note is required for rejection
              </div>
            )}
          </div>
          {error && (
            <CAlert color="danger">
              {error}
            </CAlert>
          )}
        </CModalBody>
        <CModalFooter>
          <CButton 
            color="secondary" 
            onClick={() => {
              setActionModalVisible(false);
              setError('');
            }}
            disabled={actionLoading}
          >
            Cancel
          </CButton>
          <CButton 
            color={actionType === 'approve' ? 'success' : 'danger'} 
            onClick={submitAction}
            disabled={(actionType === 'reject' && !note.trim()) || actionLoading}
          >
            {actionLoading ? (
              <>
                <CSpinner size="sm" className="me-2" />
                Processing...
              </>
            ) : (
              actionType === 'approve' ? 'Approve' : 'Reject'
            )}
          </CButton>
        </CModalFooter>
      </CModal>

      {/* Delete by Date Range Modal - UPDATED WITH STATUS INFO */}
      <CModal visible={deleteModalVisible} onClose={() => setDeleteModalVisible(false)}>
        <CModalHeader>
          <CModalTitle>Delete Pending Withdrawals by Date Range</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <CRow>
            <CCol md={6}>
              <CInputGroup className="mb-3">
                <CInputGroupText>
                  <CIcon icon={cilCalendar} />
                </CInputGroupText>
                <CFormInput
                  type="date"
                  placeholder="From Date"
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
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
                  value={toDate}
                  onChange={(e) => setToDate(e.target.value)}
                />
              </CInputGroup>
            </CCol>
          </CRow>
          <div className="alert alert-warning">
            <strong>Warning:</strong> This action will permanently delete all <strong>pending</strong> withdrawal requests between the selected dates. This cannot be undone.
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
            disabled={!fromDate || !toDate || deleteLoading}
          >
            {deleteLoading ? (
              <>
                <CSpinner size="sm" className="me-2" />
                Deleting...
              </>
            ) : (
              'Delete Pending Records'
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
            <div className="row">
              <div className="col-md-6">
                <table className="table table-striped">
                  <tbody>
                    <tr>
                      <th>User Name</th>
                      <td>{selectedWithdrawal.userName || 'N/A'}</td>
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
                      <th>Date & Time</th>
                      <td>{formatDateTime(selectedWithdrawal.createdAt)}</td>
                    </tr>
                    <tr>
                      <th>Transaction ID</th>
                      <td>
                        {getTransactionId(selectedWithdrawal) ? (
                          <span 
                            className="text-primary" 
                            style={{ fontFamily: 'monospace' }}
                            title="Transaction ID exists - Cannot approve again"
                          >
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
                        <span className={`badge bg-${getStatusInfo(selectedWithdrawal.status).color}`}>
                          {getStatusInfo(selectedWithdrawal.status).text}
                        </span>
                      </td>
                    </tr>
                    {(selectedWithdrawal.rejection_note || selectedWithdrawal.note) && (
                      <tr>
                        <th>Note</th>
                        <td>{getNoteDisplay(selectedWithdrawal)}</td>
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
                          <th>User Bank Name</th>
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

export default WithdrawPoint;