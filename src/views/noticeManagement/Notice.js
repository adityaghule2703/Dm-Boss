import '../../css/table.css';
import React, { useState, useEffect, useMemo, useRef } from 'react';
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
  CModal,
  CModalHeader,
  CModalTitle,
  CModalBody,
  CModalFooter,
  CBadge,
  CAlert,
  CSpinner,
  CFormTextarea,
  CFormLabel
} from '@coreui/react';
import CIcon from '@coreui/icons-react';
import { cilCopy, cilDescription, cilSpreadsheet, cilArrowTop, cilArrowBottom, cilPencil, cilTrash, cilPlus } from '@coreui/icons';
import axios from 'axios';

const Notice = () => {
  const [notices, setNotices] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedNotice, setSelectedNotice] = useState(null);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' });
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [error, setError] = useState(null);
  const [alert, setAlert] = useState({ show: false, message: '', type: '' });
  const [currentPage, setCurrentPage] = useState(1);
  const [formData, setFormData] = useState({ content: '' });
  const itemsPerPage = 10;
  const tableRef = useRef(null);

  useEffect(() => {
    fetchNotices();
  }, []);

  const fetchNotices = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('authToken');
      if (!token) {
        throw new Error('Authentication token not found. Please log in again.');
      }
      
      const response = await axios.get('https://api.dmbossbusiness.com/api/v1/admin/notice', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      
      if (response.data.success) {
        setNotices(response.data.notices || []);
      } else {
        throw new Error(response.data.message || 'Failed to fetch notices');
      }
    } catch (err) {
      console.error('Error fetching notices:', err);
      setError(err.response?.data?.message || err.message || 'Error fetching notices');
    } finally {
      setLoading(false);
    }
  };

  const handleCopyToClipboard = () => {
    try {
      const headers = Array.from(tableRef.current.querySelectorAll('thead th'))
        .map(header => header.textContent.trim().replace(/\s+/g, ' '))
        .filter(text => text !== '#')
        .join('\t');

      const rows = Array.from(tableRef.current.querySelectorAll('tbody tr'))
        .map(row => {
          const cells = Array.from(row.querySelectorAll('td'));
          return cells.slice(1).map(cell => cell.textContent.trim()).join('\t');
        })
        .join('\n');

      const tableData = `${headers}\n${rows}`;
      
      navigator.clipboard.writeText(tableData).then(() => {
        setAlert({
          show: true,
          message: 'Table data copied to clipboard!',
          type: 'success'
        });
      }).catch(err => {
        console.error('Failed to copy: ', err);
        setAlert({
          show: true,
          message: 'Failed to copy table data.',
          type: 'danger'
        });
      });
    } catch (err) {
      console.error('Error copying table data: ', err);
      setAlert({
        show: true,
        message: 'Error copying table data.',
        type: 'danger'
      });
    }
  };

  const handleSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });

    const sortedNotices = [...notices].sort((a, b) => {
      let aValue = a[key] || '';
      let bValue = b[key] || '';
      
      if (aValue < bValue) {
        return direction === 'ascending' ? -1 : 1;
      }
      if (aValue > bValue) {
        return direction === 'ascending' ? 1 : -1;
      }
      return 0;
    });

    setNotices(sortedNotices);
  };

  const getSortIcon = (key) => {
    if (sortConfig.key !== key) {
      return null;
    }
    return sortConfig.direction === 'ascending'
      ? <CIcon icon={cilArrowTop} className="ms-1" />
      : <CIcon icon={cilArrowBottom} className="ms-1" />;
  };

  const filteredNotices = useMemo(() => {
    return notices.filter(notice =>
      Object.values(notice).some(value =>
        value && value.toString().toLowerCase().includes(searchTerm.toLowerCase())
      )
    );
  }, [notices, searchTerm]);

  const currentNotices = useMemo(() => {
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    return filteredNotices.slice(indexOfFirstItem, indexOfLastItem);
  }, [currentPage, filteredNotices]);

  const totalPages = Math.ceil(filteredNotices.length / itemsPerPage);

  const paginate = (pageNumber) => {
    if (pageNumber > 0 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
    }
  };

  const handleEditNotice = (notice) => {
    setSelectedNotice(notice);
    setFormData({ content: notice.content });
    setShowEditModal(true);
  };

  const handleDeleteNotice = async (noticeId) => {
    if (window.confirm('Are you sure you want to delete this notice?')) {
      try {
        const token = localStorage.getItem('authToken');
        const response = await axios.delete(
          `https://api.dmbossbusiness.com/api/v1/admin/notice/${noticeId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );
        
        if (response.data.success) {
          setNotices(notices.filter(notice => notice._id !== noticeId));
          setAlert({
            show: true,
            message: response.data.message || 'Notice deleted successfully!',
            type: 'success'
          });
        } else {
          throw new Error(response.data.message || 'Failed to delete notice');
        }
      } catch (err) {
        setAlert({
          show: true,
          message: err.response?.data?.message || err.message || 'Error deleting notice',
          type: 'danger'
        });
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitLoading(true);
    
    try {
      const token = localStorage.getItem('authToken');
      let response;
      
      if (selectedNotice) {
        // Update existing notice
        response = await axios.put(
          `https://api.dmbossbusiness.com/api/v1/admin/notice/${selectedNotice._id}`,
          { content: formData.content },
          {
            headers: {
              Authorization: `Bearer ${token}`,
              'Content-Type': 'application/json'
            }
          }
        );
      } else {
        // Create new notice
        response = await axios.post(
          'https://api.dmbossbusiness.com/api/v1/admin/notice',
          { content: formData.content },
          {
            headers: {
              Authorization: `Bearer ${token}`,
              'Content-Type': 'application/json'
            }
          }
        );
      }
      
      if (response.data.success) {
        setAlert({
          show: true,
          message: response.data.message || (selectedNotice ? 'Notice updated successfully!' : 'Notice created successfully!'),
          type: 'success'
        });
        
        // Reset form and refresh notices
        setFormData({ content: '' });
        setSelectedNotice(null);
        setShowAddModal(false);
        setShowEditModal(false);
        fetchNotices();
      } else {
        throw new Error(response.data.message || 'Failed to save notice');
      }
    } catch (err) {
      setAlert({
        show: true,
        message: err.response?.data?.message || err.message || 'Error saving notice',
        type: 'danger'
      });
    } finally {
      setSubmitLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  const getPageNumbers = () => {
    const pageNumbers = [];
    const maxVisiblePages = 5;
    
    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i);
      }
    } else {
      pageNumbers.push(1);
      
      let startPage = Math.max(2, currentPage - 1);
      let endPage = Math.min(totalPages - 1, currentPage + 1);
      
      if (currentPage <= 2) {
        endPage = 3;
      }
      
      if (currentPage >= totalPages - 1) {
        startPage = totalPages - 2;
      }
      
      if (startPage > 2) {
        pageNumbers.push('...');
      }
      
      for (let i = startPage; i <= endPage; i++) {
        pageNumbers.push(i);
      }
      
      if (endPage < totalPages - 1) {
        pageNumbers.push('...');
      }
      
      pageNumbers.push(totalPages);
    }
    
    return pageNumbers;
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      {/* Alert Notification */}
      {alert.show && (
        <CAlert 
          color={alert.type} 
          className="position-fixed top-0 end-0 m-3"
          style={{ zIndex: 9999, minWidth: '300px' }}
          dismissible
          onClose={() => setAlert({ show: false, message: '', type: '' })}
        >
          {alert.message}
        </CAlert>
      )}

      <h4>Notices</h4>
      <CCard className='table-container'>
        <CCardHeader className='card-header'>
          <CRow className="align-items-center">
            <CCol md={6} className="d-flex align-items-center">
              <CButton color='info' className='text-white' onClick={() => setShowAddModal(true)}>
                <CIcon icon={cilPlus} className="me-1" /> Add Notice
              </CButton>
            </CCol>
            <CCol md={6} className="text-end">
              <CFormInput
                type="text"
                placeholder="Search notices..."
                style={{maxWidth: '250px'}}
                className="d-inline-block"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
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
                onClick={() => {/* Excel export functionality */}}
              >
                <CIcon icon={cilSpreadsheet}/> Excel
              </CButton>
              <CButton 
                color="secondary" 
                size="sm" 
                className="me-1"
                onClick={() => {/* PDF export functionality */}}
              >
                <CIcon icon={cilDescription}/> PDF
              </CButton>
            </div>
          </div>
          
          <div className="table-responsive">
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
                  <CTableHeaderCell scope="col" width="5%">#</CTableHeaderCell>
                  <CTableHeaderCell scope="col" width="40%" onClick={() => handleSort('content')} className="sortable-header">
                    Content {getSortIcon('content')}
                  </CTableHeaderCell>
                  <CTableHeaderCell scope="col" width="15%" onClick={() => handleSort('createdBy')} className="sortable-header">
                    Created By {getSortIcon('createdBy')}
                  </CTableHeaderCell>
                  <CTableHeaderCell scope="col" width="15%" onClick={() => handleSort('createdAt')} className="sortable-header">
                    Created At {getSortIcon('createdAt')}
                  </CTableHeaderCell>
                  <CTableHeaderCell scope="col" width="15%" onClick={() => handleSort('updatedAt')} className="sortable-header">
                    Updated At {getSortIcon('updatedAt')}
                  </CTableHeaderCell>
                  <CTableHeaderCell scope="col" width="10%">Actions</CTableHeaderCell>
                </CTableRow>
              </CTableHead>
              <CTableBody>
                {currentNotices.map((notice, index) => (
                  <CTableRow key={notice._id}>
                    <CTableHeaderCell scope="row" width="5%">
                      {(currentPage - 1) * itemsPerPage + index + 1}
                    </CTableHeaderCell>
                    <CTableDataCell width="40%">{notice.content}</CTableDataCell>
                    <CTableDataCell width="15%">
                      <CBadge color="info">{notice.createdBy}</CBadge>
                    </CTableDataCell>
                    <CTableDataCell width="15%">{formatDate(notice.createdAt)}</CTableDataCell>
                    <CTableDataCell width="15%">{formatDate(notice.updatedAt)}</CTableDataCell>
                    <CTableDataCell width="10%">
                      <div className="d-flex">
                        <CButton 
                          color="primary" 
                          size="sm" 
                          className="me-2"
                          onClick={() => handleEditNotice(notice)}
                        >
                          <CIcon icon={cilPencil} />
                        </CButton>
                        <CButton 
                          color="danger" 
                          size="sm"
                          onClick={() => handleDeleteNotice(notice._id)}
                        >
                          <CIcon icon={cilTrash} />
                        </CButton>
                      </div>
                    </CTableDataCell>
                  </CTableRow>
                ))}
              </CTableBody>
            </CTable>
          </div>
          
          {/* Pagination */}
          {totalPages > 1 && (
            <CPagination align="end" className="mt-2">
              <CPaginationItem 
                onClick={() => paginate(currentPage - 1)}
                disabled={currentPage === 1}
              >
                Previous
              </CPaginationItem>
              
              {getPageNumbers().map((pageNumber, index) => (
                <CPaginationItem
                  key={index}
                  active={pageNumber === currentPage}
                  onClick={() => typeof pageNumber === 'number' && paginate(pageNumber)}
                  disabled={pageNumber === '...'}
                >
                  {pageNumber}
                </CPaginationItem>
              ))}
              
              <CPaginationItem 
                onClick={() => paginate(currentPage + 1)}
                disabled={currentPage === totalPages}
              >
                Next
              </CPaginationItem>
            </CPagination>
          )}
        </CCardBody>
      </CCard>

      {/* Add/Edit Notice Modal */}
      <CModal 
        visible={showAddModal || showEditModal} 
        onClose={() => {
          setShowAddModal(false);
          setShowEditModal(false);
          setSelectedNotice(null);
          setFormData({ content: '' });
        }}
        size="lg"
      >
        <CModalHeader closeButton>
          <CModalTitle>{selectedNotice ? 'Edit Notice' : 'Add New Notice'}</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <CFormLabel className='fw-bold'>Notice Content</CFormLabel>
              <CFormTextarea
                rows={5}
                name="content"
                value={formData.content}
                onChange={(e) => setFormData({ content: e.target.value })}
                placeholder="Enter notice content"
                required
              />
            </div>
          </form>
        </CModalBody>
        <CModalFooter>
          <CButton 
            color="secondary" 
            onClick={() => {
              setShowAddModal(false);
              setShowEditModal(false);
              setSelectedNotice(null);
              setFormData({ content: '' });
            }}
          >
            Cancel
          </CButton>
          <CButton 
            color="primary" 
            onClick={handleSubmit}
            disabled={submitLoading}
          >
            {submitLoading ? (
              <>
                <CSpinner size="sm" className="me-2" />
                {selectedNotice ? 'Updating...' : 'Creating...'}
              </>
            ) : (
              selectedNotice ? 'Update Notice' : 'Create Notice'
            )}
          </CButton>
        </CModalFooter>
      </CModal>
    </div>
  );
};

export default Notice;