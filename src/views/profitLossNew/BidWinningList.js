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
//   CSpinner,
//   CBadge
// } from '@coreui/react';
// import CIcon from '@coreui/icons-react';
// import { cilCopy, cilSpreadsheet, cilDescription, cilArrowTop, cilArrowBottom } from '@coreui/icons';
// // Updated import with the new function
// import { 
//   exportToExcel, 
//   bidWinningHeaders, 
//   exportBidWinningSummaryToExcel 
// } from '../excel/excelExport';
// import { exportBidWinningToPDF, bidWinningHeaders as pdfHeaders } from '../pdf/bidWinningPdf';

// const BidWinningList = ({ data, loading }) => {
//   const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' });
//   const [searchTerm, setSearchTerm] = useState('');
//   const [currentPage, setCurrentPage] = useState(1);
//   const itemsPerPage = 10;

//   // Transform API data to match the expected format
//   const transformData = (apiData) => {
//     if (!apiData || !apiData.tableData) return [];
    
//     // Group by market name
//     const marketGroups = {};
    
//     apiData.tableData.forEach(item => {
//       if (!marketGroups[item.marketName]) {
//         marketGroups[item.marketName] = {
//           marketName: item.marketName,
//           openSession: { bidAmount: 0, winAmount: 0, profitLoss: 0 },
//           closeSession: { bidAmount: 0, winAmount: 0, profitLoss: 0 },
//           totalProfitLoss: 0
//         };
//       }
      
//       if (item.session === 'OPEN') {
//         marketGroups[item.marketName].openSession = {
//           bidAmount: item.totalBidAmount,
//           winAmount: item.totalWinAmount,
//           profitLoss: item.profitLoss
//         };
//       } else if (item.session === 'CLOSE') {
//         marketGroups[item.marketName].closeSession = {
//           bidAmount: item.totalBidAmount,
//           winAmount: item.totalWinAmount,
//           profitLoss: item.profitLoss
//         };
//       }
      
//       marketGroups[item.marketName].totalProfitLoss += item.profitLoss;
//     });
    
//     // Convert to array and add srNo
//     return Object.values(marketGroups).map((item, index) => ({
//       id: index + 1,
//       ...item
//     }));
//   };

//   const tableData = transformData(data);

//   // In BidWinningList component, replace the handleExcelExport function:
//   const handleExcelExport = () => {
//     exportBidWinningSummaryToExcel(
//       filteredAndSortedData, 
//       'bid-winning-summary', 
//       'Market Summary'
//     );
//   };

//   // Handle PDF export
//   const handlePDFExport = () => {
//     exportBidWinningToPDF(
//       filteredAndSortedData, 
//       pdfHeaders, 
//       'bid-winning-summary', 
//       'Bid/Winning Market Summary Report'
//     );
//   };

//   // Handle Copy table data
//   const handleCopyTableData = () => {
//     try {
//       const tableData = filteredAndSortedData.map((item, index) => ({
//         'SR No': index + 1,
//         'Market Name': item.marketName || '',
//         'Open Session Bid Amount': item.openSession.bidAmount || 0,
//         'Open Session Win Amount': item.openSession.winAmount || 0,
//         'Open Session P&L': item.openSession.profitLoss || 0,
//         'Close Session Bid Amount': item.closeSession.bidAmount || 0,
//         'Close Session Win Amount': item.closeSession.winAmount || 0,
//         'Close Session P&L': item.closeSession.profitLoss || 0,
//         'Total P&L': item.totalProfitLoss || 0,
//         'Date': data?.summary?.date || ''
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

//   // Sort and filter data
//   const filteredAndSortedData = useMemo(() => {
//     let result = [...tableData];
    
//     // Apply search filter
//     if (searchTerm) {
//       result = result.filter(item =>
//         Object.values(item).some(value =>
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
//   }, [tableData, searchTerm, sortConfig]);

//   // Calculate pagination values
//   const totalPages = Math.ceil(filteredAndSortedData.length / itemsPerPage);
//   const startIndex = (currentPage - 1) * itemsPerPage;
//   const paginatedData = filteredAndSortedData.slice(startIndex, startIndex + itemsPerPage);

//   const formatAmount = (amount, isProfit = false) => {
//     const colorClass = isProfit ? 'text-success' : 'text-danger';
//     const sign = isProfit ? '+' : '-';
    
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
//     const maxVisiblePages = 5;
    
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
    
//     // Calculate start and end pages for pagination
//     let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
//     let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
    
//     // Adjust if we're at the end
//     if (endPage - startPage + 1 < maxVisiblePages) {
//       startPage = Math.max(1, endPage - maxVisiblePages + 1);
//     }
    
