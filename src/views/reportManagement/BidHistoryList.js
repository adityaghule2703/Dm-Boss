// import '../../css/table.css';
// import React, { useState, useMemo } from 'react';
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
//   CDropdown,
//   CDropdownToggle,
//   CDropdownMenu,
//   CDropdownItem,
//   CPagination,
//   CPaginationItem,
//   CButton,
//   CSpinner,
//   CFormInput
// } from '@coreui/react';
// import CIcon from '@coreui/icons-react';
// import { cilArrowTop, cilArrowBottom, cilCopy, cilPrint, cilDescription, cilSpreadsheet, cilListFilter } from '@coreui/icons';
// import { exportBidToPDF, bidHeaders } from '../pdf/bidPdf';
// import { exportToExcel, bidHistoryHeaders } from '../excel/excelExport'; // Import the Excel export function

// const BidHistoryList = ({ bets, loading }) => {
//   const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' });
//   const [searchTerm, setSearchTerm] = useState('');
//   const [currentPage, setCurrentPage] = useState(1);
//   const [itemsPerPage] = useState(10); // 10 items per page

//   // Handle sorting
//   const handleSort = (key) => {
//     let direction = 'ascending';
//     if (sortConfig.key === key && sortConfig.direction === 'ascending') {
//       direction = 'descending';
//     }
//     setSortConfig({ key, direction });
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

//   // Sort and filter bets
//   const sortedAndFilteredBets = useMemo(() => {
//     let result = [...bets];
    
//     // Apply search filter
//     if (searchTerm) {
//       result = result.filter(bet =>
//         Object.values(bet).some(value =>
//           value && value.toString().toLowerCase().includes(searchTerm.toLowerCase())
//         )
//       );
//     }
    
//     // Apply sorting
//     if (sortConfig.key) {
//       result.sort((a, b) => {
//         if (a[sortConfig.key] < b[sortConfig.key]) {
//           return sortConfig.direction === 'ascending' ? -1 : 1;
//         }
//         if (a[sortConfig.key] > b[sortConfig.key]) {
//           return sortConfig.direction === 'ascending' ? 1 : -1;
//         }
//         return 0;
//       });
//     }
    
//     return result;
//   }, [bets, searchTerm, sortConfig]);

//   // Pagination logic
//   const indexOfLastItem = currentPage * itemsPerPage;
//   const indexOfFirstItem = indexOfLastItem - itemsPerPage;
//   const currentItems = sortedAndFilteredBets.slice(indexOfFirstItem, indexOfLastItem);
//   const totalPages = Math.ceil(sortedAndFilteredBets.length / itemsPerPage);

//   // Change page
//   const paginate = (pageNumber) => setCurrentPage(pageNumber);

//   // Generate page numbers for pagination
//   const pageNumbers = [];
//   const maxVisiblePages = 5; // Maximum number of page buttons to show
//   let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
//   let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
  
//   // Adjust if we're at the beginning or end
//   if (endPage - startPage + 1 < maxVisiblePages) {
//     if (startPage === 1) {
//       endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
//     } else {
//       startPage = Math.max(1, endPage - maxVisiblePages + 1);
//     }
//   }
  
//   for (let i = startPage; i <= endPage; i++) {
//     pageNumbers.push(i);
//   }

//   // Handle previous page
//   const handlePrevPage = () => {
//     if (currentPage > 1) {
//       setCurrentPage(currentPage - 1);
//     }
//   };

//   // Handle next page
//   const handleNextPage = () => {
//     if (currentPage < totalPages) {
//       setCurrentPage(currentPage + 1);
//     }
//   };

//   const handleBidHistoryClick = () => {
//     console.log('Bid History button clicked');
//   };

//   // Format game type for display
//   const formatGameType = (gameType) => {
//     const gameTypeMap = {
//       'SINGLE_ANK': 'Single Ank',
//       'JODI': 'Jodi',
//       'SINGLE_PATTI': 'Single Patti',
//       'DOUBLE_PATTI': 'Double Patti',
//       'TRIPLE_PATTI': 'Triple Patti',
//       'HALF_SANGAM': 'Half Sangam',
//       'FULL_SANGAM': 'Full Sangam',
//       'GROUP_JODI': 'Group Jodi',
//       'PANEL_GROUP': 'Panel Group',
//       'BULK_JODI': 'Bulk Jodi',
//       'BULK_SP': 'Bulk Single Patti',
//       'BULK_DP': 'Bulk Double Patti'
//     };
    
