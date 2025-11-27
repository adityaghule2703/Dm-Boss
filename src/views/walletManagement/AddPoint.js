import React, { useState, useEffect, useRef } from 'react'
import {
  CContainer,
  CCard,
  CCardHeader,
  CCardBody,
  CForm,
  CFormLabel,
  CFormInput,
  CButton,
  CRow,
  CCol,
  CFormSelect,
  CAlert,
  CSpinner
} from '@coreui/react'

const AddPoint = () => {
  const [formData, setFormData] = useState({
    user: '',
    points: ''
  })
  const [users, setUsers] = useState([])
  const [filteredUsers, setFilteredUsers] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(false)
  const [fetchingUsers, setFetchingUsers] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const dropdownRef = useRef(null)
  const selectRef = useRef(null)

  // Fetch users from API
  const fetchUsers = async () => {
    try {
      setFetchingUsers(true)
      setError('')
      
      const authToken = localStorage.getItem('authToken')
      if (!authToken) {
        setError('Authentication token not found. Please login again.')
        setFetchingUsers(false)
        return
      }

      const response = await fetch('https://api.dmbossbusiness.com/api/v1/admin/users', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        }
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data = await response.json()
      
      if (data.success) {
        // Transform API data for dropdown
        const userOptions = data.data.map(user => ({
          id: user._id,
          name: user.name || 'Unknown User',
          mobile: user.mobile || 'N/A'
        }))
        
        setUsers(userOptions)
        setFilteredUsers(userOptions)
      } else {
        setError(data.message || 'Failed to fetch users')
      }
    } catch (err) {
      console.error('Error fetching users:', err)
      setError(err.message || 'Failed to fetch users. Please try again.')
    } finally {
      setFetchingUsers(false)
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  // Filter users based on search term
  useEffect(() => {
    if (searchTerm) {
      const filtered = users.filter(user => 
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        user.mobile.includes(searchTerm)
      )
      setFilteredUsers(filtered)
    } else {
      setFilteredUsers(users)
    }
  }, [searchTerm, users])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value)
  }

  const handleSelectChange = (userId) => {
    setFormData({ ...formData, user: userId })
    setDropdownOpen(false)
    setSearchTerm('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!formData.user) {
      setError('Please select a user!')
      return
    }
    
    if (!formData.points || isNaN(formData.points) || parseInt(formData.points) <= 0) {
      setError('Please enter a valid points value!')
      return
    }
    
    setLoading(true)
    setError('')
    setSuccess('')
    
    try {
      const authToken = localStorage.getItem('authToken')
      if (!authToken) {
        setError('Authentication token not found. Please login again.')
        setLoading(false)
        return
      }

      const response = await fetch(`https://api.dmbossbusiness.com/api/v1/admin/users/${formData.user}/add-points`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify({
          points: parseInt(formData.points)
        })
      })

      const data = await response.json()

      if (data.success) {
        setSuccess(data.message || 'Points added successfully!')
        setFormData({ user: '', points: '' })
        setSearchTerm('')
      } else {
        setError(data.message || 'Failed to add points')
      }
    } catch (err) {
      console.error('Error adding points:', err)
      setError(err.message || 'Failed to add points. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  // Get selected user name for display
  const getSelectedUserName = () => {
    if (!formData.user) return "Select User";
    const selectedUser = users.find(user => user.id === formData.user);
    return selectedUser ? `${selectedUser.name} (${selectedUser.mobile})` : "Select User";
  };

  return (
    <CContainer>
      <CRow className="justify-content-center">
        <CCol md={12} lg={8}>
          <h5>Add Points (User Wallet)</h5>
          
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
          
          <CCard className="p-2">
            <CCardHeader className="bg-white text-white py-1"></CCardHeader>
            <CCardBody className="p-3">
              <CForm onSubmit={handleSubmit}>

                {/* User Dropdown with Search */}
                <CRow className="mb-2">
                  <CCol md={12}>
                    <CFormLabel className="fw-bold small">User</CFormLabel>
                    {fetchingUsers ? (
                      <div className="d-flex align-items-center">
                        <CSpinner size="sm" className="me-2" />
                        <span>Loading users...</span>
                      </div>
                    ) : (
                      <div className="custom-dropdown" ref={dropdownRef}>
                        {/* Custom dropdown toggle */}
                        <div 
                          className="dropdown-toggle form-select"
                          onClick={() => setDropdownOpen(!dropdownOpen)}
                        >
                          {getSelectedUserName()}
                        </div>
                        
                        {/* Custom dropdown menu with search */}
                        {dropdownOpen && (
                          <div className="dropdown-menu-custom">
                            {/* Search box */}
                            <div className="dropdown-search-box p-2 border-bottom">
                              <CFormInput
                                size="sm"
                                type="text"
                                value={searchTerm}
                                onChange={handleSearchChange}
                                placeholder="Search users..."
                                autoFocus
                                className="dropdown-search-input"
                              />
                            </div>
                            
                            {/* Users list */}
                            <div className="dropdown-users-list">
                              {filteredUsers.length > 0 ? (
                                filteredUsers.map(user => (
                                  <div 
                                    key={user.id} 
                                    className={`dropdown-user-item ${formData.user === user.id ? 'selected' : ''}`}
                                    onClick={() => handleSelectChange(user.id)}
                                  >
                                    {user.name} ({user.mobile})
                                  </div>
                                ))
                              ) : (
                                <div className="dropdown-no-results p-2 text-muted">
                                  No users found
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </CCol>
                </CRow>

                {/* Points Input */}
                <CRow className="mb-2">
                  <CCol md={12}>
                    <CFormLabel className="fw-bold small">Points</CFormLabel>
                    <CFormInput
                      size="sm"
                      type="number"
                      name="points"
                      value={formData.points}
                      onChange={handleChange}
                      placeholder="Enter Points"
                      min="1"
                      required
                    />
                  </CCol>
                </CRow>

                {/* Submit Button */}
                <CRow>
                  <CCol className="d-flex justify-content-center">
                    <CButton
                      size="sm"
                      type="submit"
                      color="success"
                      className="text-white"
                      disabled={loading || fetchingUsers}
                    >
                      {loading ? <CSpinner size="sm" /> : 'Submit'}
                    </CButton>
                  </CCol>
                </CRow>
              </CForm>
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>

      <style jsx>{`
        .custom-dropdown {
          position: relative;
        }
        
        .dropdown-toggle {
          cursor: pointer;
          height: 35px;
          display: flex;
          align-items: center;
        }
        
        .dropdown-menu-custom {
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
          background: white;
          border: 1px solid #b1b7c1;
          border-top: none;
          z-index: 1000;
          max-height: 250px;
          overflow-y: auto;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }
        
        .dropdown-search-input {
          width: 100%;
        }
        
        .dropdown-users-list {
          max-height: 200px;
          overflow-y: auto;
        }
        
        .dropdown-user-item {
          padding: 8px 12px;
          cursor: pointer;
          border-bottom: 1px solid #f0f0f0;
        }
        
        .dropdown-user-item:hover {
          background-color: #f8f9fa;
        }
        
        .dropdown-user-item.selected {
          background-color: #e9ecef;
          font-weight: bold;
        }
        
        .dropdown-no-results {
          text-align: center;
        }
      `}</style>
    </CContainer>
  )
}

export default AddPoint