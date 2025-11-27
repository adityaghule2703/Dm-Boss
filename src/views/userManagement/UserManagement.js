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
  CFormLabel
} from '@coreui/react';
import CIcon from '@coreui/icons-react';
import { cilArrowTop, cilArrowBottom, cilPencil, cilTrash, cilPlus, cilLockLocked, cilMinus } from '@coreui/icons';
import { useNavigate } from 'react-router-dom';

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

  const navigate = useNavigate();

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
              <label className="form-label">Username</label>
              <CFormInput
                value={formData.name}
                readOnly
                className="bg-light"
              />
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label">Mobile</label>
              <CFormInput
                value={formData.mobile}
                readOnly
                className="bg-light"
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

// Add Points Modal Component
const AddPointsModal = ({ user, onClose, onPointsAdded, visible }) => {
  const [points, setPoints] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Reset state when modal visibility changes
  useEffect(() => {
    if (visible) {
      // Reset state when modal opens
      setPoints('');
      setLoading(false);
      setError('');
    }
  }, [visible]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!points || isNaN(points) || parseInt(points) <= 0) {
      setError('Please enter a valid points value!');
      return;
    }
    
    setLoading(true);
    setError('');
    
    try {
      const authToken = localStorage.getItem('authToken');
      if (!authToken) {
        setError('Authentication token not found. Please login again.');
        setLoading(false);
        return;
      }

      const response = await fetch(`https://api.dmbossbusiness.com/api/v1/admin/users/${user._id}/add-points`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify({
          points: parseInt(points)
        })
      });

      const data = await response.json();

      if (data.success) {
        // Close the modal immediately and refresh the data
        onPointsAdded();
        onClose();
      } else {
        setError(data.message || 'Failed to add points');
      }
    } catch (err) {
      console.error('Error adding points:', err);
      setError(err.message || 'Failed to add points. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <CModal visible={visible} onClose={onClose}>
      <CModalHeader closeButton>
        <CModalTitle>Add Points to {user.username}</CModalTitle>
      </CModalHeader>
      <form onSubmit={handleSubmit}>
        <CModalBody>
          {error && (
            <CAlert color="danger" className="mb-3">
              {error}
            </CAlert>
          )}
          
          <div className="mb-3">
            <CFormLabel>Current Points: {user.points}</CFormLabel>
            <CFormInput
              type="number"
              value={points}
              onChange={(e) => setPoints(e.target.value)}
              placeholder="Enter points to add"
              min="1"
              required
            />
          </div>
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={onClose}>
            Cancel
          </CButton>
          <CButton type="submit" color="primary" disabled={loading}>
            {loading ? <CSpinner size="sm" /> : 'Add Points'}
          </CButton>
        </CModalFooter>
      </form>
    </CModal>
  );
};