//     return gameTypeMap[gameType] || gameType;
//   };

//   // Handle copy to clipboard
//   const handleCopy = () => {
//     // Create a formatted string with headers and data
//     const headers = ['#', 'Username', 'Mobile No', 'Market', 'Game Type', 'Number', 'Amount', 'Date', 'Session', 'Created At'];
//     const tableData = currentItems.map((bet, index) => 
//       [
//         (currentPage - 1) * itemsPerPage + index + 1,
//         bet.userName || '',
//         bet.userMobile || '',
//         bet.market || '',
//         formatGameType(bet.gameType) || '',
//         bet.number || '',
//         bet.amount || '',
//         bet.date || '',
//         bet.session || '',
//         new Date(bet.createdAt).toLocaleString()
//       ].join('\t')
//     );
    
//     // Combine headers and data
//     const tableText = [headers.join('\t'), ...tableData].join('\n');
    
//     // Copy to clipboard
//     navigator.clipboard.writeText(tableText)
//       .then(() => {
//         alert('Table data copied to clipboard successfully!');
//       })
//       .catch(err => {
//         console.error('Failed to copy: ', err);
//         alert('Failed to copy table data. Please try again.');
//       });
//   };

//   // Handle PDF export
//   const handlePDFExport = () => {
//     exportBidToPDF(
//       sortedAndFilteredBets, 
//       bidHeaders, 
//       'bid-history', 
//       'Bid History Report'
//     );
//   };

//   // Handle Excel export
//   const handleExcelExport = () => {
//     exportToExcel(
//       sortedAndFilteredBets,
//       bidHistoryHeaders,
//       'bid-history',
//       'Bid History'
//     );
//   };

//   // Handle CSV export
//   const handleCSVExport = () => {
//     const headers = ['Username', 'Mobile No', 'Market', 'Game Type', 'Number', 'Amount', 'Date', 'Session', 'Created At'];
//     const csvContent = [
//       headers.join(','),
//       ...sortedAndFilteredBets.map(bet => 
//         [
//           bet.userName,
//           bet.userMobile,
//           bet.market,
//           bet.gameType,
//           bet.number,
//           bet.amount,
//           bet.date,
//           bet.session,
//           new Date(bet.createdAt).toLocaleString()
//         ].join(',')
//       )
//     ].join('\n');
    
//     const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
//     const link = document.createElement('a');
//     const url = URL.createObjectURL(blob);
    
//     link.setAttribute('href', url);
//     link.setAttribute('download', 'bid-history.csv');
//     link.style.visibility = 'hidden';
    
//     document.body.appendChild(link);
//     link.click();
//     document.body.removeChild(link);
//   };

//   if (loading) {
//     return (
//       <div className="text-center mt-4">
//         <CSpinner />
//         <p>Loading bid history...</p>
//       </div>
//     );
//   }

//   return (
//     <div>
//       <CCard className='table-container mt-4'>
//         <CCardHeader className='card-header'>
//           <CRow className="align-items-center">
//             <CCol md={6} className="d-flex align-items-center">
//               <CButton onClick={handleBidHistoryClick} style={{backgroundColor:'#ff8d0aff',color:'white'}}>
//                 Bid History
//               </CButton>
//             </CCol>
//             <CCol md={6} className="text-end">
//               <CFormInput
//                 type="text"
//                 placeholder="Search bids..."
//                 style={{maxWidth: '250px', display: 'inline-block'}}
//                 value={searchTerm}
//                 onChange={(e) => {
//                   setSearchTerm(e.target.value);
//                   setCurrentPage(1); // Reset to first page when searching
//                 }}
//               />
//             </CCol>
//           </CRow>
//         </CCardHeader>
        
//         <CCardBody>
//           <div className="d-flex justify-content-between mb-3">
//             <div>
//               <CButton color="secondary" size="sm" className="me-1" onClick={handleCopy}>
//                 <CIcon icon={cilCopy} /> Copy
//               </CButton>
              
