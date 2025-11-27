// // UserDetails.js
// import React, { useState, useEffect } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';
// import {
//   CCard,
//   CCardBody,
//   CCardHeader,
//   CCol,
//   CRow,
//   CButton,
//   CSpinner,
//   CAlert,
//   CBadge,
//   CTable,
//   CTableHead,
//   CTableRow,
//   CTableHeaderCell,
//   CTableBody,
//   CTableDataCell,
//   CNav,
//   CNavItem,
//   CNavLink,
//   CPagination,
//   CPaginationItem,
//   CModal,
//   CModalHeader,
//   CModalTitle,
//   CModalBody,
//   CModalFooter,
//   CFormInput,
//   CFormLabel
// } from '@coreui/react';
// import CIcon from '@coreui/icons-react';
// import { cilArrowLeft, cilPlus, cilMinus } from '@coreui/icons';

// // Add Points Modal Component
// const AddPointsModal = ({ user, onClose, onPointsAdded, visible }) => {
//   const [points, setPoints] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');

//   // Reset state when modal visibility changes
//   useEffect(() => {
//     if (visible) {
//       setPoints('');
//       setLoading(false);
//       setError('');
//     }
//   }, [visible]);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
    
//     if (!points || isNaN(points) || parseInt(points) <= 0) {
//       setError('Please enter a valid points value!');
//       return;
//     }
    
//     setLoading(true);
//     setError('');
    
//     try {
//       const authToken = localStorage.getItem('authToken');
//       if (!authToken) {
//         setError('Authentication token not found. Please login again.');
//         setLoading(false);
//         return;
//       }

//       const response = await fetch(`https://api.dmbossbusiness.com/api/v1/admin/users/${user._id}/add-points`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${authToken}`
//         },
//         body: JSON.stringify({
//           points: parseInt(points)
//         })
//       });

//       const data = await response.json();

//       if (data.success) {
//         onPointsAdded();
//         onClose();
//       } else {
//         setError(data.message || 'Failed to add points');
//       }
//     } catch (err) {
//       console.error('Error adding points:', err);
//       setError(err.message || 'Failed to add points. Please try again.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <CModal visible={visible} onClose={onClose}>
//       <CModalHeader closeButton>
//         <CModalTitle>Add Points to {user.name}</CModalTitle>
//       </CModalHeader>
//       <form onSubmit={handleSubmit}>
//         <CModalBody>
//           {error && (
//             <CAlert color="danger" className="mb-3">
//               {error}
//             </CAlert>
//           )}
          
//           <div className="mb-3">
//             <CFormLabel>Current Points: {user.wallet || 0}</CFormLabel>
//             <CFormInput
//               type="number"
//               value={points}
//               onChange={(e) => setPoints(e.target.value)}
//               placeholder="Enter points to add"
//               min="1"
//               required
//             />
//           </div>
//         </CModalBody>
//         <CModalFooter>
//           <CButton color="secondary" onClick={onClose}>
//             Cancel
//           </CButton>
//           <CButton type="submit" color="primary" disabled={loading}>
//             {loading ? <CSpinner size="sm" /> : 'Add Points'}
//           </CButton>
//         </CModalFooter>
//       </form>
//     </CModal>
//   );
// };

// // Reduce Points Modal Component
// const ReducePointsModal = ({ user, onClose, onPointsReduced, visible }) => {
//   const [points, setPoints] = useState('');
//   const [remark, setRemark] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');

//   // Reset state when modal visibility changes
//   useEffect(() => {
//     if (visible) {
//       setPoints('');
//       setRemark('');
//       setLoading(false);
//       setError('');
//     }
//   }, [visible]);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
    
//     if (!points || isNaN(points) || parseInt(points) <= 0) {
//       setError('Please enter a valid points value!');
//       return;
//     }
    
//     if (parseInt(points) > user.wallet) {
//       setError(`Cannot deduct more than current balance (${user.wallet} points)`);
//       return;
//     }
    
//     setLoading(true);
//     setError('');
    
//     try {
//       const authToken = localStorage.getItem('authToken');
//       if (!authToken) {
//         setError('Authentication token not found. Please login again.');
//         setLoading(false);
//         return;
//       }

//       const requestBody = {
//         points: parseInt(points)
//       };
      
//       // Add remark if provided
//       if (remark.trim()) {
//         requestBody.remark = remark.trim();
//       }

//       const response = await fetch(`https://api.dmbossbusiness.com/api/v1/admin/users/${user._id}/minus-points`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${authToken}`
//         },
//         body: JSON.stringify(requestBody)
//       });

//       const data = await response.json();

//       if (data.success) {
//         onPointsReduced();
//         onClose();
//       } else {
//         setError(data.message || 'Failed to reduce points');
//       }
//     } catch (err) {
//       console.error('Error reducing points:', err);
//       setError(err.message || 'Failed to reduce points. Please try again.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <CModal visible={visible} onClose={onClose}>
//       <CModalHeader closeButton>
//         <CModalTitle>Reduce Points from {user.name}</CModalTitle>
//       </CModalHeader>
//       <form onSubmit={handleSubmit}>
//         <CModalBody>
//           {error && (
//             <CAlert color="danger" className="mb-3">
//               {error}
//             </CAlert>
//           )}
          
//           <div className="mb-3">
//             <CFormLabel>Current Points: {user.wallet || 0}</CFormLabel>
//             <CFormInput
//               type="number"
//               value={points}
//               onChange={(e) => setPoints(e.target.value)}
//               placeholder="Enter points to deduct"
//               min="1"
//               max={user.wallet}
//               required
//             />
//           </div>
//           <div className="mb-3">
//             <CFormLabel>Remark (Optional)</CFormLabel>
//             <CFormInput
//               type="text"
//               value={remark}
//               onChange={(e) => setRemark(e.target.value)}
//               placeholder="Enter reason for deduction"
//             />
//           </div>
//         </CModalBody>
//         <CModalFooter>
//           <CButton color="secondary" onClick={onClose}>
//             Cancel
//           </CButton>
//           <CButton type="submit" color="danger" disabled={loading}>
//             {loading ? <CSpinner size="sm" /> : 'Reduce Points'}
//           </CButton>
//         </CModalFooter>
//       </form>
//     </CModal>
//   );
// };

// const UserDetails = () => {
//   const { userId } = useParams();
//   const navigate = useNavigate();
//   const [userData, setUserData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');
//   const [activeTab, setActiveTab] = useState('all');
//   const [activeBetTab, setActiveBetTab] = useState('all');
//   const [activeTransactionTab, setActiveTransactionTab] = useState('all');
  
//   // Pagination states
//   const [bidCurrentPage, setBidCurrentPage] = useState(1);
//   const [transactionCurrentPage, setTransactionCurrentPage] = useState(1);
//   const [betTransactionCurrentPage, setBetTransactionCurrentPage] = useState(1);
//   const recordsPerPage = 10;

//   // Modal states
//   const [addPointsModal, setAddPointsModal] = useState(false);
//   const [reducePointsModal, setReducePointsModal] = useState(false);

//   useEffect(() => {
//     fetchUserDetails();
//   }, [userId]);

//   // Reset pagination when tabs change
//   useEffect(() => {
//     setBidCurrentPage(1);
//     setTransactionCurrentPage(1);
//     setBetTransactionCurrentPage(1);
//   }, [activeTab, activeBetTab, activeTransactionTab]);

//   const fetchUserDetails = async () => {
//     try {
//       setLoading(true);
//       setError('');
      
//       const authToken = localStorage.getItem('authToken');
//       if (!authToken) {
//         setError('Authentication token not found. Please login again.');
//         setLoading(false);
//         return;
//       }

//       const response = await fetch(`https://api.dmbossbusiness.com/api/v1/admin/users/${userId}`, {
//         method: 'GET',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${authToken}`
//         }
//       });

//       if (!response.ok) {
//         throw new Error(`HTTP error! status: ${response.status}`);
//       }

//       const result = await response.json();
      
//       if (result.success && result.data) {
//         setUserData(result.data);
//         console.log(result.data);
        
//       } else {
//         setError(result.message || 'Failed to fetch user details');
//       }
//     } catch (err) {
//       console.error('Error fetching user details:', err);
//       setError(err.message || 'Failed to fetch user details. Please try again.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const getStatusBadge = (status) => {
//     switch(status) {
//       case 'Active':
//       case 1:
//         return 'success';
//       case 'Suspended':
//         return 'danger';
//       case 'Inactive':
//       case 0:
//         return 'warning';
//       default:
//         return 'secondary';
//     }
//   };

//   const formatDate = (dateString) => {
//   if (!dateString) return 'N/A';
  
//   try {
//     // Handle DD/MM/YYYY format
//     if (dateString.includes('/')) {
//       const [day, month, year] = dateString.split('/');
//       return new Date(`${year}-${month}-${day}`).toLocaleString();
//     }
    
//     // Handle standard ISO format
//     return new Date(dateString).toLocaleString();
//   } catch (e) {
//     console.error('Error formatting date:', e);
//     return dateString;
//   }
// };

//   const formatDateTime = (date, time) => {
//   if (!date) return 'N/A';
  
//   try {
//     // Parse DD/MM/YYYY format
//     const [day, month, year] = date.split('/');
//     const dateObj = new Date(`${year}-${month}-${day}`);
    
//     if (time) {
//       // Parse time in "hh:mm am/pm" format
//       const [hours, minutes, period] = time.match(/(\d+):(\d+) (\w+)/).slice(1);
//       let hours24 = parseInt(hours);
      
//       if (period.toLowerCase() === 'pm' && hours24 !== 12) {
//         hours24 += 12;
//       } else if (period.toLowerCase() === 'am' && hours24 === 12) {
//         hours24 = 0;
//       }
      
//       dateObj.setHours(hours24, parseInt(minutes));
//     }
    
//     return dateObj.toLocaleString();
//   } catch (e) {
//     console.error('Error formatting date:', e);
//     return `${date} ${time || ''}`;
//   }
// };
//   const getTransactionStatusBadge = (status) => {
//     switch(status) {
//       case 'Approved':
//         return 'success';
//       case 'Rejected':
//         return 'danger';
//       case 'Pending':
//         return 'warning';
//       default:
//         return 'secondary';
//     }
//   };

//   const getTransactionTypeBadge = (type) => {
//     switch(type) {
//       case 'deposit':
//         return 'success';
//       case 'withdraw':
//         return 'info';
//       default:
//         return 'secondary';
//     }
//   };

//   const getBidStatusBadge = (status) => {
//     switch(status) {
//       case 'Won':
//       case 'Winner':
//         return 'success';
//       case 'Lost':
//         return 'danger';
//       case 'Pending':
//         return 'warning';
//       default:
//         return 'secondary';
//     }
//   };

//   // Filter transactions based on active tab
//   const getFilteredTransactions = () => {
//     if (!userData || !userData.transactionHistory) return [];
    
