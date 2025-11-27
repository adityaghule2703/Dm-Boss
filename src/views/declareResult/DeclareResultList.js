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
  CAlert,
  CBadge
} from '@coreui/react';
import CIcon from '@coreui/icons-react';
import { cilCopy, cilPrint, cilDescription, cilSpreadsheet, cilListFilter, cilArrowTop, cilArrowBottom, cilTrash, cilReload } from '@coreui/icons';
import axios from 'axios';
import { exportToExcel, declareResultHeaders } from '../excel/excelExport';
import { exportToPDF, declareResultHeaders as pdfHeaders } from '../pdf/resultPdf';

const DeclareResultList = () => {
  const [results, setResults] = useState([]);
  const [markets, setMarkets] = useState({}); // To store market ID to name mapping
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' });
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const tableRef = useRef(null);
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10); // 10 items per page

  // Handle PDF export
  const handlePDFExport = () => {
    exportToPDF(
      filteredResults, 
      pdfHeaders, 
      'declare-results', 
      'Declare Results Report'
    );
  };

  // Format date for API (DD/MM/YYYY)
  const formatDateForAPI = (dateString) => {
    const date = new Date(dateString);
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  };

  // Fetch markets to get mapping of IDs to names
  const fetchMarkets = async () => {
    try {
      const token = localStorage.getItem('authToken');
      const response = await axios.get('https://api.dmbossbusiness.com/api/v1/markets', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      
      if (response.data.success) {
        // Create a mapping of market ID to market name
        const marketMap = {};
        response.data.data.forEach(market => {
          marketMap[market._id] = market.name;
        });
        setMarkets(marketMap);
      }
    } catch (err) {
      console.error('Error fetching markets:', err.response?.data?.message || err.message);
    }
  };

  // Fetch results from API
  const fetchResults = async (date) => {
    setLoading(true);
    setError(null);
    try {
      // Don't pass date as parameter to API - get all results and filter client-side
      const token = localStorage.getItem('authToken');
      const response = await axios.get('https://api.dmbossbusiness.com/api/v1/admin/results/winner-counts', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      console.log(response.data);
      
      if (response.data.success) {
        // Format the selected date to match API format (DD/MM/YYYY)
        const formattedSelectedDate = formatDateForAPI(date);
        
        // Filter results by the selected date
        const filteredData = response.data.data.filter(item => {
          // Compare dates in the same format (DD/MM/YYYY)
          return item.date === formattedSelectedDate;
        });
        
        // Transform the filtered data to match your expected format
        const transformedData = filteredData.map(item => ({
          _id: item._id, // Use the actual result ID from API for deletion
          marketId: item.market,
          market: item.marketName || markets[item.market] || item.market, // Use marketName from response if available
          date: item.date,
          open_panna: item.open_panna || '',
          open: item.open || '',
          close_panna: item.close_panna || '',
          close: item.close || '',
          openWinners: item.openWinners || 0,
          closeWinners: item.closeWinners || 0
        }));
        
        setResults(transformedData);
        setCurrentPage(1); // Reset to first page when new data is fetched
      } else {
        setError('Failed to fetch results: ' + response.data.message);
      }
    } catch (err) {
      setError('Error fetching results: ' + (err.response?.data?.message || err.message));
      console.error('Error fetching results:', err);
    } finally {
      setLoading(false);
    }
  };

  // Fetch markets when component mounts
  useEffect(() => {
    fetchMarkets();
  }, []);

  // Auto-fetch results when date changes or markets are loaded
  useEffect(() => {
    if (selectedDate) {
      fetchResults(selectedDate);
    }
  }, [selectedDate, markets]);

  // Handle date change
  const handleDateChange = (e) => {
    setSelectedDate(e.target.value);
  };

  // Handle sorting
  const handleSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });

    const sortedResults = [...results].sort((a, b) => {
      if (a[key] < b[key]) {
        return direction === 'ascending' ? -1 : 1;
      }
      if (a[key] > b[key]) {
        return direction === 'ascending' ? 1 : -1;
      }
      return 0;
    });

    setResults(sortedResults);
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

  // Filter results based on search term
  const filteredResults = results.filter(result =>
    Object.values(result).some(value =>
      value && value.toString().toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  // Pagination logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredResults.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredResults.length / itemsPerPage);

  // Change page
  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  // Generate page numbers for pagination
  const pageNumbers = [];
  for (let i = 1; i <= totalPages; i++) {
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

  // Handle delete result by ID
  const handleDeleteResult = async (resultId) => {
    if (window.confirm('Are you sure you want to delete this result?')) {
      try {
        const token = localStorage.getItem('authToken');
        
        // Use the correct endpoint with result ID
        await axios.delete(`https://api.dmbossbusiness.com/api/v1/admin/results/result/${resultId}`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        
        // Remove from local state
        const updatedResults = results.filter(result => result._id !== resultId);
        setResults(updatedResults);
        alert('Result deleted successfully');
      } catch (err) {
        alert('Error deleting result: ' + (err.response?.data?.message || err.message));
        console.error('Delete error:', err);
      }
    }
  };

  // Handle Excel export
  const handleExportExcel = () => {
    const success = exportToExcel(
      filteredResults, 
      declareResultHeaders, 
      'declare-results'
    );
    
    if (success) {
      console.log('Excel export successful');
    }
  };

  // Handle copy to clipboard
  const handleCopyToClipboard = () => {
    if (!tableRef.current) return;
    
    // Select the table content
    const range = document.createRange();
    range.selectNode(tableRef.current);
    window.getSelection().removeAllRanges();
    window.getSelection().addRange(range);
    
    try {
      // Execute copy command
      const successful = document.execCommand('copy');
      if (successful) {
        alert('Table data copied to clipboard!');
      } else {
        alert('Failed to copy table data.');
      }
    } catch (err) {
      alert('Error copying table data: ' + err);
    }
    
    // Deselect the content
    window.getSelection().removeAllRanges();
  };

  // Format date for display
  const formatDate = (dateString) => {
    if (!dateString) return '-';
    return dateString;
  };

  return (
    <div>
      <CCard className='table-container mt-4'>
        <CCardHeader className='card-header'>
          <CRow className="align-items-center">
            <CCol md={3} className="d-flex align-items-center">
              <CFormInput
                type='date'
                value={selectedDate}
                onChange={handleDateChange}
              />
            </CCol>
            <CCol md={3} className="d-flex align-items-center">
              <CButton 
                color="primary" 
                onClick={() => fetchResults(selectedDate)}
                disabled={loading}
              >
                {loading ? <CSpinner size="sm" /> : <><CIcon icon={cilReload} /> Refresh</>}
              </CButton>
            </CCol>
          </CRow>
        </CCardHeader>
        
        <CCardBody>
          {error && (
            <CAlert color="danger" dismissible onClose={() => setError(null)}>
              {error}
            </CAlert>
          )}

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
          
          {loading ? (
            <div className="text-center">
              <CSpinner />
            </div>
          ) : (
            <>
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
                    <CTableHeaderCell scope="col" className="sortable-header">
                      #
                    </CTableHeaderCell>
                    <CTableHeaderCell scope="col" onClick={() => handleSort('market')} className="sortable-header">
                      Market {getSortIcon('market')}
                    </CTableHeaderCell>
                    <CTableHeaderCell scope="col" onClick={() => handleSort('date')} className="sortable-header">
                      Date {getSortIcon('date')}
                    </CTableHeaderCell>
                    <CTableHeaderCell scope="col" onClick={() => handleSort('open_panna')} className="sortable-header">
                      Open Panna {getSortIcon('open_panna')}
                    </CTableHeaderCell>
                    <CTableHeaderCell scope="col" onClick={() => handleSort('open')} className="sortable-header">
                      Open Digit {getSortIcon('open')}
                    </CTableHeaderCell>
                    <CTableHeaderCell scope="col" onClick={() => handleSort('close_panna')} className="sortable-header">
                      Close Panna {getSortIcon('close_panna')}
                    </CTableHeaderCell>
                    <CTableHeaderCell scope="col" onClick={() => handleSort('close')} className="sortable-header">
                      Close Digit {getSortIcon('close')}
                    </CTableHeaderCell>
                    <CTableHeaderCell scope="col" onClick={() => handleSort('openWinners')} className="sortable-header">
                      Open Winners {getSortIcon('openWinners')}
                    </CTableHeaderCell>
                    <CTableHeaderCell scope="col" onClick={() => handleSort('closeWinners')} className="sortable-header">
                      Close Winners {getSortIcon('closeWinners')}
                    </CTableHeaderCell>
                    <CTableHeaderCell scope="col">
                      Action
                    </CTableHeaderCell>
                  </CTableRow>
                </CTableHead>
                <CTableBody>
                  {currentItems.length > 0 ? (
                    currentItems.map((result, index) => (
                      <CTableRow key={result._id}>
                        <CTableHeaderCell scope="row">{(currentPage - 1) * itemsPerPage + index + 1}</CTableHeaderCell>
                        <CTableDataCell>{result.market}</CTableDataCell>
                        <CTableDataCell>{formatDate(result.date)}</CTableDataCell>
                        <CTableDataCell>{result.open_panna || '-'}</CTableDataCell>
                        <CTableDataCell>{result.open || '-'}</CTableDataCell>
                        <CTableDataCell>{result.close_panna || '-'}</CTableDataCell>
                        <CTableDataCell>{result.close || '-'}</CTableDataCell>
                        <CTableDataCell>
                          <CBadge color={result.openWinners > 0 ? 'success' : 'secondary'}>
                            {result.openWinners}
                          </CBadge>
                        </CTableDataCell>
                        <CTableDataCell>
                          <CBadge color={result.closeWinners > 0 ? 'success' : 'secondary'}>
                            {result.closeWinners}
                          </CBadge>
                        </CTableDataCell>
                        <CTableDataCell>
                          <CButton 
                            color="danger" 
                            size="sm"
                            className='text-white'
                            onClick={() => handleDeleteResult(result._id)}
                          >
                            <CIcon icon={cilTrash} /> Delete
                          </CButton>
                        </CTableDataCell>
                      </CTableRow>
                    ))
                  ) : (
                    <CTableRow>
                      <CTableDataCell colSpan="10" className="text-center">
                        No results found for the selected date.
                      </CTableDataCell>
                    </CTableRow>
                  )}
                </CTableBody>
              </CTable>
              
              {/* Pagination Controls */}
              {filteredResults.length > itemsPerPage && (
                <CPagination align="end" className="mt-2">
                  <CPaginationItem 
                    onClick={handlePrevPage} 
                    disabled={currentPage === 1}
                  >
                    Previous
                  </CPaginationItem>
                  
                  {pageNumbers.map(number => (
                    <CPaginationItem
                      key={number}
                      active={number === currentPage}
                      onClick={() => paginate(number)}
                    >
                      {number}
                    </CPaginationItem>
                  ))}
                  
                  <CPaginationItem 
                    onClick={handleNextPage} 
                    disabled={currentPage === totalPages}
                  >
                    Next
                  </CPaginationItem>
                </CPagination>
              )}
            </>
          )}
        </CCardBody>
      </CCard>
    </div>
  );
};
export default DeclareResultList;