//               <CButton color="secondary" size="sm" className="me-1" onClick={handlePDFExport}>
//                 <CIcon icon={cilDescription}/> PDF
//               </CButton>
              
//               <CButton color="secondary" size="sm" className="me-1" onClick={handleExcelExport}>
//                 <CIcon icon={cilSpreadsheet}/> Excel
//               </CButton>
//             </div>
//           </div>
          
//           <CTable striped bordered hover responsive className='responsive-table'>
//             <CTableHead>
//               <CTableRow>
//                 <CTableHeaderCell scope="col">#</CTableHeaderCell>
//                 <CTableHeaderCell scope="col" onClick={() => handleSort('userName')} className="sortable-header">
//                   Username {getSortIcon('userName')}
//                 </CTableHeaderCell>
//                 <CTableHeaderCell scope="col" onClick={() => handleSort('userMobile')} className="sortable-header">
//                   Mobile No {getSortIcon('userMobile')}
//                 </CTableHeaderCell>
//                 <CTableHeaderCell scope="col" onClick={() => handleSort('market')} className="sortable-header">
//                   Market {getSortIcon('market')}
//                 </CTableHeaderCell>
//                 <CTableHeaderCell scope="col" onClick={() => handleSort('gameType')} className="sortable-header">
//                   Game Type {getSortIcon('gameType')}
//                 </CTableHeaderCell>
//                 <CTableHeaderCell scope="col" onClick={() => handleSort('number')} className="sortable-header">
//                   Number {getSortIcon('number')}
//                 </CTableHeaderCell>
//                 <CTableHeaderCell scope="col" onClick={() => handleSort('amount')} className="sortable-header">
//                   Amount {getSortIcon('amount')}
//                 </CTableHeaderCell>
//                 <CTableHeaderCell scope="col" onClick={() => handleSort('date')} className="sortable-header">
//                   Date {getSortIcon('date')}
//                 </CTableHeaderCell>
//                 <CTableHeaderCell scope="col" onClick={() => handleSort('session')} className="sortable-header">
//                   Session {getSortIcon('session')}
//                 </CTableHeaderCell>
//                 <CTableHeaderCell scope="col" onClick={() => handleSort('createdAt')} className="sortable-header">
//                   Created At {getSortIcon('createdAt')}
//                 </CTableHeaderCell>
//               </CTableRow>
//             </CTableHead>
//             <CTableBody>
//               {currentItems.length > 0 ? (
//                 currentItems.map((bet, index) => (
//                   // FIXED: Added unique key with timestamp and index to prevent duplicate key errors
//                   <CTableRow key={`${bet._id}-${Date.now()}-${index}`}>
//                     <CTableHeaderCell scope="row">{(currentPage - 1) * itemsPerPage + index + 1}</CTableHeaderCell>
//                     <CTableDataCell>{bet.userName}</CTableDataCell>
//                     <CTableDataCell>{bet.userMobile}</CTableDataCell>
//                     <CTableDataCell>{bet.market}</CTableDataCell>
//                     <CTableDataCell>{formatGameType(bet.gameType)}</CTableDataCell>
//                     <CTableDataCell>{bet.number}</CTableDataCell>
//                     <CTableDataCell>{bet.amount}</CTableDataCell>
//                     <CTableDataCell>{bet.date}</CTableDataCell>
//                     <CTableDataCell>{bet.session}</CTableDataCell>
//                     <CTableDataCell>{new Date(bet.createdAt).toLocaleString()}</CTableDataCell>
//                   </CTableRow>
//                 ))
//               ) : (
//                 <CTableRow>
//                   <CTableDataCell colSpan="10" className="text-center">
//                     No bid history found
//                   </CTableDataCell>
//                 </CTableRow>
//               )}
//             </CTableBody>
//           </CTable>
          
//           {/* Pagination Controls */}
//           {sortedAndFilteredBets.length > itemsPerPage && (
//             <CPagination align="end" className="mt-2">
//               <CPaginationItem 
//                 onClick={handlePrevPage} 
//                 disabled={currentPage === 1}
//               >
//                 Previous
//               </CPaginationItem>
              
