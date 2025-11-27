import '../../css/table.css';
import React, { useState, useEffect } from 'react';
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
import { exportToExcel, activityLogsHeaders } from '../excel/excelExport';
import { exportActivityToPDF, activityHeaders as pdfHeaders } from '../pdf/activityPdf'; 

const ActivityLogsForm = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' });
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Fetch data from API
  useEffect(() => {
    const fetchLogs = async () => {
      try {
        setLoading(true);
        const authToken = localStorage.getItem('authToken');
        
        const response = await fetch('https://api.dmbossbusiness.com/api/v1/admin/users/login-activity', {
          method: 'GET',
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
          setLogs(data.logs);
        } else {
          throw new Error(data.message || 'Failed to fetch logs');
        }
      } catch (err) {
        setError(err.message);
        console.error('Error fetching logs:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchLogs();
  }, []);

  const handlePDFExport = () => {
    exportActivityToPDF(
      filteredLogs, 
      pdfHeaders, 
      'activity-logs', 
      'Activity Logs Report'
    );
  };

  // Handle Excel export
  const handleExcelExport = () => {
    exportToExcel(
      filteredLogs, 
      activityLogsHeaders, 
      'activity-logs', 
      'Activity Logs'
    );
  };

  // Handle Copy table data
  const handleCopyTableData = () => {
    try {
      const tableData = filteredLogs.map(log => ({
        'Mobile': log.mobile || '',
        'IP Address': log.ipAddress || '',
        'Timestamp': log.createdAt ? new Date(log.createdAt).toLocaleString() : '',
        'User Agent': log.userAgent || '',
        'Remark': log.remark || ''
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

  // Handle sorting
  const handleSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });

    const sortedLogs = [...logs].sort((a, b) => {
      if (a[key] === null || a[key] === undefined) return 1;
      if (b[key] === null || b[key] === undefined) return -1;
      
      if (a[key] < b[key]) {
        return direction === 'ascending' ? -1 : 1;
      }
      if (a[key] > b[key]) {
        return direction === 'ascending' ? 1 : -1;
      }
      return 0;
    });

    setLogs(sortedLogs);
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

  // Filter logs based on search term
  const filteredLogs = logs.filter(log =>
    Object.values(log).some(value =>
      value && value.toString().toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  // Pagination logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredLogs.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredLogs.length / itemsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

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
        Error loading activity logs: {error}
      </CAlert>
    );
  }

  return (
    <div>
      <h4>Activity Logs</h4>
      <CCard className='table-container'>
        <CCardHeader className='card-header'>
          <CRow className="align-items-center">
            <CCol md={6} className="d-flex align-items-center">
              <CButton color='success' className='text-white'>
                Activity Logs
              </CButton>
            </CCol>
            <CCol md={6} className="d-flex justify-content-end">
              <CFormInput
                type="text"
                placeholder="Search logs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ maxWidth: '300px' }}
              />
            </CCol>
          </CRow>
        </CCardHeader>
        
        <CCardBody>
          {/* Action Buttons */}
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
          </div>

          <CTable striped bordered hover responsive className='responsive-table'>
            <CTableHead>
              <CTableRow>
                <CTableHeaderCell scope="col" onClick={() => handleSort('mobile')} className="sortable-header">
                  Mobile {getSortIcon('mobile')}
                </CTableHeaderCell>
                <CTableHeaderCell scope="col" onClick={() => handleSort('ipAddress')} className="sortable-header">
                  IP Address {getSortIcon('ipAddress')}
                </CTableHeaderCell>
                <CTableHeaderCell scope="col" onClick={() => handleSort('createdAt')} className="sortable-header">
                  Timestamp {getSortIcon('createdAt')}
                </CTableHeaderCell>
                <CTableHeaderCell scope="col" onClick={() => handleSort('userAgent')} className="sortable-header">
                  User Agent {getSortIcon('userAgent')}
                </CTableHeaderCell>
                <CTableHeaderCell scope="col" onClick={() => handleSort('remark')} className="sortable-header">
                  Remark {getSortIcon('remark')}
                </CTableHeaderCell>
              </CTableRow>
            </CTableHead>
            <CTableBody>
              {currentItems.length > 0 ? (
                currentItems.map((log, index) => (
                  <CTableRow key={log._id}>
                    <CTableDataCell>{log.mobile}</CTableDataCell>
                    <CTableDataCell>{log.ipAddress}</CTableDataCell>
                    <CTableDataCell>{new Date(log.createdAt).toLocaleString()}</CTableDataCell>
                    <CTableDataCell className="small">{log.userAgent}</CTableDataCell>
                    <CTableDataCell>{log.remark}</CTableDataCell>
                  </CTableRow>
                ))
              ) : (
                <CTableRow>
                  <CTableDataCell colSpan="5" className="text-center">
                    No logs found
                  </CTableDataCell>
                </CTableRow>
              )}
            </CTableBody>
          </CTable>
          
          {totalPages > 1 && (
            <CPagination align="end" className="mt-2">
              <CPaginationItem 
                disabled={currentPage === 1}
                onClick={() => paginate(currentPage - 1)}
              >
                Previous
              </CPaginationItem>
              
              {/* Always show first page */}
              <CPaginationItem
                active={1 === currentPage}
                onClick={() => paginate(1)}
              >
                1
              </CPaginationItem>
              
              {/* Show ellipsis if needed */}
              {currentPage > 3 && <CPaginationItem disabled>...</CPaginationItem>}
              
              {/* Dynamic page numbers */}
              {[...Array(totalPages)].map((_, index) => {
                const pageNumber = index + 1;
                
                // Show only pages near current page (max 5 numbers)
                if (
                  pageNumber !== 1 && 
                  pageNumber !== totalPages && 
                  pageNumber >= currentPage - 1 && 
                  pageNumber <= currentPage + 1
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
              {currentPage < totalPages - 2 && <CPaginationItem disabled>...</CPaginationItem>}
              
              {/* Always show last page if there's more than 1 page */}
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

export default ActivityLogsForm;