//     if (activeTab === 'all') {
//       switch(activeTransactionTab) {
//         case 'credit':
//           return userData.transactionHistory.filter(t => t.type === 'deposit');
//         case 'debit':
//           return userData.transactionHistory.filter(t => t.type === 'withdraw');
//         default:
//           return userData.transactionHistory;
//       }
//     } else if (activeTab === 'bet') {
//       return [];
//     } else {
//       return [];
//     }
//   };

//   // Add this function with your other helper functions
// const formatDateTimeFromPlacedOn = (placedOn) => {
//   if (!placedOn) return 'N/A';
  
//   try {
//     // Parse "DD/MM/YYYY, hh:mm am/pm" format
//     const [datePart, timePart] = placedOn.split(', ');
//     const [day, month, year] = datePart.split('/');
//     const [time, period] = timePart.split(' ');
//     const [hours, minutes] = time.split(':');
    
//     let hours24 = parseInt(hours);
    
//     if (period.toLowerCase() === 'pm' && hours24 !== 12) {
//       hours24 += 12;
//     } else if (period.toLowerCase() === 'am' && hours24 === 12) {
//       hours24 = 0;
//     }
    
//     const dateObj = new Date(`${year}-${month}-${day}`);
//     dateObj.setHours(hours24, parseInt(minutes));
    
//     return dateObj.toLocaleString();
//   } catch (e) {
//     console.error('Error formatting placed on date:', e);
//     return placedOn;
//   }
// };

//   // Filter bet transactions based on active bet tab
//   const getFilteredBetTransactions = () => {
//     if (!userData || !userData.bidHistory) return [];
    
//     switch(activeBetTab) {
//       case 'credit':
//         return userData.bidHistory.filter(bid => 
//           bid["Status"] === "Winner" || bid["Status"] === "Won"
//         );
//       case 'debit':
//         return userData.bidHistory.filter(bid => 
//           bid["Status"] === "Lost"
//         );
//       default:
//         return userData.bidHistory;
//     }
//   };

//   // Get current records for pagination
//   const getCurrentBidRecords = () => {
//     if (!userData || !userData.bidHistory) return [];
    
//     const indexOfLastRecord = bidCurrentPage * recordsPerPage;
//     const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
//     return userData.bidHistory.slice(indexOfFirstRecord, indexOfLastRecord);
//   };

//   const getCurrentTransactionRecords = () => {
//     const filteredTransactions = getFilteredTransactions();
//     const indexOfLastRecord = transactionCurrentPage * recordsPerPage;
//     const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
//     return filteredTransactions.slice(indexOfFirstRecord, indexOfLastRecord);
//   };

//   const getCurrentBetTransactionRecords = () => {
//     const filteredBetTransactions = getFilteredBetTransactions();
//     const indexOfLastRecord = betTransactionCurrentPage * recordsPerPage;
//     const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
//     return filteredBetTransactions.slice(indexOfFirstRecord, indexOfLastRecord);
//   };

//   // Change page
//   const paginate = (pageNumber, setPageFunction) => setPageFunction(pageNumber);

//   // Generate pagination items
//   const renderPagination = (currentPage, totalRecords, setPageFunction) => {
//     const pageNumbers = [];
//     const totalPages = Math.ceil(totalRecords / recordsPerPage);
    
//     // Always show first page
//     pageNumbers.push(1);
    
//     // Show pages around current page
//     const startPage = Math.max(2, currentPage - 1);
//     const endPage = Math.min(totalPages - 1, currentPage + 1);
    
//     if (startPage > 2) {
//       pageNumbers.push('...');
//     }
    
//     for (let i = startPage; i <= endPage; i++) {
//       if (i > 1 && i < totalPages) {
//         pageNumbers.push(i);
//       }
//     }
    
//     if (endPage < totalPages - 1) {
//       pageNumbers.push('...');
//     }
    
//     // Always show last page if there is more than one page
//     if (totalPages > 1) {
//       pageNumbers.push(totalPages);
//     }
    
//     return (
//       <CPagination className="mt-3">
//         <CPaginationItem 
//           disabled={currentPage === 1} 
//           onClick={() => currentPage > 1 && paginate(currentPage - 1, setPageFunction)}
//         >
//           Previous
//         </CPaginationItem>
        
//         {pageNumbers.map((number, index) => (
//           number === '...' ? (
//             <CPaginationItem key={index} disabled>
//               ...
//             </CPaginationItem>
//           ) : (
//             <CPaginationItem
//               key={index}
//               active={number === currentPage}
//               onClick={() => paginate(number, setPageFunction)}
//             >
//               {number}
//             </CPaginationItem>
//           )
//         ))}
        
//         <CPaginationItem 
//           disabled={currentPage === totalPages} 
//           onClick={() => currentPage < totalPages && paginate(currentPage + 1, setPageFunction)}
//         >
//           Next
//         </CPaginationItem>
//       </CPagination>
//     );
//   };

//   // Handle points added
//   const handlePointsAdded = () => {
//     fetchUserDetails(); // Refresh the user details
//   };

//   // Handle points reduced
//   const handlePointsReduced = () => {
//     fetchUserDetails(); // Refresh the user details
//   };

//   if (loading) {
//     return (
//       <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
//         <CSpinner color="primary" />
//       </div>
//     );
//   }

//   const filteredTransactions = getFilteredTransactions();
//   const filteredBetTransactions = getFilteredBetTransactions();
  
//   const currentBidRecords = getCurrentBidRecords();
//   const currentTransactionRecords = getCurrentTransactionRecords();
//   const currentBetTransactionRecords = getCurrentBetTransactionRecords();

//   return (
//     <div>
//       <CButton color="primary" className="mb-3" onClick={() => navigate(-1)}>
//         <CIcon icon={cilArrowLeft} className="me-2" />
//         Back to Users
//       </CButton>

//       {error && (
//         <CAlert color="danger" className="mb-3">
//           {error}
//         </CAlert>     
//       )}

//       {userData ? (
//         <>
//           <CCard className="mb-4">
//             <CCardHeader>
//               <h5>User Information</h5>
//               <div className="d-flex gap-2 mt-2">
//                 <CButton
//                   size="sm"
//                   color="success"
//                   className="text-white"
//                   onClick={() => setAddPointsModal(true)}
//                   title="Add Points"
//                 >
//                   <CIcon icon={cilPlus} className="me-1" />
//                   Add Points
//                 </CButton>
//                 <CButton
//                   size="sm"
//                   color="danger"
//                   className="text-white"
//                   onClick={() => setReducePointsModal(true)}
//                   title="Reduce Points"
//                 >
//                   <CIcon icon={cilMinus} className="me-1" />
//                   Reduce Points
//                 </CButton>
//               </div>
//             </CCardHeader>
//             <CCardBody>
//               <CRow>
//                 <CCol md={6}>
//                   <p><strong>User ID:</strong> {userData._id || 'N/A'}</p>
//                   <p><strong>Name:</strong> {userData.name || 'N/A'}</p>
//                   <p><strong>Mobile:</strong> {userData.mobile || 'N/A'}</p>
//                 </CCol>
//                 <CCol md={6}>
//                   <p><strong>Status:</strong>
//                     <CBadge color={getStatusBadge(userData.active)} className="ms-2">
//                       {userData.active === 1 ? 'Active' : 'Inactive'}
//                     </CBadge>
//                   </p>
//                   <p><strong>Verification:</strong>
//                     <CBadge color={userData.verify === "1" ? 'success' : 'warning'} className="ms-2">
//                       {userData.verify === "1" ? 'Verified' : 'Not Verified'}
//                     </CBadge>
//                   </p>
//                   <p><strong>Transfer Points:</strong>
//                     <CBadge color={userData.transfer_points_status === "1" ? 'success' : 'warning'} className="ms-2">
//                       {userData.transfer_points_status === "1" ? 'Enabled' : 'Disabled'}
//                     </CBadge>
//                   </p>
//                   <p><strong>PayTM:</strong>
//                     <CBadge color={userData.paytm === "1" ? 'success' : 'warning'} className="ms-2">
//                       {userData.paytm === "1" ? 'Linked' : 'Not Linked'}
//                     </CBadge>
//                   </p>
//                 </CCol>
//               </CRow>
//               <CRow className="mt-3">
//                 <CCol md={6}>
//                   <p><strong>Wallet Balance:</strong> ₹{userData.wallet || 0}</p>
//                   <p><strong>Created At:</strong> {formatDate(userData.created_at)}</p>
//                 </CCol>
//                 <CCol md={6}>
//                   <p><strong>Referral Code:</strong> {userData.refcode || 'N/A'}</p>
//                   <p><strong>Updated At:</strong> {userData.updated_at ? formatDate(userData.updated_at) : 'N/A'}</p>
//                 </CCol>
//               </CRow>
//             </CCardBody>
//           </CCard>

//           {userData.bankDetails && (
//             <CCard className="mb-4">
//               <CCardHeader>
//                 <h5>Bank Details</h5>
//               </CCardHeader>
//               <CCardBody>
//                 <CRow>
//                   <CCol md={6}>
//                     <p><strong>Account Holder:</strong> {userData.bankDetails.account_holder_name || 'N/A'}</p>
//                     <p><strong>Account Number:</strong> {userData.bankDetails.account_number ? `${userData.bankDetails.account_number}` : 'N/A'}</p>
//                     <p><strong>IFSC Code:</strong> {userData.bankDetails.ifsc_code || 'N/A'}</p>
//                   </CCol>
//                   <CCol md={6}>
//                     <p><strong>Bank Name:</strong> {userData.bankDetails.bank_name || 'N/A'}</p>
//                     <p><strong>Bank ID:</strong> {userData.bankDetails.bank_id || 'N/A'}</p>
//                     <p><strong>Added On:</strong> {formatDate(userData.bankDetails.createdAt)}</p>
//                   </CCol>
//                 </CRow>
//               </CCardBody>
//             </CCard>
//           )}

//           <CCard className="mb-4">
//             <CCardHeader>
//               <h5>Transaction History</h5>
//             </CCardHeader>
//             <CCardBody>
//               <CNav variant="tabs">
//                 <CNavItem>
//                   <CNavLink 
//                     active={activeTab === 'all'} 
//                     onClick={() => {
//                       setActiveTab('all');
//                       setActiveTransactionTab('all');
//                     }}
//                     style={{ cursor: 'pointer' }}
//                   >
//                     All Transactions
//                   </CNavLink>
//                 </CNavItem>
//                 <CNavItem>
//                   <CNavLink 
//                     active={activeTab === 'bet'} 
//                     onClick={() => setActiveTab('bet')}
//                     style={{ cursor: 'pointer' }}
//                   >
//                     Bet Transactions
//                   </CNavLink>
//                 </CNavItem>
//               </CNav>
              
