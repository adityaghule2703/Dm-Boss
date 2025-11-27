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
//   CButton,
//   CFormInput,
//   CPagination,
//   CPaginationItem,
//   CSpinner
// } from '@coreui/react';
// import CIcon from '@coreui/icons-react';
// import { cilCopy, cilSpreadsheet, cilDescription, cilArrowTop, cilArrowBottom } from '@coreui/icons';
// import { exportToExcel, profitLossHeaders } from '../excel/excelExport';
// import { exportToPDF, profitLossHeaders as pdfHeaders } from '../pdf/pdfExport';

// const ProfitLossList = ({ data, loading }) => {
//   const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' });
//   const [searchTerm, setSearchTerm] = useState('');
//   const [currentPage, setCurrentPage] = useState(1);
//   const itemsPerPage = 10;

//   // Transform API data to match the expected format
//   const transformData = (apiData) => {
//     if (!apiData || !apiData.detailedTransactions) return [];
    
//     const transactions = [];
    
//     // Add deposits
//     apiData.detailedTransactions.deposits?.forEach(deposit => {
//       transactions.push({
//         id: deposit.id,
//         username: deposit.userName,
//         mobile: deposit.userMobile,
//         type: 'Deposit',
//         amount: deposit.amount,
//         date: deposit.date,
//         time: deposit.time,
//         remark: deposit.remark
//       });
//     });
    
//     // Add withdrawals
//     apiData.detailedTransactions.withdrawals?.forEach(withdrawal => {
//       transactions.push({
//         id: withdrawal.id,
//         username: withdrawal.userName,
//         mobile: withdrawal.userMobile,
//         type: 'Withdrawal',
//         amount: -withdrawal.amount, // Negative amount for withdrawals
//         date: withdrawal.date,
//         time: withdrawal.time,
//         remark: withdrawal.remark
//       });
//     });
    
//     return transactions;
//   };

//   const users = transformData(data);

//   // Handle Excel export
//   const handleExcelExport = () => {
//     exportToExcel(
//       filteredAndSortedUsers, 
//       profitLossHeaders, 
//       'profit-loss-transactions', 
//       'Transactions'
//     );
//   };

//   // Handle PDF export
//   const handlePDFExport = () => {
//     exportToPDF(
//       filteredAndSortedUsers, 
//       pdfHeaders, 
//       'profit-loss-transactions', 
//       'Profit/Loss Transactions Report'
//     );
//   };

//   // Handle Copy table data
//   const handleCopyTableData = () => {
//     try {
//       const tableData = filteredAndSortedUsers.map((transaction, index) => ({
//         'SR No': index + 1,
//         'Username': transaction.username || '',
//         'User Mobile': transaction.mobile || '',
//         'Type': transaction.type || '',
//         'Amount': transaction.amount || 0,
//         'Date': transaction.date || '',
//         'Time': transaction.time || '',
//         'Remark': transaction.remark || ''
//       }));

//       const headers = Object.keys(tableData[0] || {});
//       let csvContent = headers.join('\t') + '\n';
      
//       tableData.forEach(row => {
//         const rowData = headers.map(header => row[header] || '');
//         csvContent += rowData.join('\t') + '\n';
//       });

//       navigator.clipboard.writeText(csvContent)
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

//   const handleSort = (key) => {
//     let direction = 'ascending';
//     if (sortConfig.key === key && sortConfig.direction === 'ascending') {
//       direction = 'descending';
//     }
//     setSortConfig({ key, direction });
//   };

//   const getSortIcon = (key) => {
//     if (sortConfig.key !== key) {
//       return null;
//     }
//     return sortConfig.direction === 'ascending'
//       ? <CIcon icon={cilArrowTop} className="ms-1" />
//       : <CIcon icon={cilArrowBottom} className="ms-1" />;
//   };

//   // Sort and filter users
//   const filteredAndSortedUsers = useMemo(() => {
//     let result = [...users];
    
//     // Apply search filter
//     if (searchTerm) {
//       result = result.filter(user =>
//         Object.values(user).some(value =>
//           value && value.toString().toLowerCase().includes(searchTerm.toLowerCase())
//         )
//       );
//     }
    
