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
  CCol,
  CRow,
  CPagination,
  CPaginationItem,
  CButton,
  CFormInput,
  CBadge,
  CModal,
  CModalHeader,
  CModalTitle,
  CModalBody,
  CModalFooter,
  CAlert,
  CSpinner,
  CFormSelect,
  CForm,
  CFormLabel,
  CImage,
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem
} from '@coreui/react';
import CIcon from '@coreui/icons-react';
import { cilArrowTop, cilArrowBottom, cilPencil, cilTrash, cilPlus, cilMagnifyingGlass, cilSettings } from '@coreui/icons';
import config from '../../config';

// QR Code Table Component
const SetORCodeForm = () => {
  const [qrCodes, setQrCodes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' });
  const [searchTerm, setSearchTerm] = useState('');
  const [viewModal, setViewModal] = useState(false);
  const [editModal, setEditModal] = useState(false);
  const [selectedQrCode, setSelectedQrCode] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [showFormModal, setShowFormModal] = useState(false);
  const [depositMethod, setDepositMethod] = useState('');
  const [loadingMethod, setLoadingMethod] = useState(false);

  useEffect(() => {
    fetchQrCodes(currentPage);
    fetchActiveDepositMethod();
  }, [currentPage]);

  // Fetch active deposit method from API
  const fetchActiveDepositMethod = async () => {
    try {
      setLoadingMethod(true);
      const authToken = localStorage.getItem('authToken');
      if (!authToken) {
        return;
      }

      const response = await fetch(`${config.baseURL}/admin/deposit-visibility/active`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      if (data.success) {
        // Access method directly from the response object
        setDepositMethod(data.method || '');
        console.log(data);
        
      }
    } catch (err) {
      console.error('Error fetching active deposit method:', err);
    } finally {
      setLoadingMethod(false);
    }
  };

  const getDepositMethodDisplayName = (method) => {
    switch(method) {
      case 'MANUAL':
        return 'MANUAL';
      case 'Norapay':
        return 'Norapay';
      case 'Finixpay':
        return 'Finixpay';
      case 'Safeppay':
        return 'Safeppay';
      case 'LGpay':
        return 'LGpay';
      default:
        return method;
    }
  };

  // Update deposit method
  const updateDepositMethod = async (method) => {
    try {
      setLoadingMethod(true);
      const authToken = localStorage.getItem('authToken');
      if (!authToken) {
        setError('Authentication token not found. Please login again.');
        return;
      }

      const response = await fetch(`${config.baseURL}/admin/deposit-visibility/active`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify({ method })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      if (data.success) {
        setDepositMethod(method);
        console.log(data);
        
        setSuccess(`Deposit method updated to ${method} successfully`);
        setTimeout(() => setSuccess(''), 3000);
      } else {
        setError(data.message || 'Failed to update deposit method');
      }
    } catch (err) {
      console.error('Error updating deposit method:', err);
      setError(err.message || 'Failed to update deposit method. Please try again.');
    } finally {
      setLoadingMethod(false);
    }
  };

  // Fetch QR codes from API
  const fetchQrCodes = async (page = 1) => {
    try {
      setLoading(true);
      setError('');
      
      const authToken = localStorage.getItem('authToken');
      if (!authToken) {
        setError('Authentication token not found. Please login again.');
        setLoading(false);
        return;
      }

      const response = await fetch(`${config.baseURL}/admin/qr?page=${page}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        }
      });

      if (!response.ok) {
        // Check if it's a 404 error and try the old endpoint
        if (response.status === 404) {
          return fetchOldEndpoint(page);
        }
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      if (data.success) {
        processQrCodeData(data, page);
      } else {
        setError(data.message || 'Failed to fetch QR codes');
      }
    } catch (err) {
      console.error('Error fetching QR codes:', err);
      setError(err.message || 'Failed to fetch QR codes. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  // Try the old endpoint if new one returns 404
  const fetchOldEndpoint = async (page = 1) => {
    try {
      const authToken = localStorage.getItem('authToken');
      const response = await fetch(`${config.baseURL}/admin/qr?page=${page}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      if (data.success) {
        processQrCodeData(data, page);
      } else {
        setError(data.message || 'Failed to fetch QR codes');
      }
    } catch (err) {
      console.error('Error fetching QR codes from old endpoint:', err);
      setError(err.message || 'Failed to fetch QR codes. Please try again.');
    }
  };

  // Process QR code data from API response
  const processQrCodeData = (data, page) => {
    const items = data.data.items || data.data;
    const total = data.data.total || items.length;
    const limit = data.data.limit || 10;

    const transformedQrCodes = items.map((qrCode, index) => ({
      id: (page - 1) * limit + index + 1,
      _id: qrCode._id,
      upiId: qrCode.upi_id || qrCode.upiId || 'N/A',
      qrImage: qrCode.qr_image || qrCode.qrImage || 'N/A',
      isActive: qrCode.is_active === "1" || qrCode.isActive === "1" ? 'Active' : 'Inactive',
      note: qrCode.note || 'N/A',
      createdAt: qrCode.createdAt ? new Date(qrCode.createdAt).toLocaleDateString() : 'N/A',
      updatedAt: qrCode.updatedAt ? new Date(qrCode.updatedAt).toLocaleDateString() : 'N/A'
    }));

    setQrCodes(transformedQrCodes);
    setTotalPages(Math.ceil(total / limit));
  };

  // Handle sorting
  const handleSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });

    const sortedQrCodes = [...qrCodes].sort((a, b) => {
      if (a[key] < b[key]) {
        return direction === 'ascending' ? -1 : 1;
      }
      if (a[key] > b[key]) {
        return direction === 'ascending' ? 1 : -1;
      }
      return 0;
    });

    setQrCodes(sortedQrCodes);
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

  // Filter QR codes based on search term
  const filteredQrCodes = qrCodes.filter(qrCode =>
    qrCode.upiId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    qrCode.note.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Get status badge color
  const getStatusBadge = (status) => {
    switch(status) {
      case 'Active':
        return 'success';
      case 'Inactive':
        return 'danger';
      default:
        return 'secondary';
    }
  };

  // Handle view QR code details
  const handleViewQrCode = (qrCode) => {
    setSelectedQrCode(qrCode);
    setViewModal(true);
  };

  // Handle edit QR code
  const handleEditQrCode = (qrCode) => {
    setSelectedQrCode(qrCode);
    setEditModal(true);
  };

  // Handle update QR code with fallback to old endpoint
  const handleUpdateQrCode = async (updatedData) => {
    try {
      const authToken = localStorage.getItem('authToken');
      if (!authToken) {
        setError('Authentication token not found. Please login again.');
        return false;
      }

      // If QR image is being updated, use FormData
      if (updatedData.qrImage instanceof File) {
        const formDataToSend = new FormData();
        formDataToSend.append('upi_id', updatedData.upiId);
        formDataToSend.append('note', updatedData.note || '');
        formDataToSend.append('is_active', updatedData.isActive === 'Active' ? '1' : '0');
        formDataToSend.append('fileToUpload', updatedData.qrImage);

        // Try new endpoint first
        let response = await fetch(`${config.baseURL}/admin/qr/${updatedData._id}`, {
          method: 'PUT',
          headers: {
            'Authorization': `Bearer ${authToken}`
          },
          body: formDataToSend
        });

        // If 404, try old endpoint
        if (response.status === 404) {
          response = await fetch(`${config.baseURL}/admin/qr/${updatedData._id}`, {
            method: 'PUT',
            headers: {
              'Authorization': `Bearer ${authToken}`
            },
            body: formDataToSend
          });
        }

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        if (data.success) {
          setEditModal(false);
          fetchQrCodes(currentPage);
          setSuccess('QR code updated successfully');
          setTimeout(() => setSuccess(''), 3000);
          return true;
        } else {
          setError(data.message || 'Failed to update QR code');
          return false;
        }
      } else {
        // If no image update, use JSON
        // Try new endpoint first
        let response = await fetch(`${config.baseURL}/admin/qr/${updatedData._id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${authToken}`
          },
          body: JSON.stringify({
            upi_id: updatedData.upiId,
            note: updatedData.note,
            is_active: updatedData.isActive === 'Active' ? '1' : '0'
          })
        });

        // If 404, try old endpoint
        if (response.status === 404) {
          response = await fetch(`${config.baseURL}/admin/qr/${updatedData._id}`, {
            method: 'PUT',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${authToken}`
            },
            body: JSON.stringify({
              upi_id: updatedData.upiId,
              note: updatedData.note,
              is_active: updatedData.isActive === 'Active' ? '1' : '0'
            })
          });
        }

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        if (data.success) {
          setEditModal(false);
          fetchQrCodes(currentPage);
          setSuccess('QR code updated successfully');
          setTimeout(() => setSuccess(''), 3000);
          return true;
        } else {
          setError(data.message || 'Failed to update QR code');
          return false;
        }
      }
    } catch (err) {
      console.error('Update error:', err);
      setError(err.message || 'Failed to update QR code. Please try again.');
      return false;
    }
  };

  // Handle delete QR code with fallback to old endpoint
  const handleDeleteQrCode = async (qrCodeId) => {
    if (!window.confirm('Are you sure you want to delete this QR code?')) {
      return;
    }

    try {
      const authToken = localStorage.getItem('authToken');
      if (!authToken) {
        setError('Authentication token not found. Please login again.');
        return;
      }

      // Try new endpoint first
      let response = await fetch(`${config.baseURL}/admin/qr/${qrCodeId}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        }
      });

      // If 404, try old endpoint
      if (response.status === 404) {
        response = await fetch(`${config.baseURL}/admin/qr/${qrCodeId}`, {
          method: 'DELETE',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${authToken}`
          }
        });
      }

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      if (data.success) {
        fetchQrCodes(currentPage);
        setSuccess('QR code deleted successfully');
        setTimeout(() => setSuccess(''), 3000);
      } else {
        setError(data.message || 'Failed to delete QR code');
      }
    } catch (err) {
      console.error('Delete error:', err);
      setError(err.message || 'Failed to delete QR code. Please try again.');
    }
  };

  // Handle toggle QR code status with fallback to old endpoint
  const handleToggleStatus = async (qrCode) => {
    try {
      const authToken = localStorage.getItem('authToken');
      if (!authToken) {
        setError('Authentication token not found. Please login again.');
        return;
      }

      // Try new endpoint first
      let response = await fetch(`${config.baseURL}/admin/qr/${qrCode._id}/active`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify({
          is_active: qrCode.isActive === 'Active' ? '0' : '1'
        })
      });

      // If 404, try old endpoint
      if (response.status === 404) {
        response = await fetch(`${config.baseURL}/admin/qr/${qrCode._id}/active`, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${authToken}`
          },
          body: JSON.stringify({
            is_active: qrCode.isActive === 'Active' ? '0' : '1'
          })
        });
      }

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      if (data.success) {
        fetchQrCodes(currentPage);
        setSuccess('QR code status updated successfully');
        setTimeout(() => setSuccess(''), 3000);
      } else {
        setError(data.message || 'Failed to update QR code status');
      }
    } catch (err) {
      console.error('Status toggle error:', err);
      setError(err.message || 'Failed to update QR code status. Please try again.');
    }
  };

  // Handle pagination
  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  // Handle search
  const handleSearch = () => {
    // Search is already handled by the filteredQrCodes array
  };

  // Handle clear search
  const handleClearSearch = () => {
    setSearchTerm('');
  };

  // Toggle form modal visibility
  const toggleFormModal = () => {
    setShowFormModal(!showFormModal);
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
        <CSpinner color="primary" />
      </div>
    );
  }

  return (
    <div>
      
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5>QR Code Management</h5>
        <div className="d-flex align-items-center gap-2">
          <CDropdown>
            <CDropdownToggle color="secondary" disabled={loadingMethod}>
              {loadingMethod ? (
                <CSpinner size="sm" />
              ) : (
                <>
                  <CIcon icon={cilSettings} className="me-2" />
                  {getDepositMethodDisplayName(depositMethod) || 'Select Method'}
                </>
              )}
            </CDropdownToggle>
            <CDropdownMenu>
              <CDropdownItem 
                onClick={() => updateDepositMethod('MANUAL')}
                active={depositMethod === 'MANUAL'}
              >
                MANUAL
              </CDropdownItem>
              <CDropdownItem 
                onClick={() => updateDepositMethod('Norapay')}
                active={depositMethod === 'Norapay'}
              >
                Norapay
              </CDropdownItem>
              <CDropdownItem 
                onClick={() => updateDepositMethod('Finixpay')}
                active={depositMethod === 'Finixpay'}
              >
                Finixpay
              </CDropdownItem>
              <CDropdownItem 
                onClick={() => updateDepositMethod('Safeppay')}
                active={depositMethod === 'Safeppay'}
              >
                Safeppay
              </CDropdownItem>
              <CDropdownItem 
                onClick={() => updateDepositMethod('LGpay')}
                active={depositMethod === 'LGpay'}
              >
                LGpay
              </CDropdownItem>
            </CDropdownMenu>
          </CDropdown>
          <CButton color="primary" onClick={toggleFormModal}>
            <CIcon icon={cilPlus} className="me-2" />
            Add QR Code
          </CButton>
        </div>
      </div>
      
      {error && (
        <CAlert color="danger" className="mb-3" onClose={() => setError('')} dismissible>
          {error}
        </CAlert>
      )}
      
      {success && (
        <CAlert color="success" className="mb-3" onClose={() => setSuccess('')} dismissible>
          {success}
        </CAlert>
      )}

      <CCard className='table-container'>
        <CCardHeader className="card-header">
          <CRow className="align-items-center">
            <CCol md={12} className="search-container d-flex justify-content-start align-items-center gap-2">
              <CFormInput
                type="text"
                placeholder="Search UPI ID or note"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ maxWidth: "300px" }}
              />
              <CButton className="bg-info text-white" onClick={handleSearch}>
                Search
              </CButton>
              <CButton className="bg-secondary text-white" onClick={handleClearSearch}>
                Clear
              </CButton>
            </CCol>
          </CRow>
        </CCardHeader>
        
        <CCardBody>
          <CTable striped bordered hover responsive className='responsive-table'>
            <CTableHead>
              <CTableRow>
                <CTableHeaderCell scope="col" onClick={() => handleSort('id')} className="sortable-header">
                  # {getSortIcon('id')}
                </CTableHeaderCell>
                <CTableHeaderCell scope="col" onClick={() => handleSort('upiId')} className="sortable-header">
                  UPI ID {getSortIcon('upiId')}
                </CTableHeaderCell>
                <CTableHeaderCell scope="col" onClick={() => handleSort('note')} className="sortable-header">
                  Note {getSortIcon('note')}
                </CTableHeaderCell>
                <CTableHeaderCell scope="col" onClick={() => handleSort('isActive')} className="sortable-header">
                  Status {getSortIcon('isActive')}
                </CTableHeaderCell>
                <CTableHeaderCell scope="col" onClick={() => handleSort('createdAt')} className="sortable-header">
                  Created Date {getSortIcon('createdAt')}
                </CTableHeaderCell>
                <CTableHeaderCell scope="col">
                  Actions
                </CTableHeaderCell>
              </CTableRow>
            </CTableHead>
            <CTableBody>
              {filteredQrCodes.length > 0 ? (
                filteredQrCodes.map((qrCode) => (
                  <CTableRow key={qrCode._id}>
                    <CTableHeaderCell scope="row">{qrCode.id}</CTableHeaderCell>
                    <CTableDataCell>{qrCode.upiId}</CTableDataCell>
                    <CTableDataCell>{qrCode.note}</CTableDataCell>
                    <CTableDataCell>
                      <CBadge 
                        color={getStatusBadge(qrCode.isActive)} 
                        className="cursor-pointer"
                        onClick={() => handleToggleStatus(qrCode)}
                        title="Click to toggle status"
                      >
                        {qrCode.isActive}
                      </CBadge>
                    </CTableDataCell>
                    <CTableDataCell>{qrCode.createdAt}</CTableDataCell>
                    <CTableDataCell>
                      <div className="d-flex gap-2">
                        <span
                          className="text-primary cursor-pointer"
                          onClick={() => handleViewQrCode(qrCode)}
                          title="View QR Code"
                        >
                          <CIcon icon={cilMagnifyingGlass} />
                        </span>
                        <span
                          className="text-warning cursor-pointer"
                          onClick={() => handleEditQrCode(qrCode)}
                          title="Edit QR Code"
                        >
                          <CIcon icon={cilPencil} />
                        </span>
                        <span
                          className="text-danger cursor-pointer"
                          onClick={() => handleDeleteQrCode(qrCode._id)}
                          title="Delete QR Code"
                        >
                          <CIcon icon={cilTrash} />
                        </span>
                      </div>
                    </CTableDataCell>
                  </CTableRow>
                ))
              ) : (
                <CTableRow>
                  <CTableDataCell colSpan="6" className="text-center">
                    No QR codes found
                  </CTableDataCell>
                </CTableRow>
              )}
            </CTableBody>
          </CTable>
          
          {totalPages > 1 && (
            <CPagination align="end" className="mt-3">
              <CPaginationItem 
                disabled={currentPage === 1} 
                onClick={() => handlePageChange(currentPage - 1)}
              >
                Previous
              </CPaginationItem>
              
              {[...Array(totalPages)].map((_, index) => (
                <CPaginationItem
                  key={index + 1}
                  active={currentPage === index + 1}
                  onClick={() => handlePageChange(index + 1)}
                >
                  {index + 1}
                </CPaginationItem>
              ))}
              
              <CPaginationItem 
                disabled={currentPage === totalPages} 
                onClick={() => handlePageChange(currentPage + 1)}
              >
                Next
              </CPaginationItem>
            </CPagination>
          )}
        </CCardBody>
      </CCard>

      {/* View QR Code Modal */}
      <CModal visible={viewModal} onClose={() => setViewModal(false)} size="lg">
        <CModalHeader closeButton>
          <CModalTitle>QR Code Details</CModalTitle>
        </CModalHeader>
        <CModalBody>
          {selectedQrCode && (
            <div className="row">
              <div className="col-md-6">
                <p><strong>UPI ID:</strong> {selectedQrCode.upiId}</p>
                <p><strong>Note:</strong> {selectedQrCode.note}</p>
                <p><strong>Status:</strong>
                  <CBadge color={getStatusBadge(selectedQrCode.isActive)} className="ms-2">
                    {selectedQrCode.isActive}
                  </CBadge>
                </p>
                <p><strong>Created Date:</strong> {selectedQrCode.createdAt}</p>
                <p><strong>Updated Date:</strong> {selectedQrCode.updatedAt}</p>
                {/*<p><strong>ID:</strong> {selectedQrCode._id}</p>*/}
              </div>
              <div className="col-md-6">
                <p><strong>QR Code:</strong></p>
                <CImage
                  src={`${config.baseURL}${selectedQrCode.qrImage}`}
                  alt="QR Code"
                  className="img-fluid"
                  style={{ maxHeight: '200px' }}
                />
              </div>
            </div>
          )}
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={() => setViewModal(false)}>
            Close
          </CButton>
        </CModalFooter>
      </CModal>

      {/* Edit QR Code Modal */}
      <CModal visible={editModal} onClose={() => setEditModal(false)} size="lg">
        <CModalHeader closeButton>
          <CModalTitle>Edit QR Code</CModalTitle>
        </CModalHeader>
        <CModalBody>
          {selectedQrCode && (
            <EditQRCodeForm 
              qrCode={selectedQrCode}
              onUpdate={handleUpdateQrCode}
              onCancel={() => setEditModal(false)}
            />
          )}
        </CModalBody>
      </CModal>

      {/* Add QR Code Modal */}
      <CModal visible={showFormModal} onClose={() => setShowFormModal(false)} size="lg">
        <CModalHeader closeButton>
          <CModalTitle>Add New QR Code</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <SetQRCodeForm 
            onSuccess={() => {
              fetchQrCodes(currentPage);
              setShowFormModal(false);
            }} 
            onCancel={() => setShowFormModal(false)}
          />
        </CModalBody>
      </CModal>

      <style>{`
        .search-container {
          padding: 0.5rem 0;
        }
        .cursor-pointer {
          cursor: pointer;
        }
        .cursor-pointer:hover {
          opacity: 0.7;
        }
      `}</style>
    </div>
  );
};