//               <div className="mt-3">
//                 {activeTab === 'bet' ? (
//                   <>
//                     <CNav variant="pills" className="mb-3">
//                       <CNavItem>
//                         <CNavLink 
//                           active={activeBetTab === 'all'} 
//                           onClick={() => setActiveBetTab('all')}
//                           style={{ cursor: 'pointer' }}
//                         >
//                           All Bets
//                         </CNavLink>
//                       </CNavItem>
//                       <CNavItem>
//                         <CNavLink 
//                           active={activeBetTab === 'credit'} 
//                           onClick={() => setActiveBetTab('credit')}
//                           style={{ cursor: 'pointer' }}
//                         >
//                           Credit
//                         </CNavLink>
//                       </CNavItem>
//                       <CNavItem>
//                         <CNavLink 
//                           active={activeBetTab === 'debit'} 
//                           onClick={() => setActiveBetTab('debit')}
//                           style={{ cursor: 'pointer' }}
//                         >
//                           Debit
//                         </CNavLink>
//                       </CNavItem>
//                     </CNav>
                    
//                     {filteredBetTransactions.length > 0 ? (
//                       <>
                     
// <CTable striped bordered hover responsive>
//   <CTableHead>
//     <CTableRow>
//       <CTableHeaderCell>Sr. No.</CTableHeaderCell>
//       <CTableHeaderCell>Game Name</CTableHeaderCell>
//       <CTableHeaderCell>Game Type</CTableHeaderCell>
//       <CTableHeaderCell>Digits</CTableHeaderCell>
//       <CTableHeaderCell>Points</CTableHeaderCell>
//       <CTableHeaderCell>Date & Time</CTableHeaderCell>
//       <CTableHeaderCell>Session</CTableHeaderCell>
//       <CTableHeaderCell>Status</CTableHeaderCell>
//       <CTableHeaderCell>Amount</CTableHeaderCell>
//     </CTableRow>
//   </CTableHead>
//   <CTableBody>
//     {currentBetTransactionRecords.map((bid, index) => (
//       <CTableRow key={index}>
//         <CTableDataCell>{(betTransactionCurrentPage - 1) * recordsPerPage + index + 1}</CTableDataCell>
//         <CTableDataCell>{bid["Game Name"] || 'N/A'}</CTableDataCell>
//         <CTableDataCell>{bid["Game Type"] || 'N/A'}</CTableDataCell>
//         <CTableDataCell>{bid["Digits"] || 'N/A'}</CTableDataCell>
//         <CTableDataCell>{bid["Points"] || 0}</CTableDataCell>
//         <CTableDataCell>
//           {bid["Placed on"] ? formatDateTimeFromPlacedOn(bid["Placed on"]) : 'N/A'}
//         </CTableDataCell>
//         <CTableDataCell>{bid["Session"] || 'N/A'}</CTableDataCell>
//         <CTableDataCell>
//           <CBadge color={getBidStatusBadge(bid["Status"])}>
//             {bid["Status"] || 'N/A'}
//           </CBadge>
//         </CTableDataCell>
//         <CTableDataCell>
//           <span className={bid["Status"] === "Winner" || bid["Status"] === "Won" ? "text-success" : "text-danger"}>
//             {bid["Status"] === "Winner" || bid["Status"] === "Won" 
//               ? `₹${bid["Win Amount"] || 0}` 
//               : `-₹${bid["Points"] || 0}`}
//           </span>
//         </CTableDataCell>
//       </CTableRow>
//     ))}
//   </CTableBody>
// </CTable>
//                         {renderPagination(betTransactionCurrentPage, filteredBetTransactions.length, setBetTransactionCurrentPage)}
//                       </>
//                     ) : (
//                       <p className="mt-3">
//                         {activeBetTab === 'all' && 'No bet transactions available.'}
//                         {activeBetTab === 'credit' && 'No credit (winning) bets available.'}
//                         {activeBetTab === 'debit' && 'No debit (losing) bets available.'}
//                       </p>
//                     )}
//                   </>
//                 ) : (
//                   <>
//                     {activeTab === 'all' && (
//                       <CNav variant="pills" className="mb-3">
//                         <CNavItem>
//                           <CNavLink 
//                             active={activeTransactionTab === 'all'} 
//                             onClick={() => setActiveTransactionTab('all')}
//                             style={{ cursor: 'pointer' }}
//                           >
//                             All Transactions
//                           </CNavLink>
//                         </CNavItem>
//                         <CNavItem>
//                           <CNavLink 
//                             active={activeTransactionTab === 'credit'} 
//                             onClick={() => setActiveTransactionTab('credit')}
//                             style={{ cursor: 'pointer' }}
//                           >
//                             Credit
//                           </CNavLink>
//                         </CNavItem>
//                         <CNavItem>
//                           <CNavLink 
//                             active={activeTransactionTab === 'debit'} 
//                             onClick={() => setActiveTransactionTab('debit')}
//                             style={{ cursor: 'pointer' }}
//                           >
//                             Debit
//                           </CNavLink>
//                         </CNavItem>
//                       </CNav>
//                     )}
                    
//                     {filteredTransactions.length > 0 ? (
//                       <>
//                         <CTable striped bordered hover responsive>
//                           <CTableHead>
//                             <CTableRow>
//                               <CTableHeaderCell>#</CTableHeaderCell>
//                               <CTableHeaderCell>Type</CTableHeaderCell>
//                               <CTableHeaderCell>Amount</CTableHeaderCell>
//                               <CTableHeaderCell>Mode</CTableHeaderCell>
//                               <CTableHeaderCell>Status</CTableHeaderCell>
//                               <CTableHeaderCell>Narration</CTableHeaderCell>
//                               <CTableHeaderCell>Rejection Note</CTableHeaderCell>
//                               <CTableHeaderCell>Date & Time</CTableHeaderCell>
//                             </CTableRow>
//                           </CTableHead>
//                           <CTableBody>
//                             {currentTransactionRecords.map((transaction, index) => (
//                               <CTableRow key={index}>
//                                 <CTableDataCell>{(transactionCurrentPage - 1) * recordsPerPage + index + 1}</CTableDataCell>
//                                 <CTableDataCell>
//                                   <CBadge color={getTransactionTypeBadge(transaction.type)}>
//                                     {transaction.type ? transaction.type.toUpperCase() : 'N/A'}
//                                   </CBadge>
//                                 </CTableDataCell>
//                                 <CTableDataCell>₹{transaction.amount || 0}</CTableDataCell>
//                                 <CTableDataCell>{transaction.mode || 'N/A'}</CTableDataCell>
//                                 <CTableDataCell>
//                                   <CBadge color={getTransactionStatusBadge(transaction.status)}>
//                                     {transaction.status || 'N/A'}
//                                   </CBadge>
//                                 </CTableDataCell>
//                                 <CTableDataCell>{transaction.narration || 'N/A'}</CTableDataCell>
//                                 <CTableDataCell>{transaction.rejectionNote || 'N/A'}</CTableDataCell>
//                                 <CTableDataCell>
//                                   {formatDateTime(transaction.date, transaction.time)}
//                                 </CTableDataCell>
//                               </CTableRow>
//                             ))}
//                           </CTableBody>
//                         </CTable>
//                         {renderPagination(transactionCurrentPage, filteredTransactions.length, setTransactionCurrentPage)}
//                       </>
//                     ) : (
//                       <p className="mt-3">
//                         {activeTab === 'all' && activeTransactionTab === 'all' && 'No transaction history available.'}
//                         {activeTab === 'all' && activeTransactionTab === 'credit' && 'No credit (deposit) transactions available.'}
//                         {activeTab === 'all' && activeTransactionTab === 'debit' && 'No debit (withdrawal) transactions available.'}
//                       </p>
//                     )}
//                   </>
//                 )}
//               </div>
//             </CCardBody>
//           </CCard>
//         </>
//       ) : (
//         <CAlert color="warning">
//           No user data found.
//         </CAlert>
//       )}

//       {/* Add Points Modal */}
//       {userData && (
//         <AddPointsModal 
//           user={userData} 
//           onClose={() => setAddPointsModal(false)} 
//           onPointsAdded={handlePointsAdded}
//           visible={addPointsModal}
//         />
//       )}

//       {/* Reduce Points Modal */}
//       {userData && (
//         <ReducePointsModal 
//           user={userData} 
//           onClose={() => setReducePointsModal(false)} 
//           onPointsReduced={handlePointsReduced}
//           visible={reducePointsModal}
//         />
//       )}
//     </div>
//   );
// };

// export default UserDetails;






// UserDetails.js
// import React, { useState, useEffect } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';
// import {
//   CCard,
//   CCardBody,
//   CCardHeader,
//   CCol,
//   CRow,
//   CButton,
//   CSpinner,
//   CAlert,
//   CBadge,
//   CTable,
//   CTableHead,
//   CTableRow,
//   CTableHeaderCell,
//   CTableBody,
//   CTableDataCell,
//   CNav,
//   CNavItem,
//   CNavLink,
//   CPagination,
//   CPaginationItem,
//   CModal,
//   CModalHeader,
//   CModalTitle,
//   CModalBody,
//   CModalFooter,
//   CFormInput,
//   CFormLabel
// } from '@coreui/react';
// import CIcon from '@coreui/icons-react';
// import { cilArrowLeft, cilPlus, cilMinus } from '@coreui/icons';

// // Add Points Modal Component
// const AddPointsModal = ({ user, onClose, onPointsAdded, visible }) => {
//   const [points, setPoints] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');

//   // Reset state when modal visibility changes
//   useEffect(() => {
//     if (visible) {
//       setPoints('');
//       setLoading(false);
//       setError('');
//     }
//   }, [visible]);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
    
//     if (!points || isNaN(points) || parseInt(points) <= 0) {
//       setError('Please enter a valid points value!');
//       return;
//     }
    
//     setLoading(true);
//     setError('');
    
//     try {
//       const authToken = localStorage.getItem('authToken');
//       if (!authToken) {
//         setError('Authentication token not found. Please login again.');
//         setLoading(false);
//         return;
//       }

//       const response = await fetch(`https://api.dmbossbusiness.com/api/v1/admin/users/${user._id}/add-points`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${authToken}`
//         },
//         body: JSON.stringify({
//           points: parseInt(points)
//         })
//       });

//       const data = await response.json();

//       if (data.success) {
//         onPointsAdded();
//         onClose();
//       } else {
//         setError(data.message || 'Failed to add points');
//       }
//     } catch (err) {
//       console.error('Error adding points:', err);
//       setError(err.message || 'Failed to add points. Please try again.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <CModal visible={visible} onClose={onClose}>
//       <CModalHeader closeButton>
//         <CModalTitle>Add Points to {user.name}</CModalTitle>
//       </CModalHeader>
//       <form onSubmit={handleSubmit}>
//         <CModalBody>
//           {error && (
//             <CAlert color="danger" className="mb-3">
//               {error}
//             </CAlert>
//           )}
          
//           <div className="mb-3">
//             <CFormLabel>Current Points: {user.wallet || 0}</CFormLabel>
//             <CFormInput
//               type="number"
//               value={points}
//               onChange={(e) => setPoints(e.target.value)}
//               placeholder="Enter points to add"
//               min="1"
//               required
//             />
//           </div>
//         </CModalBody>
//         <CModalFooter>
//           <CButton color="secondary" onClick={onClose}>
//             Cancel
//           </CButton>
//           <CButton type="submit" color="primary" disabled={loading}>
//             {loading ? <CSpinner size="sm" /> : 'Add Points'}
//           </CButton>
//         </CModalFooter>
//       </form>
//     </CModal>
//   );
// };

