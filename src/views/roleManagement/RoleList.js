// import '../../css/table.css';
// import React, { useState } from 'react';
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
//   CPaginationItem
// } from '@coreui/react';
// import CIcon from '@coreui/icons-react';
// import { cilCopy, cilPrint, cilDescription, cilSpreadsheet, cilListFilter, cilArrowTop, cilArrowBottom } from '@coreui/icons';
 
// const RoleList = () => {
//   const [users, setUsers] = useState([
//     { id: 1, email: 'johndoe123@gmail.com', role:'super admin', amount: 500 },
//     { id: 2, email: 'janesmith@gmail.com', role:'manager',  amount: -200 },
//     { id: 3, email: 'bobjohnson@gmail.com',role:'sub admin', amount: 1000 },
//   ]);
 
//   const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' });
//   const [searchTerm, setSearchTerm] = useState('');
 
//   // Handle sorting
//   const handleSort = (key) => {
//     let direction = 'ascending';
//     if (sortConfig.key === key && sortConfig.direction === 'ascending') {
//       direction = 'descending';
//     }
//     setSortConfig({ key, direction });
 
//     const sortedUsers = [...users].sort((a, b) => {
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
//       value.toString().toLowerCase().includes(searchTerm.toLowerCase())
//     )
//   );

//   // Format amount with color based on positive/negative value
//   const formatAmount = (amount) => {
//     const isPositive = amount >= 0;
//     const colorClass = isPositive ? 'text-success' : 'text-danger';
//     const sign = isPositive ? '+' : '';
    
//     return (
//       <span className={colorClass}>
//         {sign}{amount}
//       </span>
//     );
//   };
 
//   return (
//     <div>
//       <CCard className='table-container'>
//         <CCardHeader className='card-header'>
//         </CCardHeader>
        
//         <CCardBody>
//           <div className="d-flex justify-content-between mb-3">
//             <div>
//               <CButton color="secondary" size="sm" className="me-1">
//                 <CIcon icon={cilCopy} /> Copy
//               </CButton>
//                <CButton color="secondary" size="sm" className="me-1">
//                 <CIcon icon={cilSpreadsheet}/> CSV
//               </CButton>
//               <CButton color="secondary" size="sm" className="me-1">
//                 <CIcon icon={cilSpreadsheet}/> Excel
//               </CButton>
//               <CButton color="secondary" size="sm" className="me-1">
//                 <CIcon icon={cilDescription}/> PDF
//               </CButton>
//               <CButton color="secondary" size="sm" className="me-1">
//                 <CIcon icon={cilPrint} /> Print
//               </CButton>
//               <CDropdown variant="btn-group">
//                 <CDropdownToggle color="secondary" size="sm">
//                   <CIcon icon={cilListFilter} /> Column Visibility
//                 </CDropdownToggle>
//                 <CDropdownMenu>
//                   <CDropdownItem>#</CDropdownItem>
//                   <CDropdownItem>Email</CDropdownItem>
//                   <CDropdownItem>Role</CDropdownItem>
//                   <CDropdownItem>Amount</CDropdownItem>
//                 </CDropdownMenu>
//               </CDropdown>
//             </div>
//             <div>
//               <CFormInput
//                 type="text"
//                 placeholder="Search"
//                 style={{maxWidth: '350px'}}
//                 className="d-inline-block"
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//               />
//             </div>
//           </div>
          
//           <CTable striped bordered hover responsive className='responsive-table'>
//             <CTableHead>
//               <CTableRow>
//                 <CTableHeaderCell scope="col" onClick={() => handleSort('id')} className="sortable-header">
//                   # {getSortIcon('id')}
//                 </CTableHeaderCell>
//                 <CTableHeaderCell scope="col" onClick={() => handleSort('email')} className="sortable-header">
//                   Email {getSortIcon('email')}
//                 </CTableHeaderCell>
//                  <CTableHeaderCell scope="col" onClick={() => handleSort('role')} className="sortable-header">
//                   Role{getSortIcon('role')}
//                 </CTableHeaderCell>
//                 <CTableHeaderCell scope="col" onClick={() => handleSort('amount')} className="sortable-header">
//                   Amount {getSortIcon('amount')}
//                 </CTableHeaderCell>
//               </CTableRow>
//             </CTableHead>
//             <CTableBody>
//               {filteredUsers.map((user) => (
//                 <CTableRow key={user.id}>
//                   <CTableHeaderCell scope="row">{user.id}</CTableHeaderCell>
//                   <CTableDataCell>{user.email}</CTableDataCell>
//                   <CTableDataCell>{user.role}</CTableDataCell>
//                   <CTableDataCell>{formatAmount(user.amount)}</CTableDataCell>
//                 </CTableRow>
//               ))}
//             </CTableBody>
//           </CTable>
//           <CPagination align="end" className="mt-2">
//             <CPaginationItem>Previous</CPaginationItem>
//             <CPaginationItem>1</CPaginationItem>
//             <CPaginationItem>Next</CPaginationItem>
//           </CPagination>
//         </CCardBody>
//       </CCard>
//     </div>
//   );
// };
 