//     // Page numbers
//     for (let i = startPage; i <= endPage; i++) {
//       items.push(
//         <CPaginationItem 
//           key={i} 
//           active={i === currentPage}
//           onClick={() => handlePageChange(i)}
//         >
//           {i}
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
//           <p>No data available. Please select filters and search.</p>
//         </CCardBody>
//       </CCard>
//     );
//   }

//   return (
//     <div>
//       <CCard className='table-container'>
//         <CCardHeader className='card-header'>
//           <strong>Market Summary</strong>
//           <span className="ms-2 text-muted">
//             (Showing {paginatedData.length} of {filteredAndSortedData.length} records)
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
//                 placeholder="Search market summary..."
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
//             <CTable striped bordered hover className='bid-winning-table'>
//               <CTableHead>
//                 <CTableRow>
//                   <CTableHeaderCell scope="col" onClick={() => handleSort('id')} className="sortable-header">
//                     # {getSortIcon('id')}
//                   </CTableHeaderCell>
//                   <CTableHeaderCell scope="col" onClick={() => handleSort('marketName')} className="sortable-header">
//                     Market Name {getSortIcon('marketName')}
//                   </CTableHeaderCell>
//                   <CTableHeaderCell colSpan={3} scope="colgroup" className="text-center">
//                     Open Session
//                   </CTableHeaderCell>
//                   <CTableHeaderCell colSpan={3} scope="colgroup" className="text-center">
//                     Close Session
//                   </CTableHeaderCell>
//                   <CTableHeaderCell scope="col" onClick={() => handleSort('totalProfitLoss')} className="sortable-header">
//                     Total P&L {getSortIcon('totalProfitLoss')}
//                   </CTableHeaderCell>
//                 </CTableRow>
//                 <CTableRow>
//                   <CTableHeaderCell></CTableHeaderCell>
//                   <CTableHeaderCell></CTableHeaderCell>
//                   <CTableHeaderCell scope="col">Bid Amount</CTableHeaderCell>
//                   <CTableHeaderCell scope="col">Win Amount</CTableHeaderCell>
//                   <CTableHeaderCell scope="col">P&L</CTableHeaderCell>
//                   <CTableHeaderCell scope="col">Bid Amount</CTableHeaderCell>
//                   <CTableHeaderCell scope="col">Win Amount</CTableHeaderCell>
//                   <CTableHeaderCell scope="col">P&L</CTableHeaderCell>
//                   <CTableHeaderCell scope="col"></CTableHeaderCell>
//                 </CTableRow>
//               </CTableHead>
//               <CTableBody>
//                 {paginatedData.length > 0 ? (
//                   paginatedData.map((item, index) => (
//                     <CTableRow key={item.id || index}>
//                       <CTableHeaderCell scope="row">{startIndex + index + 1}</CTableHeaderCell>
//                       <CTableDataCell>{item.marketName}</CTableDataCell>
//                       <CTableDataCell>₹{item.openSession.bidAmount?.toLocaleString() || 0}</CTableDataCell>
//                       <CTableDataCell>₹{item.openSession.winAmount?.toLocaleString() || 0}</CTableDataCell>
//                       <CTableDataCell>
//                         {formatAmount(item.openSession.profitLoss, item.openSession.profitLoss >= 0)}
//                       </CTableDataCell>
//                       <CTableDataCell>₹{item.closeSession.bidAmount?.toLocaleString() || 0}</CTableDataCell>
//                       <CTableDataCell>₹{item.closeSession.winAmount?.toLocaleString() || 0}</CTableDataCell>
//                       <CTableDataCell>
//                         {formatAmount(item.closeSession.profitLoss, item.closeSession.profitLoss >= 0)}
//                       </CTableDataCell>
//                       <CTableDataCell>
//                         {formatAmount(item.totalProfitLoss, item.totalProfitLoss >= 0)}
//                       </CTableDataCell>
//                     </CTableRow>
//                   ))
//                 ) : (
//                   <CTableRow>
//                     <CTableDataCell colSpan="10" className="text-center">
//                       No market data found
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
//           .bid-winning-table {
//             table-layout: fixed;
//             width: 100%;
//           }
          
//           .table-responsive {
//             overflow-x: auto;
//           }
          
//           @media (max-width: 1200px) {
//             .bid-winning-table {
//               font-size: 0.875rem;
//             }
//           }
          
//           @media (max-width: 992px) {
//             .bid-winning-table {
//               font-size: 0.8rem;
//             }
//           }
//         `}
//       </style>
//     </div>
//   );
// };

