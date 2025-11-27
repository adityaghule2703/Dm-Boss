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
//   CSpinner,
//   CAlert
// } from '@coreui/react';
// import CIcon from '@coreui/icons-react';
// import { cilCopy, cilPrint, cilDescription, cilSpreadsheet, cilListFilter, cilArrowTop, cilArrowBottom } from '@coreui/icons';
// import { exportToExcel, winningHeaders } from '../excel/excelExport'; // Adjust the path as needed
// import { exportToPDF, winningHeaders as pdfHeaders } from '../pdf/winningPdf';

// const Winning = () => {
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' });
//   const [searchTerm, setSearchTerm] = useState('');
//   const [currentPage, setCurrentPage] = useState(1);
//   const itemsPerPage = 10;
//   const tableRef = useRef(null);

//   // Fetch data from API
//   useEffect(() => {
//     const fetchWinners = async () => {
//       try {
//         setLoading(true);
//         const token = localStorage.getItem('authToken');
//         if (!token) {
//           throw new Error('Authentication token not found');
//         }

//         const response = await fetch('https://api.dmbossbusiness.com/api/v1/admin/results/winners', {
//           method: 'GET',
//           headers: {
//             'Authorization': `Bearer ${token}`,
//             'Content-Type': 'application/json',
//           },
//         });

//         if (!response.ok) {
//           throw new Error(`HTTP error! status: ${response.status}`);
//         }

//         const data = await response.json();
        
//         if (data.success === 1) {
//           const usersWithId = data.data.map((item, index) => ({
//             ...item,
//             id: index + 1
//           }));
//           setUsers(usersWithId);
//           console.log(data);
          
//         } else {
//           throw new Error('API returned unsuccessful response');
//         }
//       } catch (err) {
//         setError(err.message);
//         console.error('Error fetching winners:', err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchWinners();
//   }, []);


//   // Handle PDF export
// const handlePDFExport = () => {
//   exportToPDF(
//     filteredUsers, 
//     pdfHeaders, 
//     'winning-history', 
//     'Winning History Report'
//   );
// };

//   // Handle Excel export
//   const handleExcelExport = () => {
//     exportToExcel(
//       filteredUsers, 
//       winningHeaders, 
//       'winning-history', 
//       'Winning History'
//     );
//   };

//   // Handle sorting
//   const handleSort = (key) => {
//     let direction = 'ascending';
//     if (sortConfig.key === key && sortConfig.direction === 'ascending') {
//       direction = 'descending';
//     }
//     setSortConfig({ key, direction });

//     const sortedUsers = [...users].sort((a, b) => {
//       if (key === 'bidPoints' || key === 'winningPoints') {
//         return direction === 'ascending' 
//           ? a[key] - b[key] 
//           : b[key] - a[key];
//       }
      
//       if (a[key] < b[key]) {
//         return direction === 'ascending' ? -1 : 1;
//       }
//       if (a[key] > b[key]) {
//         return direction === 'ascending' ? 1 : -1;
//       }
//       return 0;
//     });

//     setUsers(sortedUsers);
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

//   // Filter users based on search term
//   const filteredUsers = users.filter(user =>
//     Object.values(user).some(value =>
//       value && value.toString().toLowerCase().includes(searchTerm.toLowerCase())
//     )
//   );

//   // Pagination logic
//   const indexOfLastItem = currentPage * itemsPerPage;
//   const indexOfFirstItem = indexOfLastItem - itemsPerPage;
//   const currentItems = filteredUsers.slice(indexOfFirstItem, indexOfLastItem);
//   const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);

//   const paginate = (pageNumber) => setCurrentPage(pageNumber);

//   // Handle copy to clipboard
//   const handleCopyToClipboard = () => {
//     try {
//       // Get all table headers
//       const headers = Array.from(tableRef.current.querySelectorAll('thead th'))
//         .map(header => header.textContent.trim().replace(/\s+/g, ' '))
//         .filter(text => text !== '#') // Remove the # column
//         .join('\t');

//       // Get all table rows data
//       const rows = Array.from(tableRef.current.querySelectorAll('tbody tr'))
//         .map(row => {
//           const cells = Array.from(row.querySelectorAll('td'));
//           // Skip the first cell (the # column)
//           return cells.slice(1).map(cell => cell.textContent.trim()).join('\t');
//         })
//         .join('\n');

//       // Combine headers and rows
//       const tableData = `${headers}\n${rows}`;
      
//       // Copy to clipboard
//       navigator.clipboard.writeText(tableData).then(() => {
//         alert('Table data copied to clipboard!');
//       }).catch(err => {
//         console.error('Failed to copy: ', err);
//         alert('Failed to copy table data.');
//       });
//     } catch (err) {
//       console.error('Error copying table data: ', err);
//       alert('Error copying table data.');
//     }
//   };