//               {/* Show first page if not in the first set */}
//               {startPage > 1 && (
//                 <>
//                   <CPaginationItem
//                     key={1}
//                     active={1 === currentPage}
//                     onClick={() => paginate(1)}
//                   >
//                     1
//                   </CPaginationItem>
//                   {startPage > 2 && <CPaginationItem disabled>...</CPaginationItem>}
//                 </>
//               )}
              
//               {pageNumbers.map(number => (
//                 <CPaginationItem
//                   key={number}
//                   active={number === currentPage}
//                   onClick={() => paginate(number)}
//                 >
//                   {number}
//                 </CPaginationItem>
//               ))}
              
//               {/* Show last page if not in the last set */}
//               {endPage < totalPages && (
//                 <>
//                   {endPage < totalPages - 1 && <CPaginationItem disabled>...</CPaginationItem>}
//                   <CPaginationItem
//                     key={totalPages}
//                     active={totalPages === currentPage}
//                     onClick={() => paginate(totalPages)}
//                   >
//                     {totalPages}
//                   </CPaginationItem>
//                 </>
//               )}
              
//               <CPaginationItem 
//                 onClick={handleNextPage} 
//                 disabled={currentPage === totalPages}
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

// export default BidHistoryList;







import '../../css/table.css';
import React, { useState, useMemo } from 'react';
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
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
  CPagination,
  CPaginationItem,
  CButton,
  CSpinner,
  CFormInput
} from '@coreui/react';
import CIcon from '@coreui/icons-react';
import { cilArrowTop, cilArrowBottom, cilCopy, cilPrint, cilDescription, cilSpreadsheet, cilListFilter } from '@coreui/icons';
import { exportBidToPDF, bidHeaders } from '../pdf/bidPdf';
import { exportToExcel, bidHistoryHeaders } from '../excel/excelExport';