// export default RoleList;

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
  CBadge,
  CSpinner,
  CAlert,
  CModal,
  CModalHeader,
  CModalTitle,
  CModalBody,
  CModalFooter,
  CFormSelect
} from '@coreui/react';
import CIcon from '@coreui/icons-react';
import { 
  cilCopy, 
  cilPrint, 
  cilDescription, 
  cilSpreadsheet, 
  cilListFilter, 
  cilArrowTop, 
  cilArrowBottom,
  cilPencil,
  cilTrash
} from '@coreui/icons';
import { exportToExcel, roleListHeaders } from '../excel/excelExport';
import { exportRoleToPDF, roleHeaders } from '../pdf/rolePdf';

const RoleList = () => {
  const [users, setUsers] = useState([]);
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fetchingRoles, setFetchingRoles] = useState(false);
  const [error, setError] = useState(null);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' });
  const [searchTerm, setSearchTerm] = useState('');
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [selectedRole, setSelectedRole] = useState('');
  const [modalLoading, setModalLoading] = useState(false);
  const tableRef = useRef(null);

  // Add this function to your RoleList component
const handleExportPDF = () => {
  exportRoleToPDF(
    filteredUsers, 
    roleHeaders, 
    'user-roles-report',
    'User Roles Report'
  );
};
  
  // Get auth token
  const authToken = localStorage.getItem("authToken") || sessionStorage.getItem("authToken");

  // Fetch user roles from API
  useEffect(() => {
    fetchUserRoles();
    fetchAvailableRoles();
  }, []);

  const fetchUserRoles = async () => {
    if (!authToken) {
      setError("Authentication token is missing. Please log in again.");
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const response = await fetch("https://api.dmbossbusiness.com/api/v1/userRole", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${authToken}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        
        if (data.success && data.userRoles && Array.isArray(data.userRoles)) {
          // Transform API data to match our table structure
          const userData = data.userRoles.map((user, index) => ({
            id: user.user_id || index + 1,
            email: user.email,
            role: user.role,
            createdAt: user.createdAt,
            _id: user._id
          }));
          
          setUsers(userData);
        } else {
          throw new Error(data.message || "Failed to load user roles");
        }
      } else {
        throw new Error("Failed to fetch user roles");
      }
    } catch (error) {
      console.error("Error fetching user roles:", error);
      setError(error.message || "An error occurred while fetching user roles");
    } finally {
      setLoading(false);
    }
  };

  // Fetch available roles from API
  const fetchAvailableRoles = async () => {
    if (!authToken) return;

    try {
      setFetchingRoles(true);
      const response = await fetch("https://api.dmbossbusiness.com/api/v1/role/permissions", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${authToken}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        
        if (data.success && data.roles && Array.isArray(data.roles)) {
          // Extract role names
          setRoles(data.roles.map(role => role.name));
        }
      }
    } catch (error) {
      console.error("Error fetching roles:", error);
    } finally {
      setFetchingRoles(false);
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
    Object.values(user).some(value =>
      value && value.toString().toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  // Handle Excel export
  const handleExportExcel = () => {
    const success = exportToExcel(
      filteredUsers, 
      roleListHeaders, 
      'user-roles'
    );
    
    if (success) {
      console.log('Excel export successful');
    }
  };

  // Handle change role action - open modal
  const handleChangeRole = (user) => {
    setSelectedUser(user);
    setSelectedRole(user.role);
    setShowEditModal(true);
  };

  // Update user role
  const handleUpdateRole = async () => {
    if (!authToken || !selectedUser || !selectedRole) {
      setError("Missing required information");
      return;
    }
    
    setModalLoading(true);
    
    try {
      const response = await fetch(`https://api.dmbossbusiness.com/api/v1/userRole/${selectedUser._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${authToken}`
        },
        body: JSON.stringify({
          role: selectedRole
        })
      });

      if (response.ok) {
        const data = await response.json();
        
        // Update the user in the local state
        setUsers(users.map(user => 
          user._id === selectedUser._id ? {...user, role: selectedRole} : user
        ));
        
        setShowEditModal(false);
        alert(data.message || "Role updated successfully");
      } else {
        const data = await response.json();
        throw new Error(data.message || "Failed to update role");
      }
    } catch (error) {
      console.error("Error updating role:", error);
      alert(`Error updating role: ${error.message}`);
    } finally {
      setModalLoading(false);
    }
  };

  // Handle delete action
  const handleDelete = async (userId, userEmail) => {
    if (!authToken) {
      setError("Authentication token is missing. Please log in again.");
      return;
    }
    
    if (window.confirm(`Are you sure you want to delete user ${userEmail}?`)) {
      try {
        const response = await fetch(`https://api.dmbossbusiness.com/api/v1/userRole/${userId}`, {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${authToken}`
          }
        });

        if (response.ok) {
          // Remove the user from the local state
          setUsers(users.filter(user => user._id !== userId));
          alert(`User ${userEmail} deleted successfully`);
        } else {
          const data = await response.json();
          throw new Error(data.message || "Failed to delete user");
        }
      } catch (error) {
        console.error("Error deleting user:", error);
        alert(`Error deleting user: ${error.message}`);
      }
    }
  };

  // Get role badge color
  const getRoleBadgeColor = (role) => {
    switch (role.toLowerCase()) {
      case 'super admin': return 'secondary';
      case 'admin': return 'primary';
      case 'manager': return 'warning';
      case 'sub admin': return 'info';
      case 'gen': return 'success';
      case 'pub': return 'dark';
      default: return 'secondary';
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
      <CAlert color="danger" className="m-3">
        {error}
      </CAlert>
    );
  }
 
  return (
    <div>
      {/* Edit Role Modal */}
      <CModal visible={showEditModal} onClose={() => setShowEditModal(false)}>
        <CModalHeader>
          <CModalTitle>Change User Role</CModalTitle>
        </CModalHeader>
        <CModalBody>
          {selectedUser && (
            <>
              <p>Change role for user: <strong>{selectedUser.email}</strong></p>
              <div className="mb-3">
                <label htmlFor="roleSelect" className="form-label">Select Role</label>
                <CFormSelect
                  id="roleSelect"
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value)}
                  disabled={fetchingRoles}
                >
                  <option value="">Select Role</option>
                  {roles.map((role) => (
                    <option key={role} value={role}>
                      {role.charAt(0).toUpperCase() + role.slice(1)}
                    </option>
                  ))}
                </CFormSelect>
                {fetchingRoles && <small className="text-muted">Loading roles...</small>}
              </div>
            </>
          )}
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={() => setShowEditModal(false)}>
            Cancel
          </CButton>
          <CButton 
            color="primary" 
            onClick={handleUpdateRole}
            disabled={modalLoading || !selectedRole}
          >
            {modalLoading ? <CSpinner size="sm" /> : 'Update Role'}
          </CButton>
        </CModalFooter>
      </CModal>

      <CCard className='table-container'>
        <CCardHeader className='card-header'>
          User Roles Management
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
                onClick={handleExportExcel}
              >
                <CIcon icon={cilSpreadsheet}/> Excel
              </CButton>
              <CButton 
  color="secondary" 
  size="sm" 
  className="me-1"
  onClick={handleExportPDF}
>
  <CIcon icon={cilDescription}/> PDF
</CButton>
              {/*<CButton color="secondary" size="sm" className="me-1">
                <CIcon icon={cilPrint} /> Print
              </CButton>*/}
              {/* <CDropdown variant="btn-group">
                <CDropdownToggle color="secondary" size="sm">
                  <CIcon icon={cilListFilter} /> Column Visibility
                </CDropdownToggle>
                <CDropdownMenu>
                  <CDropdownItem>#</CDropdownItem>
                  <CDropdownItem>Email</CDropdownItem>
                  <CDropdownItem>Role</CDropdownItem>
                  <CDropdownItem>Action</CDropdownItem>
                </CDropdownMenu>
              </CDropdown> */}
            </div>
            <div>
              <CFormInput
                type="text"
                placeholder="Search"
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
                <CTableHeaderCell scope="col" onClick={() => handleSort('email')} className="sortable-header ">
                  Email {getSortIcon('email')}
                </CTableHeaderCell>
                 <CTableHeaderCell scope="col" onClick={() => handleSort('role')} className="sortable-header">
                  Role {getSortIcon('role')}
                </CTableHeaderCell>
                <CTableHeaderCell scope="col" className="sortable-header">
                  Action
                </CTableHeaderCell>
              </CTableRow>
            </CTableHead>
            <CTableBody>
              {filteredUsers.length > 0 ? (
                filteredUsers.map((user) => (
                  <CTableRow key={user._id}>
                    <CTableHeaderCell scope="row">{user.id}</CTableHeaderCell>
                    <CTableDataCell>{user.email}</CTableDataCell>
                    <CTableDataCell>
                      <CBadge color={getRoleBadgeColor(user.role)}>
                        {user.role}
                      </CBadge>
                    </CTableDataCell>
                    <CTableDataCell>
                      <div className="d-flex gap-2">
                        <CButton 
                          color="secondary" 
                          size="sm" 
                          onClick={() => handleChangeRole(user)}
                          title="Change Role"
                          className='text-white'
                        >
                          Change Role
                        </CButton>
                        <CButton 
                          color="danger" 
                          size="sm" 
                          onClick={() => handleDelete(user._id, user.email)}
                          title="Delete User"
                          className='text-white'
                        >
                          Delete
                        </CButton>
                      </div>
                    </CTableDataCell>
                  </CTableRow>
                ))
              ) : (
                <CTableRow>
                  <CTableDataCell colSpan="4" className="text-center">
                    No user roles found
                  </CTableDataCell>
                </CTableRow>
              )}
            </CTableBody>
          </CTable>
          <CPagination align="end" className="mt-2">
            <CPaginationItem>Previous</CPaginationItem>
            <CPaginationItem>1</CPaginationItem>
            <CPaginationItem>Next</CPaginationItem>
          </CPagination>
        </CCardBody>
      </CCard>
    </div>
  );
};
 
export default RoleList;