//   if (loading) {
//     return (
//       <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
//         <CSpinner color="primary" />
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <CAlert color="danger">
//         Error loading winning history: {error}
//       </CAlert>
//     );
//   }

//   return (
//     <div>
//       <h4>Winning History</h4>
      
//       <CCard className='table-container'>
//         <CCardHeader className='card-header'>
//           <CRow className="align-items-center">
//             <CCol md={6} className="d-flex align-items-center">
//               <h6 className="mb-0">Details</h6>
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
//                 onClick={handleCopyToClipboard}
//               >
//                 <CIcon icon={cilCopy} /> Copy
//               </CButton>
              
//               <CButton 
//   color="secondary" 
//   size="sm" 
//   className="me-1"
//   onClick={handlePDFExport}
// >
//   <CIcon icon={cilDescription}/> PDF
// </CButton>
              
//               <CButton 
//                 color="secondary" 
//                 size="sm" 
//                 className="me-1"
//                 onClick={handleExcelExport}
//               >
//                 <CIcon icon={cilSpreadsheet}/> Excel
//               </CButton>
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
//                 <CTableHeaderCell scope="col" onClick={() => handleSort('id')} className="sortable-header">
//                   # {getSortIcon('id')}
//                 </CTableHeaderCell>
//                 <CTableHeaderCell scope="col" onClick={() => handleSort('userName')} className="sortable-header">
//                   User Name {getSortIcon('userName')}
//                 </CTableHeaderCell>
//                 <CTableHeaderCell scope="col" onClick={() => handleSort('mobile')} className="sortable-header">
//                   Mobile No {getSortIcon('mobile')}
//                 </CTableHeaderCell>
//                 <CTableHeaderCell scope="col" onClick={() => handleSort('bidPoints')} className="sortable-header">
//                   Bid Points {getSortIcon('bidPoints')}
//                 </CTableHeaderCell>
//                 <CTableHeaderCell scope="col" onClick={() => handleSort('winningPoints')} className="sortable-header">
//                   Winning Points {getSortIcon('winningPoints')}
//                 </CTableHeaderCell>
//                 <CTableHeaderCell scope="col" onClick={() => handleSort('marketName')} className="sortable-header">
//                   Market Name {getSortIcon('marketName')}
//                 </CTableHeaderCell>
//                 <CTableHeaderCell scope="col" onClick={() => handleSort('GameType')} className="sortable-header">
//                   Game Type {getSortIcon('GameType')}
//                 </CTableHeaderCell>
//                 <CTableHeaderCell scope="col" onClick={() => handleSort('session')} className="sortable-header">
//                   Session {getSortIcon('session')}
//                 </CTableHeaderCell>
//                 <CTableHeaderCell scope="col" onClick={() => handleSort('bidNumber')} className="sortable-header">
//                   Bid Number {getSortIcon('bidNumber')}
//                 </CTableHeaderCell>
//                 <CTableHeaderCell scope="col" onClick={() => handleSort('date')} className="sortable-header">
//                   Date {getSortIcon('date')}
//                 </CTableHeaderCell>
//               </CTableRow>
//             </CTableHead>
//             <CTableBody>
//               {currentItems.length > 0 ? (
//                 currentItems.map((user) => (
//                   <CTableRow key={user.id}>
//                     <CTableHeaderCell scope="row">{user.id}</CTableHeaderCell>
//                     <CTableDataCell>{user.userName}</CTableDataCell>
//                     <CTableDataCell>{user.mobile}</CTableDataCell>
//                     <CTableDataCell>{user.bidPoints}</CTableDataCell>
//                     <CTableDataCell>{user.winningPoints}</CTableDataCell>
//                     <CTableDataCell>{user.marketName}</CTableDataCell>
//                     <CTableDataCell>{user.gameName}</CTableDataCell>
//                     <CTableDataCell>{user.session}</CTableDataCell>
//                     <CTableDataCell>{user.bidNumber}</CTableDataCell>
//                     <CTableDataCell>{user.date}</CTableDataCell>
//                   </CTableRow>
//                 ))
//               ) : (
//                 <CTableRow>
//                   <CTableDataCell colSpan="10" className="text-center">
//                     No winning records found
//                   </CTableDataCell>
//                 </CTableRow>
//               )}
//             </CTableBody>
//           </CTable>
          
//           {filteredUsers.length > itemsPerPage && (
//             <CPagination align="end" className="mt-2 justify-content-end">
//               <CPaginationItem 
//                 disabled={currentPage === 1} 
//                 onClick={() => paginate(currentPage - 1)}
//               >
//                 Previous
//               </CPaginationItem>
              
//               {/* Show first page */}
//               <CPaginationItem
//                 active={1 === currentPage}
//                 onClick={() => paginate(1)}
//               >
//                 1
//               </CPaginationItem>
              