// export default BidWinningList;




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
  CSpinner,
  CBadge
} from '@coreui/react';
import CIcon from '@coreui/icons-react';
import { cilCopy, cilSpreadsheet, cilDescription, cilArrowTop, cilArrowBottom } from '@coreui/icons';
// Updated import with the new function
import { 
  exportToExcel, 
  bidWinningHeaders, 
  exportBidWinningSummaryToExcel 
} from '../excel/excelExport';
import { exportBidWinningToPDF, bidWinningHeaders as pdfHeaders } from '../pdf/bidWinningPdf';

const BidWinningList = ({ data, loading }) => {
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' });
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Transform API data to match the expected format while maintaining API sequence
  const transformData = (apiData) => {
    if (!apiData || !apiData.tableData) return [];
    
    // Group by market name and maintain the order from API
    const marketGroups = {};
    const marketOrder = []; // To maintain the order of markets as they appear in API
    
    apiData.tableData.forEach(item => {
      if (!marketGroups[item.marketName]) {
        marketGroups[item.marketName] = {
          marketName: item.marketName,
          openSession: { bidAmount: 0, winAmount: 0, profitLoss: 0 },
          closeSession: { bidAmount: 0, winAmount: 0, profitLoss: 0 },
          totalProfitLoss: 0,
          // Store the minimum srNo for this market to maintain order
          minSrNo: item.srNo
        };
        // Add to market order array
        marketOrder.push(item.marketName);
      }
      
      // Update minSrNo if this item has a lower srNo
      if (item.srNo < marketGroups[item.marketName].minSrNo) {
        marketGroups[item.marketName].minSrNo = item.srNo;
      }
      
      if (item.session === 'OPEN') {
        marketGroups[item.marketName].openSession = {
          bidAmount: item.totalBidAmount,
          winAmount: item.totalWinAmount,
          profitLoss: item.profitLoss
        };
      } else if (item.session === 'CLOSE') {
        marketGroups[item.marketName].closeSession = {
          bidAmount: item.totalBidAmount,
          winAmount: item.totalWinAmount,
          profitLoss: item.profitLoss
        };
      }
      
      marketGroups[item.marketName].totalProfitLoss += item.profitLoss;
    });
    
    // Convert to array and sort by the srNo from API to maintain exact sequence
    const marketArray = Object.keys(marketGroups).map(marketName => ({
      ...marketGroups[marketName],
      // Use the stored minSrNo for sorting
      apiSrNo: marketGroups[marketName].minSrNo
    }));
    
    // Sort markets according to the API sequence using srNo
    marketArray.sort((a, b) => a.apiSrNo - b.apiSrNo);
    
    // Add serial numbers for display (starting from 1)
    return marketArray.map((item, index) => ({
      id: index + 1,
      ...item
    }));
  };

  const tableData = transformData(data);

  // In BidWinningList component, replace the handleExcelExport function:
  const handleExcelExport = () => {
    exportBidWinningSummaryToExcel(
      filteredAndSortedData, 
      'bid-winning-summary', 
      'Market Summary'
    );
  };

  // Handle PDF export
  const handlePDFExport = () => {
    exportBidWinningToPDF(
      filteredAndSortedData, 
      pdfHeaders, 
      'bid-winning-summary', 
      'Bid/Winning Market Summary Report'
    );
  };

  // Handle Copy table data
  const handleCopyTableData = () => {
    try {
      const tableData = filteredAndSortedData.map((item, index) => ({
        'SR No': index + 1,
        'Market Name': item.marketName || '',
        'Open Session Bid Amount': item.openSession.bidAmount || 0,
        'Open Session Win Amount': item.openSession.winAmount || 0,
        'Open Session P&L': item.openSession.profitLoss || 0,
        'Close Session Bid Amount': item.closeSession.bidAmount || 0,
        'Close Session Win Amount': item.closeSession.winAmount || 0,
        'Close Session P&L': item.closeSession.profitLoss || 0,
        'Total P&L': item.totalProfitLoss || 0,
        'Date': data?.summary?.date || ''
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

  // Sort and filter data
  const filteredAndSortedData = useMemo(() => {
    let result = [...tableData];
    
    // Apply search filter
    if (searchTerm) {
      result = result.filter(item =>
        Object.values(item).some(value =>
          value && value.toString().toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    }
    
    // Apply sorting - but don't sort by apiSrNo as it's for internal ordering only
    if (sortConfig.key && sortConfig.key !== 'apiSrNo') {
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
  }, [tableData, searchTerm, sortConfig]);

  // Calculate pagination values
  const totalPages = Math.ceil(filteredAndSortedData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = filteredAndSortedData.slice(startIndex, startIndex + itemsPerPage);

  const formatAmount = (amount, isProfit = false) => {
    const colorClass = isProfit ? 'text-success' : 'text-danger';
    const sign = isProfit ? '+' : '-';
    
    return (
      <span className={colorClass}>
        {sign}₹{Math.abs(amount).toLocaleString()}
      </span>
    );
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const renderPaginationItems = () => {
    const items = [];
    const maxVisiblePages = 5;
    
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
    
    // Calculate start and end pages for pagination
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
    
    // Adjust if we're at the end
    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }
    
    // Page numbers
    for (let i = startPage; i <= endPage; i++) {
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
          <p>No data available. Please select filters and search.</p>
        </CCardBody>
      </CCard>
    );
  }

  return (
    <div>
      <CCard className='table-container'>
        <CCardHeader className='card-header'>
          <strong>Market Summary</strong>
          <span className="ms-2 text-muted">
            (Showing {paginatedData.length} of {filteredAndSortedData.length} records)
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
                placeholder="Search market summary..."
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
            <CTable striped bordered hover className='bid-winning-table'>
              <CTableHead>
                <CTableRow>
                  <CTableHeaderCell scope="col" onClick={() => handleSort('id')} className="sortable-header">
                    # {getSortIcon('id')}
                  </CTableHeaderCell>
                  <CTableHeaderCell scope="col" onClick={() => handleSort('marketName')} className="sortable-header">
                    Market Name {getSortIcon('marketName')}
                  </CTableHeaderCell>
                  <CTableHeaderCell colSpan={3} scope="colgroup" className="text-center">
                    Open Session
                  </CTableHeaderCell>
                  <CTableHeaderCell colSpan={3} scope="colgroup" className="text-center">
                    Close Session
                  </CTableHeaderCell>
                  <CTableHeaderCell scope="col" onClick={() => handleSort('totalProfitLoss')} className="sortable-header">
                    Total P&L {getSortIcon('totalProfitLoss')}
                  </CTableHeaderCell>
                </CTableRow>
                <CTableRow>
                  <CTableHeaderCell></CTableHeaderCell>
                  <CTableHeaderCell></CTableHeaderCell>
                  <CTableHeaderCell scope="col">Bid Amount</CTableHeaderCell>
                  <CTableHeaderCell scope="col">Win Amount</CTableHeaderCell>
                  <CTableHeaderCell scope="col">P&L</CTableHeaderCell>
                  <CTableHeaderCell scope="col">Bid Amount</CTableHeaderCell>
                  <CTableHeaderCell scope="col">Win Amount</CTableHeaderCell>
                  <CTableHeaderCell scope="col">P&L</CTableHeaderCell>
                  <CTableHeaderCell scope="col"></CTableHeaderCell>
                </CTableRow>
              </CTableHead>
              <CTableBody>
                {paginatedData.length > 0 ? (
                  paginatedData.map((item, index) => (
                    <CTableRow key={item.id || index}>
                      <CTableHeaderCell scope="row">{startIndex + index + 1}</CTableHeaderCell>
                      <CTableDataCell>{item.marketName}</CTableDataCell>
                      <CTableDataCell>₹{item.openSession.bidAmount?.toLocaleString() || 0}</CTableDataCell>
                      <CTableDataCell>₹{item.openSession.winAmount?.toLocaleString() || 0}</CTableDataCell>
                      <CTableDataCell>
                        {formatAmount(item.openSession.profitLoss, item.openSession.profitLoss >= 0)}
                      </CTableDataCell>
                      <CTableDataCell>₹{item.closeSession.bidAmount?.toLocaleString() || 0}</CTableDataCell>
                      <CTableDataCell>₹{item.closeSession.winAmount?.toLocaleString() || 0}</CTableDataCell>
                      <CTableDataCell>
                        {formatAmount(item.closeSession.profitLoss, item.closeSession.profitLoss >= 0)}
                      </CTableDataCell>
                      <CTableDataCell>
                        {formatAmount(item.totalProfitLoss, item.totalProfitLoss >= 0)}
                      </CTableDataCell>
                    </CTableRow>
                  ))
                ) : (
                  <CTableRow>
                    <CTableDataCell colSpan="10" className="text-center">
                      No market data found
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
          .bid-winning-table {
            table-layout: fixed;
            width: 100%;
          }
          
          .table-responsive {
            overflow-x: auto;
          }
          
          @media (max-width: 1200px) {
            .bid-winning-table {
              font-size: 0.875rem;
            }
          }
          
          @media (max-width: 992px) {
            .bid-winning-table {
              font-size: 0.8rem;
            }
          }
        `}
      </style>
    </div>
  );
};

export default BidWinningList;