// Edit QR Code Form Component
const EditQRCodeForm = ({ qrCode, onUpdate, onCancel }) => {
  const [formData, setFormData] = useState({
    _id: qrCode._id,
    upiId: qrCode.upiId,
    note: qrCode.note,
    isActive: qrCode.isActive,
    qrImage: null
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [previewImage, setPreviewImage] = useState(null);
  const [currentImage, setCurrentImage] = useState(qrCode.qrImage);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    
    // Clear message when user starts typing
    if (message.text) {
      setMessage({ type: '', text: '' });
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({ ...formData, qrImage: file });
      setPreviewImage(URL.createObjectURL(file));
      
      // Clear message when user selects an image
      if (message.text) {
        setMessage({ type: '', text: '' });
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      const success = await onUpdate(formData);
      if (success) {
        setMessage({ type: 'success', text: 'QR Code updated successfully!' });
      }
    } catch (error) {
      setMessage({ type: 'danger', text: error.message || 'An error occurred while updating QR code' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {message.text && (
        <CAlert color={message.type} className="mb-3">
          {message.text}
        </CAlert>
      )}
      
      <CForm onSubmit={handleSubmit}>
        {/* UPI ID Field */}
        <CRow className="mb-3">
          <CCol md={12}>
            <CFormLabel className='fw-bold'>UPI ID</CFormLabel>
            <CFormInput
              type="text"
              name="upiId"
              value={formData.upiId}
              onChange={handleChange}
              placeholder="Enter UPI ID"
              required
            />
          </CCol>
        </CRow>

        {/* Note Field */}
        <CRow className="mb-3">
          <CCol md={12}>
            <CFormLabel className='fw-bold'>Note (Optional)</CFormLabel>
            <CFormInput
              type="text"
              name="note"
              value={formData.note}
              onChange={handleChange}
              placeholder="Enter optional note"
            />
          </CCol>
        </CRow>

        {/* Status Field */}
        <CRow className="mb-3">
          <CCol md={12}>
            <CFormLabel className='fw-bold'>Status</CFormLabel>
            <CFormSelect
              name="isActive"
              value={formData.isActive}
              onChange={handleChange}
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </CFormSelect>
          </CCol>
        </CRow>

        {/* QR Image Selection */}
        <CRow className="mb-3">
          <CCol md={12}>
            <CFormLabel className='fw-bold'>Update QR Image (Optional)</CFormLabel>
            
            {/* Current QR Code Image */}
            {currentImage && (
              <div className="mb-3">
                <CFormLabel className='fw-bold'>Current QR Code:</CFormLabel>
                <CImage
                  src={`${config.baseURL}${currentImage}`}
                  alt="Current QR Code"
                  className="img-fluid mb-2"
                  style={{ maxHeight: '150px', display: 'block' }}
                />
              </div>
            )}
            
            {/* New QR Code Upload */}
            <CFormInput
              type="file"
              name="qrImage"
              onChange={handleImageChange}
              accept="image/*"
            />
            
            {/* Preview of new image */}
            {previewImage && (
              <div className="mt-3">
                <CFormLabel className='fw-bold'>New QR Code Preview:</CFormLabel>
                <CImage
                  src={previewImage}
                  alt="New QR Code Preview"
                  className="img-fluid"
                  style={{ maxHeight: '150px', display: 'block' }}
                />
              </div>
            )}
          </CCol>
        </CRow>

        {/* Submit Button */}
        <CRow>
          <CCol className="d-flex justify-content-end gap-2">
            <CButton 
              type="button" 
              color="secondary" 
              onClick={onCancel}
            >
              Cancel
            </CButton>
            <CButton 
              type="submit" 
              color="primary" 
              disabled={loading}
            >
              {loading ? (
                <>
                  <CSpinner size="sm" className="me-2" />
                  Updating...
                </>
              ) : (
                'Update'
              )}
            </CButton>
          </CCol>
        </CRow>
      </CForm>
    </div>
  );
};

// Add QR Code Form Component
const SetQRCodeForm = ({ onSuccess, onCancel }) => {
  const [formData, setFormData] = useState({
    upiId: '',
    qrImage: null,
    note: ''
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [previewImage, setPreviewImage] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    
    // Clear message when user starts typing
    if (message.text) {
      setMessage({ type: '', text: '' });
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({ ...formData, qrImage: file });
      setPreviewImage(URL.createObjectURL(file));
      
      // Clear message when user selects an image
      if (message.text) {
        setMessage({ type: '', text: '' });
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.qrImage) {
      setMessage({ type: 'danger', text: 'Please select a QR image' });
      return;
    }

    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      const authToken = localStorage.getItem('authToken');

      const formDataToSend = new FormData();
      formDataToSend.append('upi_id', formData.upiId);
      formDataToSend.append('fileToUpload', formData.qrImage);
      formDataToSend.append('note', formData.note || '');
      formDataToSend.append('is_active', '1');

      // Try new endpoint first
      let response = await fetch(`${config.baseURL}/admin/qr`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${authToken}`
        },
        body: formDataToSend
      });

      // If 404, try old endpoint
      if (response.status === 404) {
        response = await fetch(`${config.baseURL}/admin/qr`, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${authToken}`
          },
          body: formDataToSend
        });
      }

      const data = await response.json();

      if (response.status === 401) {
        throw new Error('Authentication failed. Please check your auth token.');
      }

      if (!response.ok) {
        throw new Error(data.message || 'Failed to save QR code');
      }

      if (data.success) {
        setMessage({ type: 'success', text: data.message || 'QR Code settings saved successfully!' });
        // Reset form on success
        setFormData({
          upiId: '',
          qrImage: null,
          note: ''
        });
        setPreviewImage(null);
        
        // Call success callback
        if (onSuccess) onSuccess();
      } else {
        setMessage({ type: 'danger', text: data.message || 'Failed to save QR code' });
      }
    } catch (error) {
      console.error('Error saving QR code:', error);
      setMessage({ type: 'danger', text: error.message || 'An error occurred while saving QR code' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {message.text && (
        <CAlert color={message.type} className="mb-3">
          {message.text}
        </CAlert>
      )}
      
      <CForm onSubmit={handleSubmit}>
        {/* UPI ID Field */}
        <CRow className="mb-3">
          <CCol md={12}>
            <CFormLabel className='fw-bold'>UPI ID</CFormLabel>
            <CFormInput
              type="text"
              name="upiId"
              value={formData.upiId}
              onChange={handleChange}
              placeholder="Enter UPI ID"
              required
            />
          </CCol>
        </CRow>

        {/* Note Field */}
        <CRow className="mb-3">
          <CCol md={12}>
            <CFormLabel className='fw-bold'>Note (Optional)</CFormLabel>
            <CFormInput
              type="text"
              name="note"
              value={formData.note}
              onChange={handleChange}
              placeholder="Enter optional note"
            />
          </CCol>
        </CRow>

        {/* QR Image Selection */}
        <CRow className="mb-3">
          <CCol md={12}>
            <CFormLabel className='fw-bold'>Select QR Image</CFormLabel>
            <CFormInput
              type="file"
              name="qrImage"
              onChange={handleImageChange}
              accept="image/*"
              required
            />
            
            {/* Preview of selected image */}
            {previewImage && (
              <div className="mt-3">
                <CFormLabel className='fw-bold'>QR Code Preview:</CFormLabel>
                <CImage
                  src={previewImage}
                  alt="QR Code Preview"
                  className="img-fluid"
                  style={{ maxHeight: '150px', display: 'block' }}
                />
              </div>
            )}
          </CCol>
        </CRow>

        {/* Submit Button */}
        <CRow>
          <CCol className="d-flex justify-content-end gap-2">
            <CButton 
              type="button" 
              color="secondary" 
              onClick={onCancel}
            >
              Cancel
            </CButton>
            <CButton 
              type="submit" 
              color="primary" 
              disabled={loading}
            >
              {loading ? (
                <>
                  <CSpinner size="sm" className="me-2" />
                  Saving...
                </>
              ) : (
                'Submit'
              )}
            </CButton>
          </CCol>
        </CRow>
      </CForm>
    </div>
  );
};

export default SetORCodeForm;