//     // Apply sorting - default to date and time descending if no sort config is set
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
//     } else {
//       // Default sorting: date and time descending (newest first)
//       result.sort((a, b) => {
//         const dateA = new Date(`${a.date} ${a.time}`);
//         const dateB = new Date(`${b.date} ${b.time}`);
//         return dateB - dateA;
//       });
//     }
    
//     return result;
//   }, [users, searchTerm, sortConfig]);

//   // Calculate pagination values
//   const totalPages = Math.ceil(filteredAndSortedUsers.length / itemsPerPage);
//   const startIndex = (currentPage - 1) * itemsPerPage;
//   const paginatedUsers = filteredAndSortedUsers.slice(startIndex, startIndex + itemsPerPage);

//   const formatAmount = (amount) => {
//     const isPositive = amount >= 0;
//     const colorClass = isPositive ? 'text-success' : 'text-danger';
//     const sign = isPositive ? '+' : '';
    
//     return (
//       <span className={colorClass}>
//         {sign}₹{Math.abs(amount).toLocaleString()}
//       </span>
//     );
//   };

//   const handlePageChange = (page) => {
//     setCurrentPage(page);
//   };

//   const renderPaginationItems = () => {
//     const items = [];
    
//     // Previous button
//     items.push(
//       <CPaginationItem 
//         key="prev" 
//         disabled={currentPage === 1}
//         onClick={() => handlePageChange(currentPage - 1)}
//       >
//         Previous
//       </CPaginationItem>
//     );
    
//     // Always show first page
//     items.push(
//       <CPaginationItem
//         key={1}
//         active={1 === currentPage}
//         onClick={() => handlePageChange(1)}
//       >
//         1
//       </CPaginationItem>
//     );
    
//     // Show ellipsis if needed
//     if (currentPage > 3) {
//       items.push(<CPaginationItem key="ellipsis1" disabled>...</CPaginationItem>);
//     }
    
//     // Dynamic page numbers (show pages around current page)
//     for (let i = Math.max(2, currentPage - 1); i <= Math.min(totalPages - 1, currentPage + 1); i++) {
//       if (i > 1 && i < totalPages) {
//         items.push(
//           <CPaginationItem 
//             key={i} 
//             active={i === currentPage}
//             onClick={() => handlePageChange(i)}
//           >
//             {i}
//           </CPaginationItem>
//         );
//       }
//     }
    
//     // Show ellipsis if needed
//     if (currentPage < totalPages - 2) {
//       items.push(<CPaginationItem key="ellipsis2" disabled>...</CPaginationItem>);
//     }
    
//     // Always show last page if there's more than 1 page
//     if (totalPages > 1) {
//       items.push(
//         <CPaginationItem
//           key={totalPages}
//           active={totalPages === currentPage}
//           onClick={() => handlePageChange(totalPages)}
//         >
//           {totalPages}
//         </CPaginationItem>
//       );
//     }
    
//     // Next button
//     items.push(
//       <CPaginationItem 
//         key="next" 
//         disabled={currentPage === totalPages || totalPages === 0}
//         onClick={() => handlePageChange(currentPage + 1)}
//       >
//         Next
//       </CPaginationItem>
//     );
    
//     return items;
//   };

//   if (loading) {
//     return (
//       <div className="text-center p-4">
//         <CSpinner />
//       </div>
//     );
//   }

//   if (!data) {
//     return (
//       <CCard>
//         <CCardBody className="text-center">
//           <p>No data available. Please select a date range and search.</p>
//         </CCardBody>
//       </CCard>
//     );
//   }

//   return (
//     <div>
//       <CCard className='table-container'>
//         <CCardHeader className='card-header'>
//           <strong>Transaction Details</strong>
//           <span className="ms-2 text-muted">
//             (Showing {paginatedUsers.length} of {filteredAndSortedUsers.length} transactions)
//           </span>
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
//                 onClick={handleExcelExport}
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
//             </div>
//             <div>
//               <CFormInput
//                 type="text"
//                 placeholder="Search transactions..."
//                 style={{maxWidth: '350px'}}
//                 className="d-inline-block"
//                 value={searchTerm}
//                 onChange={(e) => {
//                   setSearchTerm(e.target.value);
//                   setCurrentPage(1); // Reset to first page when searching
//                 }}
//               />
//             </div>
//           </div>
          
