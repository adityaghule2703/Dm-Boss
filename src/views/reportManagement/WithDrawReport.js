// import React from "react";
// function WithDrawReport()
// {
//   return(<>
//   <h3>report..</h3>
//   </>)
// }
// export default WithDrawReport;


// import '../../css/table.css';
// import React, { useState } from 'react';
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
//   CModalFooter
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
//   cilEye,
//   cilCheckCircle,
//   cilX
// } from '@coreui/icons';

// const WithdrawReport = () => {
//   const [withdrawals, setWithdrawals] = useState([
//     { 
//       id: 1, 
//       username: 'john_doe', 
//       mobileNo: '9876543210', 
//       points: 5000, 
//       date: '2023-06-15', 
//       screenshot: 'screenshot1.jpg', 
//       status: 'Pending' 
//     },
//     { 
//       id: 2, 
//       username: 'jane_smith', 
//       mobileNo: '8765432109', 
//       points: 7500, 
//       date: '2023-06-14', 
//       screenshot: 'screenshot2.jpg', 
//       status: 'Approved' 
//     },
//     { 
//       id: 3, 
//       username: 'mike_jones', 
//       mobileNo: '7654321098', 
//       points: 3000, 
//       date: '2023-06-16', 
//       screenshot: 'screenshot3.jpg', 
//       status: 'Rejected' 
//     },
//     { 
//       id: 4, 
//       username: 'sara_williams', 
//       mobileNo: '6543210987', 
//       points: 10000, 
//       date: '2023-06-17', 
//       screenshot: 'screenshot4.jpg', 
//       status: 'Pending' 
//     },
//   ]);

//   const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' });
//   const [searchTerm, setSearchTerm] = useState('');
//   const [selectedImage, setSelectedImage] = useState('');
//   const [imageModalVisible, setImageModalVisible] = useState(false);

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

//   // Filter withdrawals based on search term
//   const filteredWithdrawals = withdrawals.filter(withdrawal =>
//     Object.values(withdrawal).some(value =>
//       value.toString().toLowerCase().includes(searchTerm.toLowerCase())
//     )
//   );

//   // Handle view screenshot
//   const handleViewScreenshot = (screenshot) => {
//     setSelectedImage(screenshot);
//     setImageModalVisible(true);
//   };

//   // Handle status change
//   const handleStatusChange = (withdrawalId, newStatus) => {
//     const updatedWithdrawals = withdrawals.map(withdrawal => 
//       withdrawal.id === withdrawalId 
//         ? { ...withdrawal, status: newStatus } 
//         : withdrawal
//     );
//     setWithdrawals(updatedWithdrawals);
//   };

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

//   return (
//     <div>
//       <CCard className='table-container mt-4'>
//         <CCardHeader className='card-header'>
//           <CRow className="align-items-center">
//             <CCol md={2} className="d-flex align-items-center">
//               <CFormInput type='date' />
//             </CCol>
//           </CRow>
//         </CCardHeader>
        
//         <CCardBody>
//           <div className="d-flex justify-content-between mb-3">
//             <div>
//               <CButton color="secondary" size="sm" className="me-1">
//                 <CIcon icon={cilCopy} /> Copy
//               </CButton>
//               <CButton color="secondary" size="sm" className="me-1">
//                 <CIcon icon={cilSpreadsheet}/> CSV
//               </CButton>
//               <CButton color="secondary" size="sm" className="me-1">
//                 <CIcon icon={cilSpreadsheet}/> Excel
//               </CButton>
//               <CButton color="secondary" size="sm" className="me-1">
//                 <CIcon icon={cilDescription}/> PDF
//               </CButton>
//               <CButton color="secondary" size="sm" className="me-1">
//                 <CIcon icon={cilPrint} /> Print
//               </CButton>
//               <CDropdown variant="btn-group">
//                 <CDropdownToggle color="secondary" size="sm">
//                   <CIcon icon={cilListFilter} /> Column Visibility
//                 </CDropdownToggle>
//                 <CDropdownMenu>
//                   <CDropdownItem>#</CDropdownItem>
//                   <CDropdownItem>Username</CDropdownItem>
//                   <CDropdownItem>Mobile No</CDropdownItem>
//                   <CDropdownItem>Points</CDropdownItem>
//                   <CDropdownItem>Date</CDropdownItem>
//                   <CDropdownItem>Screenshot</CDropdownItem>
//                   <CDropdownItem>Status</CDropdownItem>
//                   <CDropdownItem>View</CDropdownItem>
//                 </CDropdownMenu>
//               </CDropdown>
//             </div>
//             <div>
//               <CFormInput
//                 type="text"
//                 placeholder="Search..."
//                 style={{maxWidth: '350px'}}
//                 className="d-inline-block"
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//               />
//             </div>
//           </div>
          