// // Reduce Points Modal Component
// const ReducePointsModal = ({ user, onClose, onPointsReduced, visible }) => {
//   const [points, setPoints] = useState('');
//   const [remark, setRemark] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');

//   // Reset state when modal visibility changes
//   useEffect(() => {
//     if (visible) {
//       setPoints('');
//       setRemark('');
//       setLoading(false);
//       setError('');
//     }
//   }, [visible]);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
    
//     if (!points || isNaN(points) || parseInt(points) <= 0) {
//       setError('Please enter a valid points value!');
//       return;
//     }
    
//     if (parseInt(points) > user.wallet) {
//       setError(`Cannot deduct more than current balance (${user.wallet} points)`);
//       return;
//     }
    
//     setLoading(true);
//     setError('');
    
//     try {
//       const authToken = localStorage.getItem('authToken');
//       if (!authToken) {
//         setError('Authentication token not found. Please login again.');
//         setLoading(false);
//         return;
//       }

//       const requestBody = {
//         points: parseInt(points)
//       };
      
//       // Add remark if provided
//       if (remark.trim()) {
//         requestBody.remark = remark.trim();
//       }

//       const response = await fetch(`https://api.dmbossbusiness.com/api/v1/admin/users/${user._id}/minus-points`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${authToken}`
//         },
//         body: JSON.stringify(requestBody)
//       });

//       const data = await response.json();

//       if (data.success) {
//         onPointsReduced();
//         onClose();
//       } else {
//         setError(data.message || 'Failed to reduce points');
//       }
//     } catch (err) {
//       console.error('Error reducing points:', err);
//       setError(err.message || 'Failed to reduce points. Please try again.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <CModal visible={visible} onClose={onClose}>
//       <CModalHeader closeButton>
//         <CModalTitle>Reduce Points from {user.name}</CModalTitle>
//       </CModalHeader>
//       <form onSubmit={handleSubmit}>
//         <CModalBody>
//           {error && (
//             <CAlert color="danger" className="mb-3">
//               {error}
//             </CAlert>
//           )}
          
//           <div className="mb-3">
//             <CFormLabel>Current Points: {user.wallet || 0}</CFormLabel>
//             <CFormInput
//               type="number"
//               value={points}
//               onChange={(e) => setPoints(e.target.value)}
//               placeholder="Enter points to deduct"
//               min="1"
//               max={user.wallet}
//               required
//             />
//           </div>
//           <div className="mb-3">
//             <CFormLabel>Remark (Optional)</CFormLabel>
//             <CFormInput
//               type="text"
//               value={remark}
//               onChange={(e) => setRemark(e.target.value)}
//               placeholder="Enter reason for deduction"
//             />
//           </div>
//         </CModalBody>
//         <CModalFooter>
//           <CButton color="secondary" onClick={onClose}>
//             Cancel
//           </CButton>
//           <CButton type="submit" color="danger" disabled={loading}>
//             {loading ? <CSpinner size="sm" /> : 'Reduce Points'}
//           </CButton>
//         </CModalFooter>
//       </form>
//     </CModal>
//   );
// };

// const UserDetails = () => {
//   const { userId } = useParams();
//   const navigate = useNavigate();
//   const [userData, setUserData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');
//   const [activeTab, setActiveTab] = useState('all');
//   const [activeBetTab, setActiveBetTab] = useState('all');
//   const [activeTransactionTab, setActiveTransactionTab] = useState('all');
  
//   // Pagination states
//   const [bidCurrentPage, setBidCurrentPage] = useState(1);
//   const [transactionCurrentPage, setTransactionCurrentPage] = useState(1);
//   const [betTransactionCurrentPage, setBetTransactionCurrentPage] = useState(1);
//   const recordsPerPage = 10;

//   // Modal states
//   const [addPointsModal, setAddPointsModal] = useState(false);
//   const [reducePointsModal, setReducePointsModal] = useState(false);

//   useEffect(() => {
//     fetchUserDetails();
//   }, [userId]);

//   // Reset pagination when tabs change
//   useEffect(() => {
//     setBidCurrentPage(1);
//     setTransactionCurrentPage(1);
//     setBetTransactionCurrentPage(1);
//   }, [activeTab, activeBetTab, activeTransactionTab]);

//   const fetchUserDetails = async () => {
//     try {
//       setLoading(true);
//       setError('');
      
//       const authToken = localStorage.getItem('authToken');
//       if (!authToken) {
//         setError('Authentication token not found. Please login again.');
//         setLoading(false);
//         return;
//       }

//       const response = await fetch(`https://api.dmbossbusiness.com/api/v1/admin/users/${userId}`, {
//         method: 'GET',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${authToken}`
//         }
//       });

//       if (!response.ok) {
//         throw new Error(`HTTP error! status: ${response.status}`);
//       }

//       const result = await response.json();
      
//       if (result.success && result.data) {
//         setUserData(result.data);
//         console.log(result.data);
        
//       } else {
//         setError(result.message || 'Failed to fetch user details');
//       }
//     } catch (err) {
//       console.error('Error fetching user details:', err);
//       setError(err.message || 'Failed to fetch user details. Please try again.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const getStatusBadge = (status) => {
//     switch(status) {
//       case 'Active':
//       case 1:
//         return 'success';
//       case 'Suspended':
//         return 'danger';
//       case 'Inactive':
//       case 0:
//         return 'warning';
//       default:
//         return 'secondary';
//     }
//   };

//   const formatDate = (dateString) => {
//   if (!dateString) return 'N/A';
  
//   try {
//     // Handle DD/MM/YYYY format
//     if (dateString.includes('/')) {
//       const [day, month, year] = dateString.split('/');
//       return new Date(`${year}-${month}-${day}`).toLocaleString();
//     }
    
//     // Handle standard ISO format
//     return new Date(dateString).toLocaleString();
//   } catch (e) {
//     console.error('Error formatting date:', e);
//     return dateString;
//   }
// };

//   const formatDateTime = (date, time) => {
//   if (!date) return 'N/A';
  
//   try {
//     // Parse DD/MM/YYYY format
//     const [day, month, year] = date.split('/');
//     const dateObj = new Date(`${year}-${month}-${day}`);
    
//     if (time) {
//       // Parse time in "hh:mm am/pm" format
//       const [hours, minutes, period] = time.match(/(\d+):(\d+) (\w+)/).slice(1);
//       let hours24 = parseInt(hours);
      
//       if (period.toLowerCase() === 'pm' && hours24 !== 12) {
//         hours24 += 12;
//       } else if (period.toLowerCase() === 'am' && hours24 === 12) {
//         hours24 = 0;
//       }
      
//       dateObj.setHours(hours24, parseInt(minutes));
//     }
    
//     return dateObj.toLocaleString();
//   } catch (e) {
//     console.error('Error formatting date:', e);
//     return `${date} ${time || ''}`;
//   }
// };
//   const getTransactionStatusBadge = (status) => {
//     switch(status) {
//       case 'Approved':
//         return 'success';
//       case 'Rejected':
//         return 'danger';
//       case 'Pending':
//         return 'warning';
//       default:
//         return 'secondary';
//     }
//   };

//   const getTransactionTypeBadge = (type) => {
//     switch(type) {
//       case 'deposit':
//         return 'success';
//       case 'withdraw':
//         return 'info';
//       default:
//         return 'secondary';
//     }
//   };

//   const getBidStatusBadge = (status) => {
//     switch(status) {
//       case 'Won':
//       case 'Winner':
//         return 'success';
//       case 'Lost':
//         return 'danger';
//       case 'Pending':
//         return 'warning';
//       default:
//         return 'secondary';
//     }
//   };

//   // Filter transactions based on active tab
//   const getFilteredTransactions = () => {
//     if (!userData || !userData.transactionHistory) return [];
    
//     if (activeTab === 'all') {
//       switch(activeTransactionTab) {
//         case 'credit':
//           return userData.transactionHistory.filter(t => t.type === 'deposit');
//         case 'debit':
//           return userData.transactionHistory.filter(t => t.type === 'withdraw');
//         default:
//           return userData.transactionHistory;
//       }
//     } else if (activeTab === 'bet') {
//       return [];
//     } else {
//       return [];
//     }
//   };

//   // Add this function with your other helper functions
// const formatDateTimeFromPlacedOn = (placedOn) => {
//   if (!placedOn) return 'N/A';
  
//   try {
//     // Parse "DD/MM/YYYY, hh:mm am/pm" format
//     const [datePart, timePart] = placedOn.split(', ');
//     const [day, month, year] = datePart.split('/');
//     const [time, period] = timePart.split(' ');
//     const [hours, minutes] = time.split(':');
    
//     let hours24 = parseInt(hours);
    
//     if (period.toLowerCase() === 'pm' && hours24 !== 12) {
//       hours24 += 12;
//     } else if (period.toLowerCase() === 'am' && hours24 === 12) {
//       hours24 = 0;
//     }
    
//     const dateObj = new Date(`${year}-${month}-${day}`);
//     dateObj.setHours(hours24, parseInt(minutes));
    
//     return dateObj.toLocaleString();
//   } catch (e) {
//     console.error('Error formatting placed on date:', e);
//     return placedOn;
//   }
// };

//   // Filter bet transactions based on active bet tab
//   const getFilteredBetTransactions = () => {
//     if (!userData || !userData.bidHistory) return [];
    
//     switch(activeBetTab) {
//       case 'credit':
//         return userData.bidHistory.filter(bid => 
//           bid["Status"] === "Winner" || bid["Status"] === "Won"
//         );
//       case 'debit':
//         return userData.bidHistory.filter(bid => 
//           bid["Status"] === "Lost"
//         );
//       default:
//         return userData.bidHistory;
//     }
//   };

//   // Get current records for pagination
//   const getCurrentBidRecords = () => {
//     if (!userData || !userData.bidHistory) return [];
    
//     const indexOfLastRecord = bidCurrentPage * recordsPerPage;
//     const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
//     return userData.bidHistory.slice(indexOfFirstRecord, indexOfLastRecord);
//   };

//   const getCurrentTransactionRecords = () => {
//     const filteredTransactions = getFilteredTransactions();
//     const indexOfLastRecord = transactionCurrentPage * recordsPerPage;
//     const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
//     return filteredTransactions.slice(indexOfFirstRecord, indexOfLastRecord);
//   };

//   const getCurrentBetTransactionRecords = () => {
//     const filteredBetTransactions = getFilteredBetTransactions();
//     const indexOfLastRecord = betTransactionCurrentPage * recordsPerPage;
//     const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
//     return filteredBetTransactions.slice(indexOfFirstRecord, indexOfLastRecord);
//   };

//   // Change page
//   const paginate = (pageNumber, setPageFunction) => setPageFunction(pageNumber);