//               {/* Show ellipsis if needed */}
//               {currentPage > 3 && (
//                 <CPaginationItem disabled>...</CPaginationItem>
//               )}
              
//               {/* Show current page and adjacent pages */}
//               {[...Array(totalPages)].map((_, index) => {
//                 const pageNumber = index + 1;
//                 if (
//                   pageNumber !== 1 && 
//                   pageNumber !== totalPages &&
//                   Math.abs(pageNumber - currentPage) <= 1
//                 ) {
//                   return (
//                     <CPaginationItem
//                       key={pageNumber}
//                       active={pageNumber === currentPage}
//                       onClick={() => paginate(pageNumber)}
//                     >
//                       {pageNumber}
//                     </CPaginationItem>
//                   );
//                 }
//                 return null;
//               })}
              
//               {/* Show ellipsis if needed */}
//               {currentPage < totalPages - 2 && (
//                 <CPaginationItem disabled>...</CPaginationItem>
//               )}
              
//               {/* Show last page if there's more than 1 page */}
//               {totalPages > 1 && (
//                 <CPaginationItem
//                   active={totalPages === currentPage}
//                   onClick={() => paginate(totalPages)}
//                 >
//                   {totalPages}
//                 </CPaginationItem>
//               )}
              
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
//     </div>
//   );
// };

// export default Winning;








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
  CSpinner,
  CAlert
} from '@coreui/react';
import CIcon from '@coreui/icons-react';
import { cilCopy, cilPrint, cilDescription, cilSpreadsheet, cilListFilter, cilArrowTop, cilArrowBottom } from '@coreui/icons';
import { exportToExcel, winningHeaders } from '../excel/excelExport'; // Adjust the path as needed
import { exportToPDF, winningHeaders as pdfHeaders } from '../pdf/winningPdf';

