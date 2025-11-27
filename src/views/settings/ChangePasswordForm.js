import React, { useState } from 'react'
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
  CSpinner,
  CAlert
} from '@coreui/react'

const ChangePasswordForm = () => {
  const [formData, setFormData] = useState({
    newPassword: '',
    confirmPassword: ''
  })
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState({ type: '', text: '' })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
    
    // Clear message when user starts typing
    if (message.text) {
      setMessage({ type: '', text: '' })
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (formData.newPassword !== formData.confirmPassword) {
      setMessage({ type: 'danger', text: 'New password and Confirm password do not match!' })
      return
    }

    setLoading(true)
    setMessage({ type: '', text: '' })

    try {
      // Get auth token from localStorage or your app's state management
      const authToken = localStorage.getItem('authToken') || 'your-auth-token-here'

      const response = await fetch('https://api.dmbossbusiness.com/api/v1/admin/auth/change-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify({
          newPassword: formData.newPassword,
          confirmPassword: formData.confirmPassword
        })
      })

      const data = await response.json()

      if (response.status === 401) {
        throw new Error('Authentication failed. Please check your auth token.')
      }

      if (!response.ok) {
        throw new Error(data.message || 'Failed to change password')
      }

      if (data.success) {
        setMessage({ type: 'success', text: data.message || 'Password updated successfully!' })
        // Reset form on success
        setFormData({
          newPassword: '',
          confirmPassword: ''
        })
      } else {
        setMessage({ type: 'danger', text: data.message || 'Failed to update password' })
      }
    } catch (error) {
      console.error('Error changing password:', error)
      setMessage({ type: 'danger', text: error.message || 'An error occurred while changing password' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <CContainer>
      <CRow className="justify-content-center">
        <CCol md={6} lg={5}>
          <CCard className="p-2">
            <CCardHeader className='bg-success text-white py-2'>
              <h6 className="mb-0">Change Password</h6>
            </CCardHeader>
            <CCardBody className="p-3">
              {message.text && (
                <CAlert color={message.type} className="mb-3">
                  {message.text}
                </CAlert>
              )}
              
              <CForm onSubmit={handleSubmit}>
                <CRow className="mb-2">
                  <CCol md={12}>
                    <CFormLabel className='fw-bold small'>New Password</CFormLabel>
                    <CFormInput
                      size="sm"
                      type="password"
                      name="newPassword"
                      value={formData.newPassword}
                      onChange={handleChange}
                      placeholder="New password"
                      required
                    />
                  </CCol>
                </CRow>

                <CRow className="mb-3">
                  <CCol md={12}>
                    <CFormLabel className='fw-bold small'>Confirm Password</CFormLabel>
                    <CFormInput
                      size="sm"
                      type="password"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      placeholder="Confirm password"
                      required
                    />
                  </CCol>
                </CRow>

                <CRow>
                  <CCol className="d-flex justify-content-center">
                    <CButton 
                      size="sm" 
                      type="submit" 
                      color="success" 
                      className="text-white"
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <CSpinner size="sm" className="me-2" />
                          Updating...
                        </>
                      ) : (
                        'Submit'
                      )}
                    </CButton>
                  </CCol>
                </CRow>
              </CForm>
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>
    </CContainer>
  )
}

export default ChangePasswordForm