//   // Generate pagination items
//   const renderPagination = (currentPage, totalRecords, setPageFunction) => {
//     const pageNumbers = [];
//     const totalPages = Math.ceil(totalRecords / recordsPerPage);
    
//     // Always show first page
//     pageNumbers.push(1);
    
//     // Show pages around current page
//     const startPage = Math.max(2, currentPage - 1);
//     const endPage = Math.min(totalPages - 1, currentPage + 1);
    
//     if (startPage > 2) {
//       pageNumbers.push('...');
//     }
    
//     for (let i = startPage; i <= endPage; i++) {
//       if (i > 1 && i < totalPages) {
//         pageNumbers.push(i);
//       }
//     }
    
//     if (endPage < totalPages - 1) {
//       pageNumbers.push('...');
//     }
    
//     // Always show last page if there is more than one page
//     if (totalPages > 1) {
//       pageNumbers.push(totalPages);
//     }
    
//     return (
//       <CPagination className="mt-3">
//         <CPaginationItem 
//           disabled={currentPage === 1} 
//           onClick={() => currentPage > 1 && paginate(currentPage - 1, setPageFunction)}
//         >
//           Previous
//         </CPaginationItem>
        
//         {pageNumbers.map((number, index) => (
//           number === '...' ? (
//             <CPaginationItem key={index} disabled>
//               ...
//             </CPaginationItem>
//           ) : (
//             <CPaginationItem
//               key={index}
//               active={number === currentPage}
//               onClick={() => paginate(number, setPageFunction)}
//             >
//               {number}
//             </CPaginationItem>
//           )
//         ))}
        
//         <CPaginationItem 
//           disabled={currentPage === totalPages} 
//           onClick={() => currentPage < totalPages && paginate(currentPage + 1, setPageFunction)}
//         >
//           Next
//         </CPaginationItem>
//       </CPagination>
//     );
//   };

//   // Handle points added
//   const handlePointsAdded = () => {
//     fetchUserDetails(); // Refresh the user details
//   };

//   // Handle points reduced
//   const handlePointsReduced = () => {
//     fetchUserDetails(); // Refresh the user details
//   };

//   if (loading) {
//     return (
//       <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
//         <CSpinner color="primary" />
//       </div>
//     );
//   }

//   const filteredTransactions = getFilteredTransactions();
//   const filteredBetTransactions = getFilteredBetTransactions();
  
//   const currentBidRecords = getCurrentBidRecords();
//   const currentTransactionRecords = getCurrentTransactionRecords();
//   const currentBetTransactionRecords = getCurrentBetTransactionRecords();

//   return (
//     <div>
//       <CButton color="primary" className="mb-3" onClick={() => navigate(-1)}>
//         <CIcon icon={cilArrowLeft} className="me-2" />
//         Back to Users
//       </CButton>

//       {error && (
//         <CAlert color="danger" className="mb-3">
//           {error}
//         </CAlert>     
//       )}

//       {userData ? (
//         <>
//           <CCard className="mb-4">
//             <CCardHeader>
//               <h5>User Information</h5>
//               <div className="d-flex gap-2 mt-2">
//                 <CButton
//                   size="sm"
//                   color="success"
//                   className="text-white"
//                   onClick={() => setAddPointsModal(true)}
//                   title="Add Points"
//                 >
//                   <CIcon icon={cilPlus} className="me-1" />
//                   Add Points
//                 </CButton>
//                 <CButton
//                   size="sm"
//                   color="danger"
//                   className="text-white"
//                   onClick={() => setReducePointsModal(true)}
//                   title="Reduce Points"
//                 >
//                   <CIcon icon={cilMinus} className="me-1" />
//                   Reduce Points
//                 </CButton>
//               </div>
//             </CCardHeader>
//             <CCardBody>
//               <CRow>
//                 <CCol md={6}>
//                   <p><strong>User ID:</strong> {userData._id || 'N/A'}</p>
//                   <p><strong>Name:</strong> {userData.name || 'N/A'}</p>
//                   <p><strong>Mobile:</strong> {userData.mobile || 'N/A'}</p>
//                 </CCol>
//                 <CCol md={6}>
//                   <p><strong>Status:</strong>
//                     <CBadge color={getStatusBadge(userData.active)} className="ms-2">
//                       {userData.active === 1 ? 'Active' : 'Inactive'}
//                     </CBadge>
//                   </p>
//                   <p><strong>Verification:</strong>
//                     <CBadge color={userData.verify === "1" ? 'success' : 'warning'} className="ms-2">
//                       {userData.verify === "1" ? 'Verified' : 'Not Verified'}
//                     </CBadge>
//                   </p>
//                   <p><strong>Transfer Points:</strong>
//                     <CBadge color={userData.transfer_points_status === "1" ? 'success' : 'warning'} className="ms-2">
//                       {userData.transfer_points_status === "1" ? 'Enabled' : 'Disabled'}
//                     </CBadge>
//                   </p>
//                   <p><strong>PayTM:</strong>
//                     <CBadge color={userData.paytm === "1" ? 'success' : 'warning'} className="ms-2">
//                       {userData.paytm === "1" ? 'Linked' : 'Not Linked'}
//                     </CBadge>
//                   </p>
//                 </CCol>
//               </CRow>
//               <CRow className="mt-3">
//                 <CCol md={6}>
//                   <p><strong>Wallet Balance:</strong> ₹{userData.wallet || 0}</p>
//                   <p><strong>Created At:</strong> {formatDate(userData.created_at)}</p>
//                 </CCol>
//                 <CCol md={6}>
//                   <p><strong>Referral Code:</strong> {userData.refcode || 'N/A'}</p>
//                   <p><strong>Updated At:</strong> {userData.updated_at ? formatDate(userData.updated_at) : 'N/A'}</p>
//                 </CCol>
//               </CRow>
//             </CCardBody>
//           </CCard>

//           {userData.bankDetails && (
//             <CCard className="mb-4">
//               <CCardHeader>
//                 <h5>Bank Details</h5>
//               </CCardHeader>
//               <CCardBody>
//                 <CRow>
//                   <CCol md={6}>
//                     <p><strong>Account Holder:</strong> {userData.bankDetails.account_holder_name || 'N/A'}</p>
//                     <p><strong>Account Number:</strong> {userData.bankDetails.account_number ? `${userData.bankDetails.account_number}` : 'N/A'}</p>
//                     <p><strong>IFSC Code:</strong> {userData.bankDetails.ifsc_code || 'N/A'}</p>
//                   </CCol>
//                   <CCol md={6}>
//                     <p><strong>Bank Name:</strong> {userData.bankDetails.bank_name || 'N/A'}</p>
//                     <p><strong>Bank ID:</strong> {userData.bankDetails.bank_id || 'N/A'}</p>
//                     <p><strong>Added On:</strong> {formatDate(userData.bankDetails.createdAt)}</p>
//                   </CCol>
//                 </CRow>
//               </CCardBody>
//             </CCard>
//           )}

//           <CCard className="mb-4">
//             <CCardHeader>
//               <h5>Transaction History</h5>
//             </CCardHeader>
//             <CCardBody>
//               <CNav variant="tabs">
//                 <CNavItem>
//                   <CNavLink 
//                     active={activeTab === 'all'} 
//                     onClick={() => {
//                       setActiveTab('all');
//                       setActiveTransactionTab('all');
//                     }}
//                     style={{ cursor: 'pointer' }}
//                   >
//                     All Transactions
//                   </CNavLink>
//                 </CNavItem>
//                 <CNavItem>
//                   <CNavLink 
//                     active={activeTab === 'bet'} 
//                     onClick={() => setActiveTab('bet')}
//                     style={{ cursor: 'pointer' }}
//                   >
//                     Bet Transactions
//                   </CNavLink>
//                 </CNavItem>
//               </CNav>
              
//               <div className="mt-3">
//                 {activeTab === 'bet' ? (
//                   <>
//                     <CNav variant="pills" className="mb-3">
//                       <CNavItem>
//                         <CNavLink 
//                           active={activeBetTab === 'all'} 
//                           onClick={() => setActiveBetTab('all')}
//                           style={{ cursor: 'pointer' }}
//                         >
//                           All Bets
//                         </CNavLink>
//                       </CNavItem>
//                       <CNavItem>
//                         <CNavLink 
//                           active={activeBetTab === 'credit'} 
//                           onClick={() => setActiveBetTab('credit')}
//                           style={{ cursor: 'pointer' }}
//                         >
//                           Credit
//                         </CNavLink>
//                       </CNavItem>
//                       <CNavItem>
//                         <CNavLink 
//                           active={activeBetTab === 'debit'} 
//                           onClick={() => setActiveBetTab('debit')}
//                           style={{ cursor: 'pointer' }}
//                         >
//                           Debit
//                         </CNavLink>
//                       </CNavItem>
//                     </CNav>
                    
//                     {filteredBetTransactions.length > 0 ? (
//                       <>
//                         <CTable striped bordered hover responsive>
//                           <CTableHead>
//                             <CTableRow>
//                               <CTableHeaderCell>Sr. No.</CTableHeaderCell>
//                               <CTableHeaderCell>Game Name</CTableHeaderCell>
//                               <CTableHeaderCell>Game Type</CTableHeaderCell>
//                               <CTableHeaderCell>Digits</CTableHeaderCell>
//                               <CTableHeaderCell>Points</CTableHeaderCell>
//                               <CTableHeaderCell>Date & Time</CTableHeaderCell>
//                               <CTableHeaderCell>Session</CTableHeaderCell>
//                               <CTableHeaderCell>Status</CTableHeaderCell>
//                               <CTableHeaderCell>Amount</CTableHeaderCell>
//                             </CTableRow>
//                           </CTableHead>
//                           <CTableBody>
//                             {currentBetTransactionRecords.map((bid, index) => (
//                               <CTableRow key={index}>
//                                 <CTableDataCell>{(betTransactionCurrentPage - 1) * recordsPerPage + index + 1}</CTableDataCell>
//                                 <CTableDataCell>{bid["Game Name"] || 'N/A'}</CTableDataCell>
//                                 <CTableDataCell>{bid["Game Type"] || 'N/A'}</CTableDataCell>
//                                 <CTableDataCell>{bid["Digits"] || 'N/A'}</CTableDataCell>
//                                 <CTableDataCell>{bid["Points"] || 0}</CTableDataCell>
//                                 <CTableDataCell>
//                                   {bid["Placed on"] ? formatDateTimeFromPlacedOn(bid["Placed on"]) : 'N/A'}
//                                 </CTableDataCell>
//                                 <CTableDataCell>{bid["Session"] || 'N/A'}</CTableDataCell>
//                                 <CTableDataCell>
//                                   <CBadge color={getBidStatusBadge(bid["Status"])}>
//                                     {bid["Status"] || 'N/A'}
//                                   </CBadge>
//                                 </CTableDataCell>
//                                 <CTableDataCell>
//                                   <span className={bid["Status"] === "Winner" || bid["Status"] === "Won" ? "text-success" : "text-danger"}>
//                                     {bid["Status"] === "Winner" || bid["Status"] === "Won" 
//                                       ? `₹${bid["Win Amount"] || 0}` 
//                                       : `-₹${bid["Points"] || 0}`}
//                                   </span>
//                                 </CTableDataCell>
//                               </CTableRow>
//                             ))}
//                           </CTableBody>
//                         </CTable>
//                         {renderPagination(betTransactionCurrentPage, filteredBetTransactions.length, setBetTransactionCurrentPage)}
//                       </>
//                     ) : (
//                       <p className="mt-3">
//                         {activeBetTab === 'all' && 'No bet transactions available.'}
//                         {activeBetTab === 'credit' && 'No credit (winning) bets available.'}
//                         {activeBetTab === 'debit' && 'No debit (losing) bets available.'}
//                       </p>
//                     )}
//                   </>
//                 ) : (
//                   <>
//                     {activeTab === 'all' && (
//                       <CNav variant="pills" className="mb-3">
//                         <CNavItem>
//                           <CNavLink 
//                             active={activeTransactionTab === 'all'} 
//                             onClick={() => setActiveTransactionTab('all')}
//                             style={{ cursor: 'pointer' }}
//                           >
//                             All Transactions
//                           </CNavLink>
//                         </CNavItem>
//                         <CNavItem>
//                           <CNavLink 
//                             active={activeTransactionTab === 'credit'} 
//                             onClick={() => setActiveTransactionTab('credit')}
//                             style={{ cursor: 'pointer' }}
//                           >
//                             Credit
//                           </CNavLink>
//                         </CNavItem>
//                         <CNavItem>
//                           <CNavLink 
//                             active={activeTransactionTab === 'debit'} 
//                             onClick={() => setActiveTransactionTab('debit')}
//                             style={{ cursor: 'pointer' }}
//                           >
//                             Debit
//                           </CNavLink>
//                         </CNavItem>
//                       </CNav>
//                     )}
                    