const Winning = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' });
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const tableRef = useRef(null);

  // Fetch data from API
  useEffect(() => {
    const fetchWinners = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem('authToken');
        if (!token) {
          throw new Error('Authentication token not found');
        }

        const response = await fetch('https://api.dmbossbusiness.com/api/v1/admin/results/winners', {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        
        if (data.success === 1) {
          const usersWithId = data.data.map((item, index) => ({
            ...item,
            id: index + 1
          }));
          setUsers(usersWithId);
          console.log(data);
          
        } else {
          throw new Error('API returned unsuccessful response');
        }
      } catch (err) {
        setError(err.message);
        console.error('Error fetching winners:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchWinners();
  }, []);


  // Handle PDF export
const handlePDFExport = () => {
  exportToPDF(
    filteredUsers, 
    pdfHeaders, 
    'winning-history', 
    'Winning History Report'
  );
};

  // Handle Excel export
  const handleExcelExport = () => {
    exportToExcel(
      filteredUsers, 
      winningHeaders, 
      'winning-history', 
      'Winning History'
    );
  };

  // Handle sorting
  const handleSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });

    const sortedUsers = [...users].sort((a, b) => {
      if (key === 'bidPoints' || key === 'winningPoints' || key === 'walletAfterWin') {
        return direction === 'ascending' 
          ? a[key] - b[key] 
          : b[key] - a[key];
      }
      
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
      value && value.toString().toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  // Pagination logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredUsers.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  // Handle copy to clipboard
  const handleCopyToClipboard = () => {
    try {
      // Get all table headers
      const headers = Array.from(tableRef.current.querySelectorAll('thead th'))
        .map(header => header.textContent.trim().replace(/\s+/g, ' '))
        .filter(text => text !== '#') // Remove the # column
        .join('\t');

      // Get all table rows data
      const rows = Array.from(tableRef.current.querySelectorAll('tbody tr'))
        .map(row => {
          const cells = Array.from(row.querySelectorAll('td'));
          // Skip the first cell (the # column)
          return cells.slice(1).map(cell => cell.textContent.trim()).join('\t');
        })
        .join('\n');

      // Combine headers and rows
      const tableData = `${headers}\n${rows}`;
      
      // Copy to clipboard
      navigator.clipboard.writeText(tableData).then(() => {
        alert('Table data copied to clipboard!');
      }).catch(err => {
        console.error('Failed to copy: ', err);
        alert('Failed to copy table data.');
      });
    } catch (err) {
      console.error('Error copying table data: ', err);
      alert('Error copying table data.');
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
        <CSpinner color="primary" />
      </div>
    );
  }

  if (error) {
    return (
      <CAlert color="danger">
        Error loading winning history: {error}
      </CAlert>
    );
  }

  return (
    <div>
      <h4>Winning History</h4>
      
      <CCard className='table-container'>
        <CCardHeader className='card-header'>
          <CRow className="align-items-center">
            <CCol md={6} className="d-flex align-items-center">
              <h6 className="mb-0">Details</h6>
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
                onClick={handleCopyToClipboard}
              >
                <CIcon icon={cilCopy} /> Copy
              </CButton>
              
              <CButton 
                color="secondary" 
                size="sm" 
                className="me-1"
                onClick={handlePDFExport}
              >
                <CIcon icon={cilDescription}/> PDF
              </CButton>
              
              <CButton 
                color="secondary" 
                size="sm" 
                className="me-1"
                onClick={handleExcelExport}
              >
                <CIcon icon={cilSpreadsheet}/> Excel
              </CButton>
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
                <CTableHeaderCell scope="col" onClick={() => handleSort('userName')} className="sortable-header">
                  User Name {getSortIcon('userName')}
                </CTableHeaderCell>
                <CTableHeaderCell scope="col" onClick={() => handleSort('mobile')} className="sortable-header">
                  Mobile No {getSortIcon('mobile')}
                </CTableHeaderCell>
                <CTableHeaderCell scope="col" onClick={() => handleSort('bidPoints')} className="sortable-header">
                  Bid Points {getSortIcon('bidPoints')}
                </CTableHeaderCell>
                <CTableHeaderCell scope="col" onClick={() => handleSort('winningPoints')} className="sortable-header">
                  Winning Points {getSortIcon('winningPoints')}
                </CTableHeaderCell>
                <CTableHeaderCell scope="col" onClick={() => handleSort('walletAfterWin')} className="sortable-header">
                  Wallet After Win {getSortIcon('walletAfterWin')}
                </CTableHeaderCell>
                <CTableHeaderCell scope="col" onClick={() => handleSort('marketName')} className="sortable-header">
                  Market Name {getSortIcon('marketName')}
                </CTableHeaderCell>
                <CTableHeaderCell scope="col" onClick={() => handleSort('GameType')} className="sortable-header">
                  Game Type {getSortIcon('GameType')}
                </CTableHeaderCell>
                <CTableHeaderCell scope="col" onClick={() => handleSort('session')} className="sortable-header">
                  Session {getSortIcon('session')}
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
              {currentItems.length > 0 ? (
                currentItems.map((user) => (
                  <CTableRow key={user.id}>
                    <CTableHeaderCell scope="row">{user.id}</CTableHeaderCell>
                    <CTableDataCell>{user.userName}</CTableDataCell>
                    <CTableDataCell>{user.mobile}</CTableDataCell>
                    <CTableDataCell>{user.bidPoints}</CTableDataCell>
                    <CTableDataCell>{user.winningPoints}</CTableDataCell>
                    <CTableDataCell>{user.walletAfterWin}</CTableDataCell>
                    <CTableDataCell>{user.marketName}</CTableDataCell>
                    <CTableDataCell>{user.gameName}</CTableDataCell>
                    <CTableDataCell>{user.session}</CTableDataCell>
                    <CTableDataCell>{user.bidNumber}</CTableDataCell>
                    <CTableDataCell>{user.date}</CTableDataCell>
                  </CTableRow>
                ))
              ) : (
                <CTableRow>
                  <CTableDataCell colSpan="11" className="text-center">
                    No winning records found
                  </CTableDataCell>
                </CTableRow>
              )}
            </CTableBody>
          </CTable>
          
          {filteredUsers.length > itemsPerPage && (
            <CPagination align="end" className="mt-2 justify-content-end">
              <CPaginationItem 
                disabled={currentPage === 1} 
                onClick={() => paginate(currentPage - 1)}
              >
                Previous
              </CPaginationItem>
              
              {/* Show first page */}
              <CPaginationItem
                active={1 === currentPage}
                onClick={() => paginate(1)}
              >
                1
              </CPaginationItem>
              
              {/* Show ellipsis if needed */}
              {currentPage > 3 && (
                <CPaginationItem disabled>...</CPaginationItem>
              )}
              
              {/* Show current page and adjacent pages */}
              {[...Array(totalPages)].map((_, index) => {
                const pageNumber = index + 1;
                if (
                  pageNumber !== 1 && 
                  pageNumber !== totalPages &&
                  Math.abs(pageNumber - currentPage) <= 1
                ) {
                  return (
                    <CPaginationItem
                      key={pageNumber}
                      active={pageNumber === currentPage}
                      onClick={() => paginate(pageNumber)}
                    >
                      {pageNumber}
                    </CPaginationItem>
                  );
                }
                return null;
              })}
              
              {/* Show ellipsis if needed */}
              {currentPage < totalPages - 2 && (
                <CPaginationItem disabled>...</CPaginationItem>
              )}
              
              {/* Show last page if there's more than 1 page */}
              {totalPages > 1 && (
                <CPaginationItem
                  active={totalPages === currentPage}
                  onClick={() => paginate(totalPages)}
                >
                  {totalPages}
                </CPaginationItem>
              )}
              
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
    </div>
  );
};

export default Winning;