//           <div className="table-responsive">
//             <CTable striped bordered hover className='profit-loss-table'>
//               <CTableHead>
//                 <CTableRow>
//                   <CTableHeaderCell scope="col" onClick={() => handleSort('id')} className="sortable-header">
//                     # {getSortIcon('id')}
//                   </CTableHeaderCell>
//                   <CTableHeaderCell scope="col" onClick={() => handleSort('username')} className="sortable-header">
//                     Username {getSortIcon('username')}
//                   </CTableHeaderCell>
//                   <CTableHeaderCell scope="col" onClick={() => handleSort('mobile')} className="sortable-header">
//                     Mobile {getSortIcon('mobile')}
//                   </CTableHeaderCell>
//                   <CTableHeaderCell scope="col" onClick={() => handleSort('type')} className="sortable-header">
//                     Type {getSortIcon('type')}
//                   </CTableHeaderCell>
//                   <CTableHeaderCell scope="col" onClick={() => handleSort('amount')} className="sortable-header">
//                     Amount {getSortIcon('amount')}
//                   </CTableHeaderCell>
//                   <CTableHeaderCell scope="col" onClick={() => handleSort('date')} className="sortable-header">
//                     Date {getSortIcon('date')}
//                   </CTableHeaderCell>
//                   <CTableHeaderCell scope="col" onClick={() => handleSort('time')} className="sortable-header">
//                     Time {getSortIcon('time')}
//                   </CTableHeaderCell>
//                   <CTableHeaderCell 
//                     scope="col" 
//                     onClick={() => handleSort('remark')} 
//                     className="sortable-header remark-header"
//                   >
//                     Remark {getSortIcon('remark')}
//                   </CTableHeaderCell>
//                 </CTableRow>
//               </CTableHead>
//               <CTableBody>
//                 {paginatedUsers.length > 0 ? (
//                   paginatedUsers.map((user, index) => (
//                     <CTableRow key={user.id || index}>
//                       <CTableHeaderCell scope="row">{startIndex + index + 1}</CTableHeaderCell>
//                       <CTableDataCell>{user.username}</CTableDataCell>
//                       <CTableDataCell>{user.mobile}</CTableDataCell>
//                       <CTableDataCell>{user.type}</CTableDataCell>
//                       <CTableDataCell>{formatAmount(user.amount)}</CTableDataCell>
//                       <CTableDataCell>{user.date}</CTableDataCell>
//                       <CTableDataCell>{user.time}</CTableDataCell>
//                       <CTableDataCell className="remark-cell">
//                         <div className="remark-content">
//                           {user.remark}
//                         </div>
//                       </CTableDataCell>
//                     </CTableRow>
//                   ))
//                 ) : (
//                   <CTableRow>
//                     <CTableDataCell colSpan="8" className="text-center">
//                       No transactions found
//                     </CTableDataCell>
//                   </CTableRow>
//                 )}
//               </CTableBody>
//             </CTable>
//           </div>
          
//           {totalPages > 1 && (
//             <CPagination align="end" className="mt-2">
//               {renderPaginationItems()}
//             </CPagination>
//           )}
//         </CCardBody>
//       </CCard>
      
//       <style>
//         {`
//           .profit-loss-table {
//             table-layout: fixed;
//             width: 100%;
//           }
          
//           .remark-header {
//             width: 20% !important;
//             min-width: 150px;
//           }
          
//           .remark-cell {
//             width: 20% !important;
//             min-width: 150px;
//             word-wrap: break-word;
//           }
          
//           .remark-content {
//             white-space: normal;
//             word-break: break-word;
//             line-height: 1.4;
//           }
          
//           .table-responsive {
//             overflow-x: auto;
//           }
          
//           @media (max-width: 1200px) {
//             .remark-header,
//             .remark-cell {
//               width: 18% !important;
//             }
//           }
          
