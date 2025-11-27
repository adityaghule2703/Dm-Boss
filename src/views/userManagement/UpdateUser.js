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
  CCol,
  CRow,
  CPagination,
  CPaginationItem,
  CButton,
  CForm,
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
  CInputGroup
} from '@coreui/react';
import CIcon from '@coreui/icons-react';
import { cilArrowTop, cilArrowBottom, cilPencil } from '@coreui/icons';

// Update User Component
const UpdateUser = ({ user, onClose, onUpdate }) => {
  const [formData, setFormData] = useState({
    name: user.username,
    mobile: user.mobileNo,
    wallet: user.points,
    active: user.status === 'Active' ? '1' : '0',
    verify: user.verify,
    transfer_points_status: user.transfer_points_status,
    paytm: user.paytm
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const authToken = localStorage.getItem('authToken');
      if (!authToken) {
        setError('Authentication token not found. Please login again.');
        return;
      }

      const response = await fetch(`https://api.dmbossbusiness.com/api/v1/admin/users/${user._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (data.success) {
        onUpdate();
        onClose();
      } else {
        setError(data.message || 'Failed to update user');
      }
    } catch (err) {
      setError(err.message || 'Failed to update user. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <CModal visible={true} onClose={onClose} size="lg">
      <CModalHeader closeButton>
        <CModalTitle>Update User</CModalTitle>
      </CModalHeader>
      <form onSubmit={handleSubmit}>
        <CModalBody>
          {error && (
            <CAlert color="danger" className="mb-3">
              {error}
            </CAlert>
          )}
          
          <div className="row">
            <div className="col-md-6 mb-3">
              <CFormInput
                label="Username"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="col-md-6 mb-3">
              <CFormInput
                label="Mobile"
                name="mobile"
                value={formData.mobile}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="col-md-6 mb-3">
              <CFormInput
                type="number"
                label="Points"
                name="wallet"
                value={formData.wallet}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="col-md-6 mb-3">
              <CFormSelect
                label="Status"
                name="active"
                value={formData.active}
                onChange={handleInputChange}
              >
                <option value="1">Active</option>
                <option value="0">Inactive</option>
              </CFormSelect>
            </div>
            <div className="col-md-6 mb-3">
              <CFormSelect
                label="Verification"
                name="verify"
                value={formData.verify}
                onChange={handleInputChange}
              >
                <option value="1">Verified</option>
                <option value="0">Not Verified</option>
              </CFormSelect>
            </div>
            <div className="col-md-6 mb-3">
              <CFormSelect
                label="Transfer Points"
                name="transfer_points_status"
                value={formData.transfer_points_status}
                onChange={handleInputChange}
              >
                <option value="1">Enabled</option>
                <option value="0">Disabled</option>
              </CFormSelect>
            </div>
            <div className="col-md-6 mb-3">
              <CFormSelect
                label="PayTM"
                name="paytm"
                value={formData.paytm}
                onChange={handleInputChange}
              >
                <option value="1">Linked</option>
                <option value="0">Not Linked</option>
              </CFormSelect>
            </div>
          </div>
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={onClose}>
            Cancel
          </CButton>
          <CButton type="submit" color="primary" disabled={loading}>
            {loading ? <CSpinner size="sm" /> : 'Update User'}
          </CButton>
        </CModalFooter>
      </form>
    </CModal>
  );
};

// Main User Management Component
const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' });
  const [searchTerm, setSearchTerm] = useState('');
  const [viewModal, setViewModal] = useState(false);
  const [updateModal, setUpdateModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // Fetch users from API
  const fetchUsers = async (page = 1) => {
    try {
      setLoading(true);
      setError('');
      
      const authToken = localStorage.getItem('authToken');
      if (!authToken) {
        setError('Authentication token not found. Please login again.');
        setLoading(false);
        return;
      }

      const response = await fetch(`https://api.dmbossbusiness.com/api/v1/admin/users?page=${page}`, {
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
        // Transform API data to match our table structure
        const transformedUsers = data.data.map((user, index) => ({
          id: (page - 1) * 10 + index + 1, // Generate sequential ID
          _id: user._id,
          username: user.name || 'N/A',
          mobileNo: user.mobile || 'N/A',
          points: user.wallet || 0,
          registrationDate: new Date(user.created_at).toLocaleDateString(),
          status: user.active === 1 ? 'Active' : 'Inactive',
          verify: user.verify,
          transfer_points_status: user.transfer_points_status,
          paytm: user.paytm,
          created_at: user.created_at,
          updated_at: user.updated_at
        }));

        setUsers(transformedUsers);
        setTotalPages(Math.ceil(data.count / 10)); // Assuming 10 items per page
      } else {
        setError(data.message || 'Failed to fetch users');
      }
    } catch (err) {
      console.error('Error fetching users:', err);
      setError(err.message || 'Failed to fetch users. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers(currentPage);
  }, [currentPage]);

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
    user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.mobileNo.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Get status badge color
  const getStatusBadge = (status) => {
    switch(status) {
      case 'Active':
        return 'success';
      case 'Suspended':
        return 'danger';
      case 'Inactive':
        return 'warning';
      default:
        return 'secondary';
    }
  };

  // Handle view user details
  const handleViewUser = (user) => {
    setSelectedUser(user);
    setViewModal(true);
  };

  // Handle update user
  const handleUpdateUser = (user) => {
    setSelectedUser(user);
    setUpdateModal(true);
  };

  // Handle user update success
  const handleUserUpdated = () => {
    fetchUsers(currentPage); // Refresh the user list
  };

  // Handle pagination
  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  // Handle search
  const handleSearch = () => {
    // Search is already handled by the filteredUsers array
  };

  // Handle clear search
  const handleClearSearch = () => {
    setSearchTerm('');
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
      <h5 className="mb-3">User Management</h5>
      
      {error && (
        <CAlert color="danger" className="mb-3">
          {error}
        </CAlert>
      )}

      <CCard className='table-container'>
        <CCardHeader className="card-header">
          <CRow className="align-items-center">
            <CCol md={12} className="search-container d-flex justify-content-start align-items-center gap-2">
              <CFormInput
                type="text"
                placeholder="Search name/mobile"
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
                <CTableHeaderCell scope="col" onClick={() => handleSort('username')} className="sortable-header">
                  Username {getSortIcon('username')}
                </CTableHeaderCell>
                <CTableHeaderCell scope="col" onClick={() => handleSort('mobileNo')} className="sortable-header">
                  User Mobile {getSortIcon('mobileNo')}
                </CTableHeaderCell>
                <CTableHeaderCell scope="col" onClick={() => handleSort('points')} className="sortable-header">
                  Points {getSortIcon('points')}
                </CTableHeaderCell>
                <CTableHeaderCell scope="col" onClick={() => handleSort('registrationDate')} className="sortable-header">
                  Registration Date {getSortIcon('registrationDate')}
                </CTableHeaderCell>
                <CTableHeaderCell scope="col" onClick={() => handleSort('status')} className="sortable-header">
                  Status {getSortIcon('status')}
                </CTableHeaderCell>
                <CTableHeaderCell scope="col">
                  Actions
                </CTableHeaderCell>
              </CTableRow>
            </CTableHead>
            <CTableBody>
              {filteredUsers.length > 0 ? (
                filteredUsers.map((user) => (
                  <CTableRow key={user._id}>
                    <CTableHeaderCell scope="row">{user.id}</CTableHeaderCell>
                    <CTableDataCell>{user.username}</CTableDataCell>
                    <CTableDataCell>{user.mobileNo}</CTableDataCell>
                    <CTableDataCell>{user.points}</CTableDataCell>
                    <CTableDataCell>{user.registrationDate}</CTableDataCell>
                    <CTableDataCell>
                      <CBadge color={getStatusBadge(user.status)}>
                        {user.status}
                      </CBadge>
                    </CTableDataCell>
                    <CTableDataCell>
                      <div className="d-flex gap-2">
                        <CButton
                          size="sm"
                          color="info"
                          onClick={() => handleViewUser(user)}
                        >
                          <i className="fas fa-eye view-icon"></i>
                        </CButton>
                        <CButton
                          size="sm"
                          color="warning"
                          onClick={() => handleUpdateUser(user)}
                        >
                          <CIcon icon={cilPencil} />
                        </CButton>
                      </div>
                    </CTableDataCell>
                  </CTableRow>
                ))
              ) : (
                <CTableRow>
                  <CTableDataCell colSpan="7" className="text-center">
                    No users found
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

      {/* View User Modal */}
      <CModal visible={viewModal} onClose={() => setViewModal(false)} size="lg">
        <CModalHeader closeButton>
          <CModalTitle>User Details</CModalTitle>
        </CModalHeader>
        <CModalBody>
          {selectedUser && (
            <div className="row">
              <div className="col-md-6">
                <p><strong>Username:</strong> {selectedUser.username}</p>
                <p><strong>Mobile:</strong> {selectedUser.mobileNo}</p>
                <p><strong>Points:</strong> {selectedUser.points}</p>
                <p><strong>Registration Date:</strong> {selectedUser.registrationDate}</p>
              </div>
              <div className="col-md-6">
                <p><strong>Status:</strong>
                  <CBadge color={getStatusBadge(selectedUser.status)} className="ms-2">
                    {selectedUser.status}
                  </CBadge>
                </p>
                <p><strong>Verification:</strong> {selectedUser.verify === "1" ? 'Verified' : 'Not Verified'}</p>
                <p><strong>Transfer Points:</strong> {selectedUser.transfer_points_status === "1" ? 'Enabled' : 'Disabled'}</p>
                <p><strong>PayTM:</strong> {selectedUser.paytm === "1" ? 'Linked' : 'Not Linked'}</p>
                <p><strong>User ID:</strong> {selectedUser._id}</p>
                <p><strong>Created At:</strong> {new Date(selectedUser.created_at).toLocaleString()}</p>
                {selectedUser.updated_at && (
                  <p><strong>Updated At:</strong> {new Date(selectedUser.updated_at).toLocaleString()}</p>
                )}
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

      {/* Update User Modal */}
      {updateModal && selectedUser && (
        <UpdateUser 
          user={selectedUser} 
          onClose={() => setUpdateModal(false)} 
          onUpdate={handleUserUpdated}
        />
      )}

      <style jsx>{`
        .search-container {
          padding: 0.5rem 0;
        }
      `}</style>
    </div>
  );
};

export default UserManagement;