//           <CTable striped bordered hover responsive className='responsive-table'>
//             <CTableHead>
//               <CTableRow>
//                 <CTableHeaderCell scope="col" onClick={() => handleSort('id')} className="sortable-header">
//                   # {getSortIcon('id')}
//                 </CTableHeaderCell>
//                 <CTableHeaderCell scope="col" onClick={() => handleSort('username')} className="sortable-header">
//                   Username {getSortIcon('username')}
//                 </CTableHeaderCell>
//                 <CTableHeaderCell scope="col" onClick={() => handleSort('mobileNo')} className="sortable-header">
//                   Mobile No {getSortIcon('mobileNo')}
//                 </CTableHeaderCell>
//                 <CTableHeaderCell scope="col" onClick={() => handleSort('points')} className="sortable-header">
//                   Points {getSortIcon('points')}
//                 </CTableHeaderCell>
//                 <CTableHeaderCell scope="col" onClick={() => handleSort('date')} className="sortable-header">
//                   Date {getSortIcon('date')}
//                 </CTableHeaderCell>
//                 <CTableHeaderCell scope="col">
//                   Screenshot
//                 </CTableHeaderCell>
//                 <CTableHeaderCell scope="col">
//                   Status
//                 </CTableHeaderCell>
//                 <CTableHeaderCell scope="col">
//                   View
//                 </CTableHeaderCell>
//               </CTableRow>
//             </CTableHead>
//             <CTableBody>
//               {filteredWithdrawals.map((withdrawal) => (
//                 <CTableRow key={withdrawal.id}>
//                   <CTableHeaderCell scope="row">{withdrawal.id}</CTableHeaderCell>
//                   <CTableDataCell>{withdrawal.username}</CTableDataCell>
//                   <CTableDataCell>{withdrawal.mobileNo}</CTableDataCell>
//                   <CTableDataCell>{withdrawal.points}</CTableDataCell>
//                   <CTableDataCell>{withdrawal.date}</CTableDataCell>
//                   <CTableDataCell>
//                     <CButton 
//                       color="info" 
//                       size="sm"
//                       className='text-white'
//                       onClick={() => handleViewScreenshot(withdrawal.screenshot)}
//                     >
//                       View Screenshot
//                     </CButton>
//                   </CTableDataCell>
//                   <CTableDataCell>
//                     <span className={`badge bg-${getStatusBadge(withdrawal.status)}`}>
//                       {withdrawal.status}
//                     </span>
//                   </CTableDataCell>
//                   <CTableDataCell>
//                     <CDropdown>
//                       <CDropdownToggle color="primary" size="sm">
//                         Actions
//                       </CDropdownToggle>
//                       <CDropdownMenu>
//                         <CDropdownItem onClick={() => handleStatusChange(withdrawal.id, 'Approved')}>
//                           <CIcon icon={cilCheckCircle} className="me-2" /> Approve
//                         </CDropdownItem>
//                         <CDropdownItem onClick={() => handleStatusChange(withdrawal.id, 'Rejected')}>
//                           <CIcon icon={cilX} className="me-2" /> Reject
//                         </CDropdownItem>
//                         <CDropdownItem onClick={() => handleStatusChange(withdrawal.id, 'Pending')}>
//                           <CIcon icon={cilListFilter} className="me-2" /> Mark as Pending
//                         </CDropdownItem>
//                       </CDropdownMenu>
//                     </CDropdown>
//                   </CTableDataCell>
//                 </CTableRow>
//               ))}
//             </CTableBody>
//           </CTable>
//           <CPagination align="end" className="mt-2">
//             <CPaginationItem>Previous</CPaginationItem>
//             <CPaginationItem>1</CPaginationItem>
//             <CPaginationItem>Next</CPaginationItem>
//           </CPagination>
//         </CCardBody>
//       </CCard>