//           @media (max-width: 992px) {
//             .remark-header,
//             .remark-cell {
//               width: 22% !important;
//             }
//           }
          
//           @media (max-width: 768px) {
//             .profit-loss-table {
//               font-size: 0.875rem;
//             }
            
//             .remark-header,
//             .remark-cell {
//               width: 25% !important;
//               min-width: 120px;
//             }
//           }
//         `}
//       </style>
//     </div>
//   );
// };

// export default ProfitLossList;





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
  CButton,
  CFormInput,
  CPagination,
  CPaginationItem,
  CSpinner
} from '@coreui/react';
import CIcon from '@coreui/icons-react';
import { cilCopy, cilSpreadsheet, cilDescription, cilArrowTop, cilArrowBottom } from '@coreui/icons';
import { exportToExcel, profitLossHeaders } from '../excel/excelExport';
import { exportToPDF, profitLossHeaders as pdfHeaders } from '../pdf/pdfExport';

const ProfitLossList = ({ data, loading }) => {
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' });
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Transform API data to match the expected format
  const transformData = (apiData) => {
    if (!apiData || !apiData.detailedTransactions) return [];
    
    const transactions = [];
    
    // Add deposits
    apiData.detailedTransactions.deposits?.forEach(deposit => {
      transactions.push({
        id: deposit.id,
        username: deposit.userName,
        mobile: deposit.userMobile,
        type: 'Deposit',
        amount: deposit.amount,
        date: deposit.date,
        time: deposit.time,
        remark: deposit.remark,
        balance_after: deposit.balance_after
      });
    });
    
    // Add withdrawals
    apiData.detailedTransactions.withdrawals?.forEach(withdrawal => {
      transactions.push({
        id: withdrawal.id,
        username: withdrawal.userName,
        mobile: withdrawal.userMobile,
        type: 'Withdrawal',
        amount: -withdrawal.amount, // Negative amount for withdrawals
        date: withdrawal.date,
        time: withdrawal.time,
        remark: withdrawal.remark,
        balance_after: withdrawal.balance_after
      });
    });
    
    return transactions;
  };

  const users = transformData(data);

  // Use the original headers directly (they already include balance_after)
  const updatedExcelHeaders = profitLossHeaders;
  const updatedPdfHeaders = pdfHeaders;

  // Handle Excel export
  const handleExcelExport = () => {
    exportToExcel(
      filteredAndSortedUsers, 
      updatedExcelHeaders, 
      'profit-loss-transactions', 
      'Transactions'
    );
  };

  // Handle PDF export
  const handlePDFExport = () => {
    exportToPDF(
      filteredAndSortedUsers, 
      updatedPdfHeaders, 
      'profit-loss-transactions', 
      'Profit/Loss Transactions Report'
    );
  };

  // Handle Copy table data
  const handleCopyTableData = () => {
    try {
      const tableData = filteredAndSortedUsers.map((transaction, index) => ({
        'SR No': index + 1,
        'Username': transaction.username || '',
        'User Mobile': transaction.mobile || '',
        'Type': transaction.type || '',
        'Amount': transaction.amount || 0,
        'Balance After': transaction.balance_after || 0,
        'Date': transaction.date || '',
        'Time': transaction.time || '',
        'Remark': transaction.remark || ''
      }));

      const headers = Object.keys(tableData[0] || {});
      let csvContent = headers.join('\t') + '\n';
      
      tableData.forEach(row => {
        const rowData = headers.map(header => row[header] || '');
        csvContent += rowData.join('\t') + '\n';
      });

      navigator.clipboard.writeText(csvContent)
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

  const handleSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  const getSortIcon = (key) => {
    if (sortConfig.key !== key) {
      return null;
    }
    return sortConfig.direction === 'ascending'
      ? <CIcon icon={cilArrowTop} className="ms-1" />
      : <CIcon icon={cilArrowBottom} className="ms-1" />;
  };

  // Sort and filter users
  const filteredAndSortedUsers = useMemo(() => {
    let result = [...users];
    
    // Apply search filter
    if (searchTerm) {
      result = result.filter(user =>
        Object.values(user).some(value =>
          value && value.toString().toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    }
    
    // Apply sorting - default to date and time descending if no sort config is set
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
    } else {
      // Default sorting: date and time descending (newest first)
      result.sort((a, b) => {
        const dateA = new Date(`${a.date} ${a.time}`);
        const dateB = new Date(`${b.date} ${b.time}`);
        return dateB - dateA;
      });
    }
    
    return result;
  }, [users, searchTerm, sortConfig]);

  // Calculate pagination values
  const totalPages = Math.ceil(filteredAndSortedUsers.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedUsers = filteredAndSortedUsers.slice(startIndex, startIndex + itemsPerPage);

  const formatAmount = (amount) => {
    const isPositive = amount >= 0;
    const colorClass = isPositive ? 'text-success' : 'text-danger';
    const sign = isPositive ? '+' : '';
    
    return (
      <span className={colorClass}>
        {sign}₹{Math.abs(amount).toLocaleString()}
      </span>
    );
  };

  const formatBalance = (balance) => {
    return `₹${(balance || 0).toLocaleString()}`;
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const renderPaginationItems = () => {
    const items = [];
    
    // Previous button
    items.push(
      <CPaginationItem 
        key="prev" 
        disabled={currentPage === 1}
        onClick={() => handlePageChange(currentPage - 1)}
      >
        Previous
      </CPaginationItem>
    );
    
    // Always show first page
    items.push(
      <CPaginationItem
        key={1}
        active={1 === currentPage}
        onClick={() => handlePageChange(1)}
      >
        1
      </CPaginationItem>
    );
    
    // Show ellipsis if needed
    if (currentPage > 3) {
      items.push(<CPaginationItem key="ellipsis1" disabled>...</CPaginationItem>);
    }
    
    // Dynamic page numbers (show pages around current page)
    for (let i = Math.max(2, currentPage - 1); i <= Math.min(totalPages - 1, currentPage + 1); i++) {
      if (i > 1 && i < totalPages) {
        items.push(
          <CPaginationItem 
            key={i} 
            active={i === currentPage}
            onClick={() => handlePageChange(i)}
          >
            {i}
          </CPaginationItem>
        );
      }
    }
    
    // Show ellipsis if needed
    if (currentPage < totalPages - 2) {
      items.push(<CPaginationItem key="ellipsis2" disabled>...</CPaginationItem>);
    }
    
    // Always show last page if there's more than 1 page
    if (totalPages > 1) {
      items.push(
        <CPaginationItem
          key={totalPages}
          active={totalPages === currentPage}
          onClick={() => handlePageChange(totalPages)}
        >
          {totalPages}
        </CPaginationItem>
      );
    }
    
    // Next button
    items.push(
      <CPaginationItem 
        key="next" 
        disabled={currentPage === totalPages || totalPages === 0}
        onClick={() => handlePageChange(currentPage + 1)}
      >
        Next
      </CPaginationItem>
    );
    
    return items;
  };

  if (loading) {
    return (
      <div className="text-center p-4">
        <CSpinner />
      </div>
    );
  }

  if (!data) {
    return (
      <CCard>
        <CCardBody className="text-center">
          <p>No data available. Please select a date range and search.</p>
        </CCardBody>
      </CCard>
    );
  }

  return (
    <div>
      <CCard className='table-container'>
        <CCardHeader className='card-header'>
          <strong>Transaction Details</strong>
          <span className="ms-2 text-muted">
            (Showing {paginatedUsers.length} of {filteredAndSortedUsers.length} transactions)
          </span>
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
                onClick={handleExcelExport}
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
            </div>
            <div>
              <CFormInput
                type="text"
                placeholder="Search transactions..."
                style={{maxWidth: '350px'}}
                className="d-inline-block"
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1); // Reset to first page when searching
                }}
              />
            </div>
          </div>
          
          <div className="table-responsive">
            <CTable striped bordered hover className='profit-loss-table'>
              <CTableHead>
                <CTableRow>
                  <CTableHeaderCell scope="col" onClick={() => handleSort('id')} className="sortable-header">
                    # {getSortIcon('id')}
                  </CTableHeaderCell>
                  <CTableHeaderCell scope="col" onClick={() => handleSort('username')} className="sortable-header">
                    Username {getSortIcon('username')}
                  </CTableHeaderCell>
                  <CTableHeaderCell scope="col" onClick={() => handleSort('mobile')} className="sortable-header">
                    Mobile {getSortIcon('mobile')}
                  </CTableHeaderCell>
                  <CTableHeaderCell scope="col" onClick={() => handleSort('type')} className="sortable-header">
                    Type {getSortIcon('type')}
                  </CTableHeaderCell>
                  <CTableHeaderCell scope="col" onClick={() => handleSort('amount')} className="sortable-header">
                    Amount {getSortIcon('amount')}
                  </CTableHeaderCell>
                  <CTableHeaderCell scope="col" onClick={() => handleSort('balance_after')} className="sortable-header">
                    Balance After {getSortIcon('balance_after')}
                  </CTableHeaderCell>
                  <CTableHeaderCell scope="col" onClick={() => handleSort('date')} className="sortable-header">
                    Date {getSortIcon('date')}
                  </CTableHeaderCell>
                  <CTableHeaderCell scope="col" onClick={() => handleSort('time')} className="sortable-header">
                    Time {getSortIcon('time')}
                  </CTableHeaderCell>
                  <CTableHeaderCell 
                    scope="col" 
                    onClick={() => handleSort('remark')} 
                    className="sortable-header remark-header"
                  >
                    Remark {getSortIcon('remark')}
                  </CTableHeaderCell>
                </CTableRow>
              </CTableHead>
              <CTableBody>
                {paginatedUsers.length > 0 ? (
                  paginatedUsers.map((user, index) => (
                    <CTableRow key={user.id || index}>
                      <CTableHeaderCell scope="row">{startIndex + index + 1}</CTableHeaderCell>
                      <CTableDataCell>{user.username}</CTableDataCell>
                      <CTableDataCell>{user.mobile}</CTableDataCell>
                      <CTableDataCell>{user.type}</CTableDataCell>
                      <CTableDataCell>{formatAmount(user.amount)}</CTableDataCell>
                      <CTableDataCell className="fw-bold">{formatBalance(user.balance_after)}</CTableDataCell>
                      <CTableDataCell>{user.date}</CTableDataCell>
                      <CTableDataCell>{user.time}</CTableDataCell>
                      <CTableDataCell className="remark-cell">
                        <div className="remark-content">
                          {user.remark}
                        </div>
                      </CTableDataCell>
                    </CTableRow>
                  ))
                ) : (
                  <CTableRow>
                    <CTableDataCell colSpan="9" className="text-center">
                      No transactions found
                    </CTableDataCell>
                  </CTableRow>
                )}
              </CTableBody>
            </CTable>
          </div>
          
          {totalPages > 1 && (
            <CPagination align="end" className="mt-2">
              {renderPaginationItems()}
            </CPagination>
          )}
        </CCardBody>
      </CCard>
      
      <style>
        {`
          .profit-loss-table {
            table-layout: fixed;
            width: 100%;
          }
          
          .remark-header {
            width: 18% !important;
            min-width: 150px;
          }
          
          .remark-cell {
            width: 18% !important;
            min-width: 150px;
            word-wrap: break-word;
          }
          
          .remark-content {
            white-space: normal;
            word-break: break-word;
            line-height: 1.4;
          }
          
          .table-responsive {
            overflow-x: auto;
          }
          
          @media (max-width: 1200px) {
            .remark-header,
            .remark-cell {
              width: 16% !important;
            }
          }
          
          @media (max-width: 992px) {
            .remark-header,
            .remark-cell {
              width: 20% !important;
            }
          }
          
          @media (max-width: 768px) {
            .profit-loss-table {
              font-size: 0.875rem;
            }
            
            .remark-header,
            .remark-cell {
              width: 22% !important;
              min-width: 120px;
            }
          }
        `}
      </style>
    </div>
  );
};

export default ProfitLossList;