// Reduce Points Modal Component
const ReducePointsModal = ({ user, onClose, onPointsReduced, visible }) => {
  const [points, setPoints] = useState('');
  const [remark, setRemark] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Reset state when modal visibility changes
  useEffect(() => {
    if (visible) {
      setPoints('');
      setRemark('');
      setLoading(false);
      setError('');
    }
  }, [visible]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!points || isNaN(points) || parseInt(points) <= 0) {
      setError('Please enter a valid points value!');
      return;
    }
    
    if (parseInt(points) > user.points) {
      setError(`Cannot deduct more than current balance (${user.points} points)`);
      return;
    }
    
    setLoading(true);
    setError('');
    
    try {
      const authToken = localStorage.getItem('authToken');
      if (!authToken) {
        setError('Authentication token not found. Please login again.');
        setLoading(false);
        return;
      }

      const requestBody = {
        points: parseInt(points)
      };
      
      // Add remark if provided
      if (remark.trim()) {
        requestBody.remark = remark.trim();
      }

      const response = await fetch(`https://api.dmbossbusiness.com/api/v1/admin/users/${user._id}/minus-points`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify(requestBody)
      });

      const data = await response.json();

      if (data.success) {
        // Close the modal immediately and refresh the data
        onPointsReduced();
        onClose();
      } else {
        setError(data.message || 'Failed to reduce points');
      }
    } catch (err) {
      console.error('Error reducing points:', err);
      setError(err.message || 'Failed to reduce points. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <CModal visible={visible} onClose={onClose}>
      <CModalHeader closeButton>
        <CModalTitle>Reduce Points from {user.username}</CModalTitle>
      </CModalHeader>
      <form onSubmit={handleSubmit}>
        <CModalBody>
          {error && (
            <CAlert color="danger" className="mb-3">
              {error}
            </CAlert>
          )}
          
          <div className="mb-3">
            <CFormLabel>Current Points: {user.points}</CFormLabel>
            <CFormInput
              type="number"
              value={points}
              onChange={(e) => setPoints(e.target.value)}
              placeholder="Enter points to deduct"
              min="1"
              max={user.points}
              required
            />
          </div>
          <div className="mb-3">
            <CFormLabel>Remark (Optional)</CFormLabel>
            <CFormInput
              type="text"
              value={remark}
              onChange={(e) => setRemark(e.target.value)}
              placeholder="Enter reason for deduction"
            />
          </div>
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={onClose}>
            Cancel
          </CButton>
          <CButton type="submit" color="danger" disabled={loading}>
            {loading ? <CSpinner size="sm" /> : 'Reduce Points'}
          </CButton>
        </CModalFooter>
      </form>
    </CModal>
  );
};

// Change Password Modal Component
const ChangePasswordModal = ({ user, onClose, visible }) => {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Reset state when modal visibility changes
  useEffect(() => {
    if (visible) {
      setNewPassword('');
      setConfirmPassword('');
      setLoading(false);
      setError('');
      setSuccess('');
    }
  }, [visible]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!newPassword) {
      setError('Please enter a new password!');
      return;
    }
    
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match!');
      return;
    }
    
    setLoading(true);
    setError('');
    setSuccess('');
    
    try {
      const authToken = localStorage.getItem('authToken');
      if (!authToken) {
        setError('Authentication token not found. Please login again.');
        setLoading(false);
        return;
      }

      const response = await fetch(`https://api.dmbossbusiness.com/api/v1/admin/users/${user._id}/change-password`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify({
          newPassword: newPassword
        })
      });

      const data = await response.json();

      if (data.success) {
        setSuccess('Password changed successfully!');
        setTimeout(() => {
          onClose();
        }, 1500);
      } else {
        setError(data.message || 'Failed to change password');
      }
    } catch (err) {
      console.error('Error changing password:', err);
      setError(err.message || 'Failed to change password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <CModal visible={visible} onClose={onClose}>
      <CModalHeader closeButton>
        <CModalTitle>Change Password for {user.username}</CModalTitle>
      </CModalHeader>
      <form onSubmit={handleSubmit}>
        <CModalBody>
          {error && (
            <CAlert color="danger" className="mb-3">
              {error}
            </CAlert>
          )}
          {success && (
            <CAlert color="success" className="mb-3">
              {success}
            </CAlert>
          )}
          
          <div className="mb-3">
            <CFormLabel>New Password</CFormLabel>
            <CFormInput
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Enter new password"
              required
            />
          </div>
          <div className="mb-3">
            <CFormLabel>Confirm Password</CFormLabel>
            <CFormInput
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm new password"
              required
            />
          </div>
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={onClose}>
            Cancel
          </CButton>
          <CButton type="submit" color="primary" disabled={loading}>
            {loading ? <CSpinner size="sm" /> : 'Change Password'}
          </CButton>
        </CModalFooter>
      </form>
    </CModal>
  );
};