//                     {filteredTransactions.length > 0 ? (
//                       <>
//                         <CTable striped bordered hover responsive>
//                           <CTableHead>
//                             <CTableRow>
//                               <CTableHeaderCell>#</CTableHeaderCell>
//                               <CTableHeaderCell>Type</CTableHeaderCell>
//                               <CTableHeaderCell>Amount</CTableHeaderCell>
//                               <CTableHeaderCell>Balance After</CTableHeaderCell>
//                               <CTableHeaderCell>Mode</CTableHeaderCell>
//                               <CTableHeaderCell>Status</CTableHeaderCell>
//                               <CTableHeaderCell>Narration</CTableHeaderCell>
//                               <CTableHeaderCell>Rejection Note</CTableHeaderCell>
//                               <CTableHeaderCell>Date & Time</CTableHeaderCell>
//                             </CTableRow>
//                           </CTableHead>
//                           <CTableBody>
//                             {currentTransactionRecords.map((transaction, index) => (
//                               <CTableRow key={index}>
//                                 <CTableDataCell>{(transactionCurrentPage - 1) * recordsPerPage + index + 1}</CTableDataCell>
//                                 <CTableDataCell>
//                                   <CBadge color={getTransactionTypeBadge(transaction.type)}>
//                                     {transaction.type ? transaction.type.toUpperCase() : 'N/A'}
//                                   </CBadge>
//                                 </CTableDataCell>
//                                 <CTableDataCell>₹{transaction.amount || 0}</CTableDataCell>
//                                 <CTableDataCell>₹{transaction.balance_after || 0}</CTableDataCell>
//                                 <CTableDataCell>{transaction.mode || 'N/A'}</CTableDataCell>
//                                 <CTableDataCell>
//                                   <CBadge color={getTransactionStatusBadge(transaction.status)}>
//                                     {transaction.status || 'N/A'}
//                                   </CBadge>
//                                 </CTableDataCell>
//                                 <CTableDataCell>{transaction.narration || 'N/A'}</CTableDataCell>
//                                 <CTableDataCell>{transaction.rejectionNote || 'N/A'}</CTableDataCell>
//                                 <CTableDataCell>
//                                   {formatDateTime(transaction.date, transaction.time)}
//                                 </CTableDataCell>
//                               </CTableRow>
//                             ))}
//                           </CTableBody>
//                         </CTable>
//                         {renderPagination(transactionCurrentPage, filteredTransactions.length, setTransactionCurrentPage)}
//                       </>
//                     ) : (
//                       <p className="mt-3">
//                         {activeTab === 'all' && activeTransactionTab === 'all' && 'No transaction history available.'}
//                         {activeTab === 'all' && activeTransactionTab === 'credit' && 'No credit (deposit) transactions available.'}
//                         {activeTab === 'all' && activeTransactionTab === 'debit' && 'No debit (withdrawal) transactions available.'}
//                       </p>
//                     )}
//                   </>
//                 )}
//               </div>
//             </CCardBody>
//           </CCard>
//         </>
//       ) : (
//         <CAlert color="warning">
//           No user data found.
//         </CAlert>
//       )}

//       {/* Add Points Modal */}
//       {userData && (
//         <AddPointsModal 
//           user={userData} 
//           onClose={() => setAddPointsModal(false)} 
//           onPointsAdded={handlePointsAdded}
//           visible={addPointsModal}
//         />
//       )}

//       {/* Reduce Points Modal */}
//       {userData && (
//         <ReducePointsModal 
//           user={userData} 
//           onClose={() => setReducePointsModal(false)} 
//           onPointsReduced={handlePointsReduced}
//           visible={reducePointsModal}
//         />
//       )}
//     </div>
//   );
// };

// export default UserDetails;












import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  CCard,
  CCardBody,
  CCardHeader,
  CCol,
  CRow,
  CButton,
  CSpinner,
  CAlert,
  CBadge,
  CTable,
  CTableHead,
  CTableRow,
  CTableHeaderCell,
  CTableBody,
  CTableDataCell,
  CNav,
  CNavItem,
  CNavLink,
  CPagination,
  CPaginationItem,
  CModal,
  CModalHeader,
  CModalTitle,
  CModalBody,
  CModalFooter,
  CFormInput,
  CFormLabel
} from '@coreui/react';
import CIcon from '@coreui/icons-react';
import { cilArrowLeft, cilPlus, cilMinus } from '@coreui/icons';

// Add Points Modal Component
const AddPointsModal = ({ user, onClose, onPointsAdded, visible }) => {
  const [points, setPoints] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Reset state when modal visibility changes
  useEffect(() => {
    if (visible) {
      setPoints('');
      setLoading(false);
      setError('');
    }
  }, [visible]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!points || isNaN(points) || parseInt(points) <= 0) {
      setError('Please enter a valid points value!');
      return;
    }
    
    setLoading(true);
    setError('');
    
    try {
      const authToken = localStorage.getItem('authToken');
      if (!authToken) {
        setError('Authentication token not found. Please login again.');
        setLoading(false);
        return;
      }

      const response = await fetch(`https://api.dmbossbusiness.com/api/v1/admin/users/${user._id}/add-points`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify({
          points: parseInt(points)
        })
      });

      const data = await response.json();

      if (data.success) {
        onPointsAdded();
        onClose();
      } else {
        setError(data.message || 'Failed to add points');
      }
    } catch (err) {
      console.error('Error adding points:', err);
      setError(err.message || 'Failed to add points. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <CModal visible={visible} onClose={onClose}>
      <CModalHeader closeButton>
        <CModalTitle>Add Points to {user.name}</CModalTitle>
      </CModalHeader>
      <form onSubmit={handleSubmit}>
        <CModalBody>
          {error && (
            <CAlert color="danger" className="mb-3">
              {error}
            </CAlert>
          )}
          
          <div className="mb-3">
            <CFormLabel>Current Points: {user.wallet || 0}</CFormLabel>
            <CFormInput
              type="number"
              value={points}
              onChange={(e) => setPoints(e.target.value)}
              placeholder="Enter points to add"
              min="1"
              required
            />
          </div>
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={onClose}>
            Cancel
          </CButton>
          <CButton type="submit" color="primary" disabled={loading}>
            {loading ? <CSpinner size="sm" /> : 'Add Points'}
          </CButton>
        </CModalFooter>
      </form>
    </CModal>
  );
};

// Reduce Points Modal Component
const ReducePointsModal = ({ user, onClose, onPointsReduced, visible }) => {
  const [points, setPoints] = useState('');
  const [remark, setRemark] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Reset state when modal visibility changes
  useEffect(() => {
    if (visible) {
      setPoints('');
      setRemark('');
      setLoading(false);
      setError('');
    }
  }, [visible]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!points || isNaN(points) || parseInt(points) <= 0) {
      setError('Please enter a valid points value!');
      return;
    }
    
    if (parseInt(points) > user.wallet) {
      setError(`Cannot deduct more than current balance (${user.wallet} points)`);
      return;
    }
    
    setLoading(true);
    setError('');
    
    try {
      const authToken = localStorage.getItem('authToken');
      if (!authToken) {
        setError('Authentication token not found. Please login again.');
        setLoading(false);
        return;
      }

      const requestBody = {
        points: parseInt(points)
      };
      
      // Add remark if provided
      if (remark.trim()) {
        requestBody.remark = remark.trim();
      }

      const response = await fetch(`https://api.dmbossbusiness.com/api/v1/admin/users/${user._id}/minus-points`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify(requestBody)
      });

      const data = await response.json();

      if (data.success) {
        onPointsReduced();
        onClose();
      } else {
        setError(data.message || 'Failed to reduce points');
      }
    } catch (err) {
      console.error('Error reducing points:', err);
      setError(err.message || 'Failed to reduce points. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <CModal visible={visible} onClose={onClose}>
      <CModalHeader closeButton>
        <CModalTitle>Reduce Points from {user.name}</CModalTitle>
      </CModalHeader>
      <form onSubmit={handleSubmit}>
        <CModalBody>
          {error && (
            <CAlert color="danger" className="mb-3">
              {error}
            </CAlert>
          )}
          
          <div className="mb-3">
            <CFormLabel>Current Points: {user.wallet || 0}</CFormLabel>
            <CFormInput
              type="number"
              value={points}
              onChange={(e) => setPoints(e.target.value)}
              placeholder="Enter points to deduct"
              min="1"
              max={user.wallet}
              required
            />
          </div>
          <div className="mb-3">
            <CFormLabel>Remark (Optional)</CFormLabel>
            <CFormInput
              type="text"
              value={remark}
              onChange={(e) => setRemark(e.target.value)}
              placeholder="Enter reason for deduction"
            />
          </div>
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={onClose}>
            Cancel
          </CButton>
          <CButton type="submit" color="danger" disabled={loading}>
            {loading ? <CSpinner size="sm" /> : 'Reduce Points'}
          </CButton>
        </CModalFooter>
      </form>
    </CModal>
  );
};