//       {/* Screenshot Modal */}
//       <CModal visible={imageModalVisible} onClose={() => setImageModalVisible(false)}>
//         <CModalHeader>
//           <CModalTitle>Screenshot</CModalTitle>
//         </CModalHeader>
//         <CModalBody className="text-center">
//           <img 
//             src={selectedImage} 
//             alt="Withdrawal Screenshot" 
//             style={{ maxWidth: '100%', maxHeight: '400px' }}
//           />
//         </CModalBody>
//         <CModalFooter>
//           <CButton color="secondary" onClick={() => setImageModalVisible(false)}>
//             Close
//           </CButton>
//         </CModalFooter>
//       </CModal>
//     </div>
//   );
// };

// export default WithdrawReport;


import '../../css/table.css';
import React, { useState } from 'react';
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
  CPaginationItem
} from '@coreui/react';
import CIcon from '@coreui/icons-react';
import { cilCopy, cilPrint, cilDescription, cilSpreadsheet, cilListFilter, cilArrowTop, cilArrowBottom } from '@coreui/icons';
 
const WithDrawReport = () => {
  const [users, setUsers] = useState([
    { id: 1, name: 'John Doe', email: '555-1234', bidPoints: 100, winningPoints: 500, marketName: 'Market A', gameName: 'Game X', bidNumber: '1234', date: '2023-06-15' },
    { id: 2, name: 'Jane Smith', email: '555-5678', bidPoints: 200, winningPoints: 1000, marketName: 'Market B', gameName: 'Game Y', bidNumber: '5678', date: '2023-06-14' },
    { id: 3, name: 'Bob Johnson', email: '555-9012', bidPoints: 150, winningPoints: 750, marketName: 'Market C', gameName: 'Game Z', bidNumber: '9012', date: '2023-06-16' },
    { id: 4, name: 'Alice Brown', email: '555-3456', bidPoints: 300, winningPoints: 1500, marketName: 'Market A', gameName: 'Game X', bidNumber: '3456', date: '2023-06-13' },
  ]);
 
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' });
  const [searchTerm, setSearchTerm] = useState('');
 
  // Handle sorting
  const handleSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
 
    const sortedUsers = [...users].sort((a, b) => {
      if (a[key] < b[key]) {
        return direction === 'ascending' ? -1 : 1;
      }
      if (a[key] > b[key]) {
        return direction === 'ascending' ? 1 : -1;
      }
      return 0;
    });
 
    setUsers(sortedUsers);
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
 
  // Filter users based on search term
  const filteredUsers = users.filter(user =>
    Object.values(user).some(value =>
      value.toString().toLowerCase().includes(searchTerm.toLowerCase())
    )
  );
 
  return (
    <div>
      <h4>WithDraw Report</h4>
      <CCard className='table-container'>
        <CCardHeader className='card-header'>
          <CRow className="align-items-center">
            <CCol md={6} className="d-flex align-items-center">
<CButton color="success" className="text-white">
    Withdraw Report
  </CButton>
            </CCol>
          </CRow>
        </CCardHeader>
        
        <CCardBody>
          <div className="d-flex justify-content-between mb-3">
            <div>
              <CButton color="secondary" size="sm" className="me-1">
                <CIcon icon={cilCopy} /> Copy
              </CButton>
              <CButton color="secondary" size="sm" className="me-1">
                <CIcon icon={cilPrint} /> Print
              </CButton>
              <CButton color="secondary" size="sm" className="me-1">
                <CIcon icon={cilDescription}/> PDF
              </CButton>
              <CButton color="secondary" size="sm" className="me-1">
                <CIcon icon={cilSpreadsheet}/> CSV
              </CButton>
              <CButton color="secondary" size="sm" className="me-1">
                <CIcon icon={cilSpreadsheet}/> Excel
              </CButton>
              {/* <CDropdown variant="btn-group">
                <CDropdownToggle color="secondary" size="sm">
                  <CIcon icon={cilListFilter} /> Column Visibility
                </CDropdownToggle>
                <CDropdownMenu>
                  <CDropdownItem>User Name</CDropdownItem>
                  <CDropdownItem>Mobile No</CDropdownItem>
                  <CDropdownItem>Bid Points</CDropdownItem>
                  <CDropdownItem>Winning Points</CDropdownItem>
                  <CDropdownItem>Market Name</CDropdownItem>
                  <CDropdownItem>Game Name</CDropdownItem>
                  <CDropdownItem>Bid Number</CDropdownItem>
                  <CDropdownItem>Date</CDropdownItem>
                </CDropdownMenu>
              </CDropdown> */}
            </div>
            <div>
              <CFormInput
                type="text"
                placeholder="Search..."
                style={{maxWidth: '350px'}}
                className="d-inline-block"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          
          <CTable striped bordered hover responsive className='responsive-table'>
            <CTableHead>
              <CTableRow>
                <CTableHeaderCell scope="col" onClick={() => handleSort('id')} className="sortable-header">
                  # {getSortIcon('id')}
                </CTableHeaderCell>
                <CTableHeaderCell scope="col" onClick={() => handleSort('name')} className="sortable-header">
                  User Name {getSortIcon('name')}
                </CTableHeaderCell>
                <CTableHeaderCell scope="col" onClick={() => handleSort('email')} className="sortable-header">
                  Mobile No {getSortIcon('email')}
                </CTableHeaderCell>
                <CTableHeaderCell scope="col" onClick={() => handleSort('bidPoints')} className="sortable-header">
                  Bid Points {getSortIcon('bidPoints')}
                </CTableHeaderCell>
                <CTableHeaderCell scope="col" onClick={() => handleSort('winningPoints')} className="sortable-header">
                  Winning Points {getSortIcon('winningPoints')}
                </CTableHeaderCell>
                <CTableHeaderCell scope="col"
                onClick={() => handleSort('marketName')} className="sortable-header">
                  Market Name {getSortIcon('marketName')}
                </CTableHeaderCell>
                <CTableHeaderCell scope="col" onClick={() => handleSort('gameName')} className="sortable-header">
                  Game Name {getSortIcon('gameName')}
                </CTableHeaderCell>
                <CTableHeaderCell scope="col" onClick={() => handleSort('bidNumber')} className="sortable-header">
                  Bid Number {getSortIcon('bidNumber')}
                </CTableHeaderCell>
                <CTableHeaderCell scope="col" onClick={() => handleSort('date')} className="sortable-header">
                  Date {getSortIcon('date')}
                </CTableHeaderCell>
              </CTableRow>
            </CTableHead>
            <CTableBody>
              {filteredUsers.map((user) => (
                <CTableRow key={user.id}>
                  <CTableHeaderCell scope="row">{user.id}</CTableHeaderCell>
                  <CTableDataCell>{user.name}</CTableDataCell>
                  <CTableDataCell>{user.email}</CTableDataCell>
                  <CTableDataCell>{user.bidPoints}</CTableDataCell>
                  <CTableDataCell>{user.winningPoints}</CTableDataCell>
                  <CTableDataCell>{user.marketName}</CTableDataCell>
                  <CTableDataCell>{user.gameName}</CTableDataCell>
                  <CTableDataCell>{user.bidNumber}</CTableDataCell>
                  <CTableDataCell>{user.date}</CTableDataCell>
                </CTableRow>
              ))}
            </CTableBody>
          </CTable>
          <CPagination align="end" className="mt-2">
            <CPaginationItem>Previous</CPaginationItem>
            <CPaginationItem>1</CPaginationItem>
            <CPaginationItem>Next</CPaginationItem>
          </CPagination>
        </CCardBody>
      </CCard>
    </div>
  );
};
 
export default WithDrawReport;
 