// Status Toggle Confirmation Modal
const StatusToggleModal = ({ visible, user, onClose, onConfirm }) => {
  return (
    <CModal visible={visible} onClose={onClose}>
      <CModalHeader closeButton>
        <CModalTitle>Confirm Status Change</CModalTitle>
      </CModalHeader>
      <CModalBody>
        <p>Are you sure you want to change the status of <strong>{user?.username}</strong> from <strong>{user?.status}</strong> to <strong>{user?.status === 'Active' ? 'Inactive' : 'Active'}</strong>?</p>
      </CModalBody>
      <CModalFooter>
        <CButton color="secondary" onClick={onClose}>
          Cancel
        </CButton>
        <CButton color="primary" onClick={onConfirm}>
          Confirm
        </CButton>
      </CModalFooter>
    </CModal>
  );
};

// Main User Management Component
const UserManagement = () => {
  const [allUsers, setAllUsers] = useState([]); // All users from API
  const [currentPageUsers, setCurrentPageUsers] = useState([]); // Users for current page
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'created_at', direction: 'descending' });
  const [searchTerm, setSearchTerm] = useState('');
  const [viewModal, setViewModal] = useState(false);
  const [updateModal, setUpdateModal] = useState(false);
  const [addPointsModal, setAddPointsModal] = useState(false);
  const [reducePointsModal, setReducePointsModal] = useState(false);
  const [changePasswordModal, setChangePasswordModal] = useState(false);
  const [statusToggleModal, setStatusToggleModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [statusUpdating, setStatusUpdating] = useState({});

  // Constants
  const ITEMS_PER_PAGE = 10;

  // Fetch users from API
  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError('');
      
      const authToken = localStorage.getItem('authToken');
      if (!authToken) {
        setError('Authentication token not found. Please login again.');
        setLoading(false);
        return;
      }

      const response = await fetch(`https://api.dmbossbusiness.com/api/v1/admin/users`, {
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
          id: index + 1, // Generate sequential ID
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

        // Sort by creation date in descending order (newest first)
        const sortedUsers = transformedUsers.sort((a, b) => 
          new Date(b.created_at) - new Date(a.created_at)
        );
        
        setAllUsers(sortedUsers);
        setTotalPages(Math.ceil(sortedUsers.length / ITEMS_PER_PAGE));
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
    fetchUsers();
  }, []);

  // Update current page users when page or allUsers changes
  useEffect(() => {
    const filteredUsers = allUsers.filter(user =>
      user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.mobileNo.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    const usersForCurrentPage = filteredUsers.slice(startIndex, endIndex);
    
    setCurrentPageUsers(usersForCurrentPage);
    setTotalPages(Math.ceil(filteredUsers.length / ITEMS_PER_PAGE));
  }, [allUsers, currentPage, searchTerm]);

  // Handle sorting
  const handleSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });

    const sortedUsers = [...allUsers].sort((a, b) => {
      if (a[key] < b[key]) {
        return direction === 'ascending' ? -1 : 1;
      }
      if (a[key] > b[key]) {
        return direction === 'ascending' ? 1 : -1;
      }
      return 0;
    });

    setAllUsers(sortedUsers);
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

  // Handle toggle user status
  const handleToggleStatus = async (userId, currentStatus) => {
    try {
      setStatusUpdating(prev => ({ ...prev, [userId]: true }));
      
      const authToken = localStorage.getItem('authToken');
      if (!authToken) {
        setError('Authentication token not found. Please login again.');
        return;
      }

      const response = await fetch(`https://api.dmbossbusiness.com/api/v1/admin/users/${userId}/toggle-status`, {
        method: 'PATCH',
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
        // Update the user status in the local state
        setAllUsers(prevUsers => 
          prevUsers.map(user => 
            user._id === userId 
              ? { ...user, status: user.status === 'Active' ? 'Inactive' : 'Active' } 
              : user
          )
        );
        setError('');
      } else {
        setError(data.message || 'Failed to toggle user status');
      }
    } catch (err) {
      console.error('Error toggling user status:', err);
      setError(err.message || 'Failed to toggle user status. Please try again.');
    } finally {
      setStatusUpdating(prev => ({ ...prev, [userId]: false }));
      setStatusToggleModal(false);
    }
  };

  // Handle status toggle confirmation
  const handleStatusToggleClick = (user) => {
    setSelectedUser(user);
    setStatusToggleModal(true);
  };

  const handleViewUser = (user) => {
    window.location.hash = `/userManagement/${user._id}`;
  };

  // Handle update user
  const handleUpdateUser = (user) => {
    setSelectedUser(user);
    setUpdateModal(true);
  };

  // Handle add points
  const handleAddPoints = (user) => {
    setSelectedUser(user);
    setAddPointsModal(true);
  };

  // Handle reduce points
  const handleReducePoints = (user) => {
    setSelectedUser(user);
    setReducePointsModal(true);
  };

  // Handle change password
  const handleChangePassword = (user) => {
    setSelectedUser(user);
    setChangePasswordModal(true);
  };

  // Handle points added
  const handlePointsAdded = () => {
    fetchUsers(); // Refresh the user list
  };

  // Handle points reduced
  const handlePointsReduced = () => {
    fetchUsers(); // Refresh the user list
  };

  // Handle delete user
  const handleDeleteUser = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user?')) {
      return;
    }

    try {
      const authToken = localStorage.getItem('authToken');
      if (!authToken) {
        setError('Authentication token not found. Please login again.');
        return;
      }

      const response = await fetch(`https://api.dmbossbusiness.com/api/v1/admin/users/${userId}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        }
      });

      // Check if response is ok before trying to parse JSON
      if (!response.ok) {
        // If the response is 204 (No Content), it's still a successful deletion
        if (response.status === 204) {
          // Refresh the user list after successful deletion
          fetchUsers();
          setError('');
          alert('User deleted successfully');
          return;
        }
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      // Try to parse JSON only if there's content
      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        const data = await response.json();
        if (data.success) {
          // Refresh the user list after successful deletion
          fetchUsers();
          setError('');
          alert('User deleted successfully');
        } else {
          setError(data.message || 'Failed to delete user');
        }
      } else {
        // If no JSON response but status is OK, assume success
        fetchUsers();
        setError('');
        alert('User deleted successfully');
      }
    } catch (err) {
      console.error('Delete error:', err);
      setError(err.message || 'Failed to delete user. Please try again.');
    }
  };

  // Handle user update success
  const handleUserUpdated = () => {
    fetchUsers(); // Refresh the user list
  };

  // Handle pagination
  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  // Handle search
  const handleSearch = () => {
    setCurrentPage(1); // Reset to first page when searching
  };

  // Handle clear search
  const handleClearSearch = () => {
    setSearchTerm('');
    setCurrentPage(1);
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
                placeholder="Search name/mobile/email"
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
                <CTableHeaderCell scope="col">
                  Add Points
                </CTableHeaderCell>
                <CTableHeaderCell scope="col">
                  Reduce Points
                </CTableHeaderCell>
                <CTableHeaderCell scope="col">
                  Change Password
                </CTableHeaderCell>
              </CTableRow>
            </CTableHead>
            <CTableBody>
              {currentPageUsers.length > 0 ? (
                currentPageUsers.map((user) => (
                  <CTableRow key={user._id}>
                    <CTableHeaderCell scope="row">{user.id}</CTableHeaderCell>
                    <CTableDataCell>{user.username}</CTableDataCell>
                    <CTableDataCell>{user.mobileNo}</CTableDataCell>
                    <CTableDataCell>{user.points}</CTableDataCell>
                    <CTableDataCell>{user.registrationDate}</CTableDataCell>
                    <CTableDataCell>
                      {statusUpdating[user._id] ? (
                        <CSpinner size="sm" />
                      ) : (
                        <span 
                          className="cursor-pointer"
                          onClick={() => handleStatusToggleClick(user)}
                          title="Click to toggle status"
                        >
                          <CBadge color={getStatusBadge(user.status)}>
                            {user.status}
                          </CBadge>
                        </span>
                      )}
                    </CTableDataCell>
                    <CTableDataCell>
                      <div className="d-flex gap-2">
                        <span
                          className="text-primary cursor-pointer"
                          onClick={() => handleViewUser(user)}
                          title="View User"
                        >
                          <i className="fas fa-eye"></i>
                        </span>
                        <span
                          className="text-warning cursor-pointer"
                          onClick={() => handleUpdateUser(user)}
                          title="Update User"
                        >
                          <CIcon icon={cilPencil} />
                        </span>
                        <span
                          className="text-danger cursor-pointer"
                          onClick={() => handleDeleteUser(user._id)}
                          title="Delete User"
                        >
                          <CIcon icon={cilTrash} />
                        </span>
                      </div>
                    </CTableDataCell>
                    <CTableDataCell>
                      <CButton
                        size="sm"
                        color="success"
                        className="text-white"
                        onClick={() => handleAddPoints(user)}
                        title="Add Points"
                      >
                        <CIcon icon={cilPlus} />
                      </CButton>
                    </CTableDataCell>
                    <CTableDataCell>
                      <CButton
                        size="sm"
                        color="danger"
                        className="text-white"
                        onClick={() => handleReducePoints(user)}
                        title="Reduce Points"
                      >
                        <CIcon icon={cilMinus} />
                      </CButton>
                    </CTableDataCell>
                    <CTableDataCell>
                      <CButton
                        size="sm"
                        color="info"
                        className="text-white"
                        onClick={() => handleChangePassword(user)}
                        title="Change Password"
                      >
                        <CIcon icon={cilLockLocked} />
                      </CButton>
                    </CTableDataCell>
                  </CTableRow>
                ))
              ) : (
                <CTableRow>
                  <CTableDataCell colSpan="10" className="text-center">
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
    
    {/* Always show first page */}
    <CPaginationItem
      active={currentPage === 1}
      onClick={() => handlePageChange(1)}
    >
      1
    </CPaginationItem>
    
    {/* Show ellipsis if needed before current range */}
    {currentPage > 3 && (
      <CPaginationItem disabled>...</CPaginationItem>
    )}
    
    {/* Show page numbers around current page */}
    {[...Array(totalPages)].map((_, index) => {
      const pageNumber = index + 1;
      // Show pages that are within 1 of the current page (but not first/last page)
      if (
        pageNumber > 1 && 
        pageNumber < totalPages && 
        Math.abs(pageNumber - currentPage) <= 1
      ) {
        return (
          <CPaginationItem
            key={pageNumber}
            active={currentPage === pageNumber}
            onClick={() => handlePageChange(pageNumber)}
          >
            {pageNumber}
          </CPaginationItem>
        );
      }
      return null;
    })}
    
    {/* Show ellipsis if needed after current range */}
    {currentPage < totalPages - 2 && (
      <CPaginationItem disabled>...</CPaginationItem>
    )}
    
    {/* Always show last page if there is more than one page */}
    {totalPages > 1 && (
      <CPaginationItem
        active={currentPage === totalPages}
        onClick={() => handlePageChange(totalPages)}
      >
        {totalPages}
      </CPaginationItem>
    )}
    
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

      {/* Add Points Modal */}
      {selectedUser && (
        <AddPointsModal 
          user={selectedUser} 
          onClose={() => setAddPointsModal(false)} 
          onPointsAdded={handlePointsAdded}
          visible={addPointsModal}
        />
      )}

      {/* Reduce Points Modal */}
      {selectedUser && (
        <ReducePointsModal 
          user={selectedUser} 
          onClose={() => setReducePointsModal(false)} 
          onPointsReduced={handlePointsReduced}
          visible={reducePointsModal}
        />
      )}

      {/* Change Password Modal */}
            {selectedUser && (
        <ChangePasswordModal 
          user={selectedUser} 
          onClose={() => setChangePasswordModal(false)} 
          visible={changePasswordModal}
        />
      )}

      {/* Status Toggle Confirmation Modal */}
      {selectedUser && (
        <StatusToggleModal
          visible={statusToggleModal}
          user={selectedUser}
          onClose={() => setStatusToggleModal(false)}
          onConfirm={() => handleToggleStatus(selectedUser._id, selectedUser.status)}
        />
      )}

      <style jsx>{`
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

export default UserManagement;