const UserDetails = () => {
  const { userId } = useParams();
  const navigate = useNavigate();
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [activeBetTab, setActiveBetTab] = useState('all');
  const [activeTransactionTab, setActiveTransactionTab] = useState('all');
  
  // Pagination states
  const [bidCurrentPage, setBidCurrentPage] = useState(1);
  const [transactionCurrentPage, setTransactionCurrentPage] = useState(1);
  const [betTransactionCurrentPage, setBetTransactionCurrentPage] = useState(1);
  const recordsPerPage = 10;

  // Modal states
  const [addPointsModal, setAddPointsModal] = useState(false);
  const [reducePointsModal, setReducePointsModal] = useState(false);

  useEffect(() => {
    fetchUserDetails();
  }, [userId]);

  // Reset pagination when tabs change
  useEffect(() => {
    setBidCurrentPage(1);
    setTransactionCurrentPage(1);
    setBetTransactionCurrentPage(1);
  }, [activeTab, activeBetTab, activeTransactionTab]);

  const fetchUserDetails = async () => {
    try {
      setLoading(true);
      setError('');
      
      const authToken = localStorage.getItem('authToken');
      if (!authToken) {
        setError('Authentication token not found. Please login again.');
        setLoading(false);
        return;
      }

      const response = await fetch(`https://api.dmbossbusiness.com/api/v1/admin/users/${userId}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      
      if (result.success && result.data) {
        setUserData(result.data);
        console.log(result.data);
        
      } else {
        setError(result.message || 'Failed to fetch user details');
      }
    } catch (err) {
      console.error('Error fetching user details:', err);
      setError(err.message || 'Failed to fetch user details. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    switch(status) {
      case 'Active':
      case 1:
        return 'success';
      case 'Suspended':
        return 'danger';
      case 'Inactive':
      case 0:
        return 'warning';
      default:
        return 'secondary';
    }
  };

  const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  
  try {
    // Handle DD/MM/YYYY format
    if (dateString.includes('/')) {
      const [day, month, year] = dateString.split('/');
      return new Date(`${year}-${month}-${day}`).toLocaleString();
    }
    
    // Handle standard ISO format
    return new Date(dateString).toLocaleString();
  } catch (e) {
    console.error('Error formatting date:', e);
    return dateString;
  }
};

  const formatDateTime = (date, time) => {
  if (!date) return 'N/A';
  
  try {
    // Parse DD/MM/YYYY format
    const [day, month, year] = date.split('/');
    const dateObj = new Date(`${year}-${month}-${day}`);
    
    if (time) {
      // Parse time in "hh:mm am/pm" format
      const [hours, minutes, period] = time.match(/(\d+):(\d+) (\w+)/).slice(1);
      let hours24 = parseInt(hours);
      
      if (period.toLowerCase() === 'pm' && hours24 !== 12) {
        hours24 += 12;
      } else if (period.toLowerCase() === 'am' && hours24 === 12) {
        hours24 = 0;
      }
      
      dateObj.setHours(hours24, parseInt(minutes));
    }
    
    return dateObj.toLocaleString();
  } catch (e) {
    console.error('Error formatting date:', e);
    return `${date} ${time || ''}`;
  }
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

  const getBidStatusBadge = (status) => {
    switch(status) {
      case 'Won':
      case 'Winner':
        return 'success';
      case 'Lost':
        return 'danger';
      case 'Pending':
        return 'warning';
      default:
        return 'secondary';
    }
  };

  // Filter transactions based on active tab
  const getFilteredTransactions = () => {
    if (!userData || !userData.transactionHistory) return [];
    
    if (activeTab === 'all') {
      switch(activeTransactionTab) {
        case 'credit':
          return userData.transactionHistory.filter(t => t.type === 'deposit');
        case 'debit':
          return userData.transactionHistory.filter(t => t.type === 'withdraw');
        default:
          return userData.transactionHistory;
      }
    } else if (activeTab === 'bet') {
      return [];
    } else {
      return [];
    }
  };

  // Add this function with your other helper functions
const formatDateTimeFromPlacedOn = (placedOn) => {
  if (!placedOn) return 'N/A';
  
  try {
    // Parse "DD/MM/YYYY, hh:mm am/pm" format
    const [datePart, timePart] = placedOn.split(', ');
    const [day, month, year] = datePart.split('/');
    const [time, period] = timePart.split(' ');
    const [hours, minutes] = time.split(':');
    
    let hours24 = parseInt(hours);
    
    if (period.toLowerCase() === 'pm' && hours24 !== 12) {
      hours24 += 12;
    } else if (period.toLowerCase() === 'am' && hours24 === 12) {
      hours24 = 0;
    }
    
    const dateObj = new Date(`${year}-${month}-${day}`);
    dateObj.setHours(hours24, parseInt(minutes));
    
    return dateObj.toLocaleString();
  } catch (e) {
    console.error('Error formatting placed on date:', e);
    return placedOn;
  }
};

  // Filter bet transactions based on active bet tab
  const getFilteredBetTransactions = () => {
    if (!userData || !userData.bidHistory) return [];
    
    switch(activeBetTab) {
      case 'credit':
        return userData.bidHistory.filter(bid => 
          bid["Status"] === "Winner" || bid["Status"] === "Won"
        );
      case 'debit':
        return userData.bidHistory.filter(bid => 
          bid["Status"] === "Lost"
        );
      default:
        return userData.bidHistory;
    }
  };

  // Get current records for pagination
  const getCurrentBidRecords = () => {
    if (!userData || !userData.bidHistory) return [];
    
    const indexOfLastRecord = bidCurrentPage * recordsPerPage;
    const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
    return userData.bidHistory.slice(indexOfFirstRecord, indexOfLastRecord);
  };

  const getCurrentTransactionRecords = () => {
    const filteredTransactions = getFilteredTransactions();
    const indexOfLastRecord = transactionCurrentPage * recordsPerPage;
    const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
    return filteredTransactions.slice(indexOfFirstRecord, indexOfLastRecord);
  };

  const getCurrentBetTransactionRecords = () => {
    const filteredBetTransactions = getFilteredBetTransactions();
    const indexOfLastRecord = betTransactionCurrentPage * recordsPerPage;
    const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
    return filteredBetTransactions.slice(indexOfFirstRecord, indexOfLastRecord);
  };

  // Change page
  const paginate = (pageNumber, setPageFunction) => setPageFunction(pageNumber);

  // Generate pagination items
  const renderPagination = (currentPage, totalRecords, setPageFunction) => {
    const pageNumbers = [];
    const totalPages = Math.ceil(totalRecords / recordsPerPage);
    
    // Always show first page
    pageNumbers.push(1);
    
    // Show pages around current page
    const startPage = Math.max(2, currentPage - 1);
    const endPage = Math.min(totalPages - 1, currentPage + 1);
    
    if (startPage > 2) {
      pageNumbers.push('...');
    }
    
    for (let i = startPage; i <= endPage; i++) {
      if (i > 1 && i < totalPages) {
        pageNumbers.push(i);
      }
    }
    
    if (endPage < totalPages - 1) {
      pageNumbers.push('...');
    }
    
    // Always show last page if there is more than one page
    if (totalPages > 1) {
      pageNumbers.push(totalPages);
    }
    
    return (
      <CPagination className="mt-3">
        <CPaginationItem 
          disabled={currentPage === 1} 
          onClick={() => currentPage > 1 && paginate(currentPage - 1, setPageFunction)}
        >
          Previous
        </CPaginationItem>
        
        {pageNumbers.map((number, index) => (
          number === '...' ? (
            <CPaginationItem key={index} disabled>
              ...
            </CPaginationItem>
          ) : (
            <CPaginationItem
              key={index}
              active={number === currentPage}
              onClick={() => paginate(number, setPageFunction)}
            >
              {number}
            </CPaginationItem>
          )
        ))}
        
        <CPaginationItem 
          disabled={currentPage === totalPages} 
          onClick={() => currentPage < totalPages && paginate(currentPage + 1, setPageFunction)}
        >
          Next
        </CPaginationItem>
      </CPagination>
    );
  };

  // Handle points added
  const handlePointsAdded = () => {
    fetchUserDetails(); // Refresh the user details
  };

  // Handle points reduced
  const handlePointsReduced = () => {
    fetchUserDetails(); // Refresh the user details
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
        <CSpinner color="primary" />
      </div>
    );
  }

  const filteredTransactions = getFilteredTransactions();
  const filteredBetTransactions = getFilteredBetTransactions();
  
  const currentBidRecords = getCurrentBidRecords();
  const currentTransactionRecords = getCurrentTransactionRecords();
  const currentBetTransactionRecords = getCurrentBetTransactionRecords();

  return (
    <div>
      <CButton color="primary" className="mb-3" onClick={() => navigate(-1)}>
        <CIcon icon={cilArrowLeft} className="me-2" />
        Back to Users
      </CButton>

      {error && (
        <CAlert color="danger" className="mb-3">
          {error}
        </CAlert>     
      )}

      {userData ? (
        <>
          <CCard className="mb-4">
            <CCardHeader>
              <h5>User Information</h5>
              <div className="d-flex gap-2 mt-2">
                <CButton
                  size="sm"
                  color="success"
                  className="text-white"
                  onClick={() => setAddPointsModal(true)}
                  title="Add Points"
                >
                  <CIcon icon={cilPlus} className="me-1" />
                  Add Points
                </CButton>
                <CButton
                  size="sm"
                  color="danger"
                  className="text-white"
                  onClick={() => setReducePointsModal(true)}
                  title="Reduce Points"
                >
                  <CIcon icon={cilMinus} className="me-1" />
                  Reduce Points
                </CButton>
              </div>
            </CCardHeader>
            <CCardBody>
              <CRow>
                <CCol md={6}>
                  <p><strong>User ID:</strong> {userData._id || 'N/A'}</p>
                  <p><strong>Name:</strong> {userData.name || 'N/A'}</p>
                  <p><strong>Mobile:</strong> {userData.mobile || 'N/A'}</p>
                </CCol>
                <CCol md={6}>
                  <p><strong>Status:</strong>
                    <CBadge color={getStatusBadge(userData.active)} className="ms-2">
                      {userData.active === 1 ? 'Active' : 'Inactive'}
                    </CBadge>
                  </p>
                  <p><strong>Verification:</strong>
                    <CBadge color={userData.verify === "1" ? 'success' : 'warning'} className="ms-2">
                      {userData.verify === "1" ? 'Verified' : 'Not Verified'}
                    </CBadge>
                  </p>
                  <p><strong>Transfer Points:</strong>
                    <CBadge color={userData.transfer_points_status === "1" ? 'success' : 'warning'} className="ms-2">
                      {userData.transfer_points_status === "1" ? 'Enabled' : 'Disabled'}
                    </CBadge>
                  </p>
                  <p><strong>PayTM:</strong>
                    <CBadge color={userData.paytm === "1" ? 'success' : 'warning'} className="ms-2">
                      {userData.paytm === "1" ? 'Linked' : 'Not Linked'}
                    </CBadge>
                  </p>
                </CCol>
              </CRow>
              <CRow className="mt-3">
                <CCol md={6}>
                  <p><strong>Wallet Balance:</strong> ₹{userData.wallet || 0}</p>
                  <p><strong>Created At:</strong> {formatDate(userData.created_at)}</p>
                </CCol>
                <CCol md={6}>
                  <p><strong>Referral Code:</strong> {userData.refcode || 'N/A'}</p>
                  <p><strong>Updated At:</strong> {userData.updated_at ? formatDate(userData.updated_at) : 'N/A'}</p>
                </CCol>
              </CRow>
            </CCardBody>
          </CCard>

          {userData.bankDetails && (
            <CCard className="mb-4">
              <CCardHeader>
                <h5>Bank Details</h5>
              </CCardHeader>
              <CCardBody>
                <CRow>
                  <CCol md={6}>
                    <p><strong>Account Holder:</strong> {userData.bankDetails.account_holder_name || 'N/A'}</p>
                    <p><strong>Account Number:</strong> {userData.bankDetails.account_number ? `${userData.bankDetails.account_number}` : 'N/A'}</p>
                    <p><strong>IFSC Code:</strong> {userData.bankDetails.ifsc_code || 'N/A'}</p>
                  </CCol>
                  <CCol md={6}>
                    <p><strong>Bank Name:</strong> {userData.bankDetails.bank_name || 'N/A'}</p>
                    <p><strong>Bank ID:</strong> {userData.bankDetails.bank_id || 'N/A'}</p>
                    <p><strong>Added On:</strong> {formatDate(userData.bankDetails.createdAt)}</p>
                  </CCol>
                </CRow>
              </CCardBody>
            </CCard>
          )}

          <CCard className="mb-4">
            <CCardHeader>
              <h5>Transaction History</h5>
            </CCardHeader>
            <CCardBody>
              <CNav variant="tabs">
                <CNavItem>
                  <CNavLink 
                    active={activeTab === 'all'} 
                    onClick={() => {
                      setActiveTab('all');
                      setActiveTransactionTab('all');
                    }}
                    style={{ cursor: 'pointer' }}
                  >
                    All Transactions
                  </CNavLink>
                </CNavItem>
                <CNavItem>
                  <CNavLink 
                    active={activeTab === 'bet'} 
                    onClick={() => setActiveTab('bet')}
                    style={{ cursor: 'pointer' }}
                  >
                    Bet Transactions
                  </CNavLink>
                </CNavItem>
              </CNav>
              
              <div className="mt-3">
                {activeTab === 'bet' ? (
                  <>
                    <CNav variant="pills" className="mb-3">
                      <CNavItem>
                        <CNavLink 
                          active={activeBetTab === 'all'} 
                          onClick={() => setActiveBetTab('all')}
                          style={{ cursor: 'pointer' }}
                        >
                          All Bets
                        </CNavLink>
                      </CNavItem>
                      <CNavItem>
                        <CNavLink 
                          active={activeBetTab === 'credit'} 
                          onClick={() => setActiveBetTab('credit')}
                          style={{ cursor: 'pointer' }}
                        >
                          Credit
                        </CNavLink>
                      </CNavItem>
                      <CNavItem>
                        <CNavLink 
                          active={activeBetTab === 'debit'} 
                          onClick={() => setActiveBetTab('debit')}
                          style={{ cursor: 'pointer' }}
                        >
                          Debit
                        </CNavLink>
                      </CNavItem>
                    </CNav>
                    
                    {filteredBetTransactions.length > 0 ? (
                      <>
                        <CTable striped bordered hover responsive>
                          <CTableHead>
                            <CTableRow>
                              <CTableHeaderCell>Sr. No.</CTableHeaderCell>
                              <CTableHeaderCell>Game Name</CTableHeaderCell>
                              <CTableHeaderCell>Game Type</CTableHeaderCell>
                              <CTableHeaderCell>Digits</CTableHeaderCell>
                              <CTableHeaderCell>Points</CTableHeaderCell>
                              <CTableHeaderCell>Date & Time</CTableHeaderCell>
                              <CTableHeaderCell>Session</CTableHeaderCell>
                              <CTableHeaderCell>Status</CTableHeaderCell>
                              <CTableHeaderCell>Amount</CTableHeaderCell>
                              {/* NEW COLUMNS ADDED HERE */}
                              <CTableHeaderCell>Wallet After</CTableHeaderCell>
                              <CTableHeaderCell>Wallet After Win</CTableHeaderCell>
                            </CTableRow>
                          </CTableHead>
                          <CTableBody>
                            {currentBetTransactionRecords.map((bid, index) => (
                              <CTableRow key={index}>
                                <CTableDataCell>{(betTransactionCurrentPage - 1) * recordsPerPage + index + 1}</CTableDataCell>
                                <CTableDataCell>{bid["Game Name"] || 'N/A'}</CTableDataCell>
                                <CTableDataCell>{bid["Game Type"] || 'N/A'}</CTableDataCell>
                                <CTableDataCell>{bid["Digits"] || 'N/A'}</CTableDataCell>
                                <CTableDataCell>{bid["Points"] || 0}</CTableDataCell>
                                <CTableDataCell>
                                  {bid["Placed on"] ? formatDateTimeFromPlacedOn(bid["Placed on"]) : 'N/A'}
                                </CTableDataCell>
                                <CTableDataCell>{bid["Session"] || 'N/A'}</CTableDataCell>
                                <CTableDataCell>
                                  <CBadge color={getBidStatusBadge(bid["Status"])}>
                                    {bid["Status"] || 'N/A'}
                                  </CBadge>
                                </CTableDataCell>
                                <CTableDataCell>
                                  <span className={bid["Status"] === "Winner" || bid["Status"] === "Won" ? "text-success" : "text-danger"}>
                                    {bid["Status"] === "Winner" || bid["Status"] === "Won" 
                                      ? `₹${bid["Win Amount"] || 0}` 
                                      : `-₹${bid["Points"] || 0}`}
                                  </span>
                                </CTableDataCell>
                                {/* NEW DATA CELLS FOR WALLET BALANCES */}
                                <CTableDataCell>₹{bid["Wallet After"] || 0}</CTableDataCell>
                                <CTableDataCell>
                                  {bid["Wallet After Win"] ? `₹${bid["Wallet After Win"]}` : 'N/A'}
                                </CTableDataCell>
                              </CTableRow>
                            ))}
                          </CTableBody>
                        </CTable>
                        {renderPagination(betTransactionCurrentPage, filteredBetTransactions.length, setBetTransactionCurrentPage)}
                      </>
                    ) : (
                      <p className="mt-3">
                        {activeBetTab === 'all' && 'No bet transactions available.'}
                        {activeBetTab === 'credit' && 'No credit (winning) bets available.'}
                        {activeBetTab === 'debit' && 'No debit (losing) bets available.'}
                      </p>
                    )}
                  </>
                ) : (
                  <>
                    {activeTab === 'all' && (
                      <CNav variant="pills" className="mb-3">
                        <CNavItem>
                          <CNavLink 
                            active={activeTransactionTab === 'all'} 
                            onClick={() => setActiveTransactionTab('all')}
                            style={{ cursor: 'pointer' }}
                          >
                            All Transactions
                          </CNavLink>
                        </CNavItem>
                        <CNavItem>
                          <CNavLink 
                            active={activeTransactionTab === 'credit'} 
                            onClick={() => setActiveTransactionTab('credit')}
                            style={{ cursor: 'pointer' }}
                          >
                            Credit
                          </CNavLink>
                        </CNavItem>
                        <CNavItem>
                          <CNavLink 
                            active={activeTransactionTab === 'debit'} 
                            onClick={() => setActiveTransactionTab('debit')}
                            style={{ cursor: 'pointer' }}
                          >
                            Debit
                          </CNavLink>
                        </CNavItem>
                      </CNav>
                    )}
                    
                    {filteredTransactions.length > 0 ? (
                      <>
                        <CTable striped bordered hover responsive>
                          <CTableHead>
                            <CTableRow>
                              <CTableHeaderCell>#</CTableHeaderCell>
                              <CTableHeaderCell>Type</CTableHeaderCell>
                              <CTableHeaderCell>Amount</CTableHeaderCell>
                              <CTableHeaderCell>Balance After</CTableHeaderCell>
                              <CTableHeaderCell>Mode</CTableHeaderCell>
                              <CTableHeaderCell>Status</CTableHeaderCell>
                              <CTableHeaderCell>Narration</CTableHeaderCell>
                              <CTableHeaderCell>Rejection Note</CTableHeaderCell>
                              <CTableHeaderCell>Date & Time</CTableHeaderCell>
                            </CTableRow>
                          </CTableHead>
                          <CTableBody>
                            {currentTransactionRecords.map((transaction, index) => (
                              <CTableRow key={index}>
                                <CTableDataCell>{(transactionCurrentPage - 1) * recordsPerPage + index + 1}</CTableDataCell>
                                <CTableDataCell>
                                  <CBadge color={getTransactionTypeBadge(transaction.type)}>
                                    {transaction.type ? transaction.type.toUpperCase() : 'N/A'}
                                  </CBadge>
                                </CTableDataCell>
                                <CTableDataCell>₹{transaction.amount || 0}</CTableDataCell>
                                <CTableDataCell>₹{transaction.balance_after || 0}</CTableDataCell>
                                <CTableDataCell>{transaction.mode || 'N/A'}</CTableDataCell>
                                <CTableDataCell>
                                  <CBadge color={getTransactionStatusBadge(transaction.status)}>
                                    {transaction.status || 'N/A'}
                                  </CBadge>
                                </CTableDataCell>
                                <CTableDataCell>{transaction.narration || 'N/A'}</CTableDataCell>
                                <CTableDataCell>{transaction.rejectionNote || 'N/A'}</CTableDataCell>
                                <CTableDataCell>
                                  {formatDateTime(transaction.date, transaction.time)}
                                </CTableDataCell>
                              </CTableRow>
                            ))}
                          </CTableBody>
                        </CTable>
                        {renderPagination(transactionCurrentPage, filteredTransactions.length, setTransactionCurrentPage)}
                      </>
                    ) : (
                      <p className="mt-3">
                        {activeTab === 'all' && activeTransactionTab === 'all' && 'No transaction history available.'}
                        {activeTab === 'all' && activeTransactionTab === 'credit' && 'No credit (deposit) transactions available.'}
                        {activeTab === 'all' && activeTransactionTab === 'debit' && 'No debit (withdrawal) transactions available.'}
                      </p>
                    )}
                  </>
                )}
              </div>
            </CCardBody>
          </CCard>
        </>
      ) : (
        <CAlert color="warning">
          No user data found.
        </CAlert>
      )}

      {/* Add Points Modal */}
      {userData && (
        <AddPointsModal 
          user={userData} 
          onClose={() => setAddPointsModal(false)} 
          onPointsAdded={handlePointsAdded}
          visible={addPointsModal}
        />
      )}

      {/* Reduce Points Modal */}
      {userData && (
        <ReducePointsModal 
          user={userData} 
          onClose={() => setReducePointsModal(false)} 
          onPointsReduced={handlePointsReduced}
          visible={reducePointsModal}
        />
      )}
    </div>
  );
};

export default UserDetails;