const BidHistoryList = ({ bets, loading }) => {
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' });
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);

  // Handle sorting
  const handleSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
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

  // Sort and filter bets
  const sortedAndFilteredBets = useMemo(() => {
    let result = [...bets];
    
    // Apply search filter
    if (searchTerm) {
      result = result.filter(bet =>
        Object.values(bet).some(value =>
          value && value.toString().toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    }
    
    // Apply sorting
    if (sortConfig.key) {
      result.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
      });
    }
    
    return result;
  }, [bets, searchTerm, sortConfig]);

  // Pagination logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = sortedAndFilteredBets.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(sortedAndFilteredBets.length / itemsPerPage);

  // Change page
  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  // Generate page numbers for pagination
  const pageNumbers = [];
  const maxVisiblePages = 5;
  let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
  let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
  
  if (endPage - startPage + 1 < maxVisiblePages) {
    if (startPage === 1) {
      endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
    } else {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }
  }
  
  for (let i = startPage; i <= endPage; i++) {
    pageNumbers.push(i);
  }

  // Handle previous page
  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  // Handle next page
  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handleBidHistoryClick = () => {
    console.log('Bid History button clicked');
  };

  // Format game type for display
  const formatGameType = (gameType) => {
    const gameTypeMap = {
      'SINGLE_ANK': 'Single Ank',
      'JODI': 'Jodi',
      'SINGLE_PATTI': 'Single Patti',
      'DOUBLE_PATTI': 'Double Patti',
      'TRIPLE_PATTI': 'Triple Patti',
      'HALF_SANGAM': 'Half Sangam',
      'FULL_SANGAM': 'Full Sangam',
      'GROUP_JODI': 'Group Jodi',
      'PANEL_GROUP': 'Panel Group',
      'BULK_JODI': 'Bulk Jodi',
      'BULK_SP': 'Bulk Single Patti',
      'BULK_DP': 'Bulk Double Patti'
    };
    
    return gameTypeMap[gameType] || gameType;
  };

  // Handle copy to clipboard
  const handleCopy = () => {
    // Updated headers to include walletAfterBet
    const headers = ['#', 'Username', 'Mobile No', 'Market', 'Game Type', 'Number', 'Amount', 'Wallet After Bet', 'Date', 'Session', 'Created At'];
    const tableData = currentItems.map((bet, index) => 
      [
        (currentPage - 1) * itemsPerPage + index + 1,
        bet.userName || '',
        bet.userMobile || '',
        bet.market || '',
        formatGameType(bet.gameType) || '',
        bet.number || '',
        bet.amount || '',
        bet.walletAfterBet || '', // Added walletAfterBet
        bet.date || '',
        bet.session || '',
        new Date(bet.createdAt).toLocaleString()
      ].join('\t')
    );
    
    const tableText = [headers.join('\t'), ...tableData].join('\n');
    
    navigator.clipboard.writeText(tableText)
      .then(() => {
        alert('Table data copied to clipboard successfully!');
      })
      .catch(err => {
        console.error('Failed to copy: ', err);
        alert('Failed to copy table data. Please try again.');
      });
  };

  // Handle PDF export
  const handlePDFExport = () => {
    // You'll need to update your bidHeaders in bidPdf.js to include walletAfterBet
    exportBidToPDF(
      sortedAndFilteredBets, 
      bidHeaders, 
      'bid-history', 
      'Bid History Report'
    );
  };

  // Handle Excel export
  const handleExcelExport = () => {
    // You'll need to update your bidHistoryHeaders in excelExport.js to include walletAfterBet
    exportToExcel(
      sortedAndFilteredBets,
      bidHistoryHeaders,
      'bid-history',
      'Bid History'
    );
  };

  // Handle CSV export
  const handleCSVExport = () => {
    // Updated headers to include walletAfterBet
    const headers = ['Username', 'Mobile No', 'Market', 'Game Type', 'Number', 'Amount', 'Wallet After Bet', 'Date', 'Session', 'Created At'];
    const csvContent = [
      headers.join(','),
      ...sortedAndFilteredBets.map(bet => 
        [
          bet.userName,
          bet.userMobile,
          bet.market,
          bet.gameType,
          bet.number,
          bet.amount,
          bet.walletAfterBet, // Added walletAfterBet
          bet.date,
          bet.session,
          new Date(bet.createdAt).toLocaleString()
        ].join(',')
      )
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', 'bid-history.csv');
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (loading) {
    return (
      <div className="text-center mt-4">
        <CSpinner />
        <p>Loading bid history...</p>
      </div>
    );
  }

  return (
    <div>
      <CCard className='table-container mt-4'>
        <CCardHeader className='card-header'>
          <CRow className="align-items-center">
            <CCol md={6} className="d-flex align-items-center">
              <CButton onClick={handleBidHistoryClick} style={{backgroundColor:'#ff8d0aff',color:'white'}}>
                Bid History
              </CButton>
            </CCol>
            <CCol md={6} className="text-end">
              <CFormInput
                type="text"
                placeholder="Search bids..."
                style={{maxWidth: '250px', display: 'inline-block'}}
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
              />
            </CCol>
          </CRow>
        </CCardHeader>
        
        <CCardBody>
          <div className="d-flex justify-content-between mb-3">
            <div>
              <CButton color="secondary" size="sm" className="me-1" onClick={handleCopy}>
                <CIcon icon={cilCopy} /> Copy
              </CButton>
              
              <CButton color="secondary" size="sm" className="me-1" onClick={handlePDFExport}>
                <CIcon icon={cilDescription}/> PDF
              </CButton>
              
              <CButton color="secondary" size="sm" className="me-1" onClick={handleExcelExport}>
                <CIcon icon={cilSpreadsheet}/> Excel
              </CButton>
            </div>
          </div>
          
          <CTable striped bordered hover responsive className='responsive-table'>
            <CTableHead>
              <CTableRow>
                <CTableHeaderCell scope="col">#</CTableHeaderCell>
                <CTableHeaderCell scope="col" onClick={() => handleSort('userName')} className="sortable-header">
                  Username {getSortIcon('userName')}
                </CTableHeaderCell>
                <CTableHeaderCell scope="col" onClick={() => handleSort('userMobile')} className="sortable-header">
                  Mobile No {getSortIcon('userMobile')}
                </CTableHeaderCell>
                <CTableHeaderCell scope="col" onClick={() => handleSort('market')} className="sortable-header">
                  Market {getSortIcon('market')}
                </CTableHeaderCell>
                <CTableHeaderCell scope="col" onClick={() => handleSort('gameType')} className="sortable-header">
                  Game Type {getSortIcon('gameType')}
                </CTableHeaderCell>
                <CTableHeaderCell scope="col" onClick={() => handleSort('number')} className="sortable-header">
                  Number {getSortIcon('number')}
                </CTableHeaderCell>
                <CTableHeaderCell scope="col" onClick={() => handleSort('amount')} className="sortable-header">
                  Amount {getSortIcon('amount')}
                </CTableHeaderCell>
                {/* NEW COLUMN: Wallet After Bet */}
                <CTableHeaderCell scope="col" onClick={() => handleSort('walletAfterBet')} className="sortable-header">
                  Wallet After Bet {getSortIcon('walletAfterBet')}
                </CTableHeaderCell>
                <CTableHeaderCell scope="col" onClick={() => handleSort('date')} className="sortable-header">
                  Date {getSortIcon('date')}
                </CTableHeaderCell>
                <CTableHeaderCell scope="col" onClick={() => handleSort('session')} className="sortable-header">
                  Session {getSortIcon('session')}
                </CTableHeaderCell>
                <CTableHeaderCell scope="col" onClick={() => handleSort('createdAt')} className="sortable-header">
                  Created At {getSortIcon('createdAt')}
                </CTableHeaderCell>
              </CTableRow>
            </CTableHead>
            <CTableBody>
              {currentItems.length > 0 ? (
                currentItems.map((bet, index) => (
                  <CTableRow key={`${bet._id}-${Date.now()}-${index}`}>
                    <CTableHeaderCell scope="row">{(currentPage - 1) * itemsPerPage + index + 1}</CTableHeaderCell>
                    <CTableDataCell>{bet.userName}</CTableDataCell>
                    <CTableDataCell>{bet.userMobile}</CTableDataCell>
                    <CTableDataCell>{bet.market}</CTableDataCell>
                    <CTableDataCell>{formatGameType(bet.gameType)}</CTableDataCell>
                    <CTableDataCell>{bet.number}</CTableDataCell>
                    <CTableDataCell>{bet.amount}</CTableDataCell>
                    {/* NEW COLUMN: Wallet After Bet Data */}
                    <CTableDataCell>{bet.walletAfterBet || 'N/A'}</CTableDataCell>
                    <CTableDataCell>{bet.date}</CTableDataCell>
                    <CTableDataCell>{bet.session}</CTableDataCell>
                    <CTableDataCell>{new Date(bet.createdAt).toLocaleString()}</CTableDataCell>
                  </CTableRow>
                ))
              ) : (
                <CTableRow>
                  <CTableDataCell colSpan="11" className="text-center">
                    No bid history found
                  </CTableDataCell>
                </CTableRow>
              )}
            </CTableBody>
          </CTable>
          
          {/* Pagination Controls */}
          {sortedAndFilteredBets.length > itemsPerPage && (
            <CPagination align="end" className="mt-2">
              <CPaginationItem 
                onClick={handlePrevPage} 
                disabled={currentPage === 1}
              >
                Previous
              </CPaginationItem>
              
              {startPage > 1 && (
                <>
                  <CPaginationItem
                    key={1}
                    active={1 === currentPage}
                    onClick={() => paginate(1)}
                  >
                    1
                  </CPaginationItem>
                  {startPage > 2 && <CPaginationItem disabled>...</CPaginationItem>}
                </>
              )}
              
              {pageNumbers.map(number => (
                <CPaginationItem
                  key={number}
                  active={number === currentPage}
                  onClick={() => paginate(number)}
                >
                  {number}
                </CPaginationItem>
              ))}
              
              {endPage < totalPages && (
                <>
                  {endPage < totalPages - 1 && <CPaginationItem disabled>...</CPaginationItem>}
                  <CPaginationItem
                    key={totalPages}
                    active={totalPages === currentPage}
                    onClick={() => paginate(totalPages)}
                  >
                    {totalPages}
                  </CPaginationItem>
                </>
              )}
              
              <CPaginationItem 
                onClick={handleNextPage} 
                disabled={currentPage === totalPages}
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

export default BidHistoryList;