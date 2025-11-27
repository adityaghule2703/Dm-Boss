import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  CContainer,
  CRow,
  CCol,
  CCard,
  CCardBody,
  CSpinner
} from '@coreui/react'

const Logout = () => {
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    handleLogout()
  }, [])

  const handleLogout = async () => {
    try {
      // Get the auth token from localStorage
      const authToken = localStorage.getItem('authToken')
      
      // Make logout API call if we have a token
      if (authToken) {
        await fetch('https://api.dmbossbusiness.com/api/v1/admin/auth/logout', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${authToken}`
          }
        })
      }
    } catch (error) {
      console.error('Logout error:', error)
      // Continue with logout even if API call fails
    } finally {
      // Clear all authentication data from localStorage
      localStorage.removeItem('authToken')
      localStorage.removeItem('sessionToken')
      localStorage.removeItem('adminData')
      
      setLoading(false)
      
      // Redirect to login after a short delay
      setTimeout(() => {
        navigate('/login')
      }, 1500)
    }
  }

  return (
    <div className="bg-body-tertiary min-vh-100 d-flex flex-row align-items-center">
      <CContainer>
        <CRow className="justify-content-center">
          <CCol md={6}>
            <CCard>
              <CCardBody className="text-center">
                <CSpinner size="lg" />
                <h4 className="mt-3">Logging out...</h4>
                <p>Please wait while we sign you out</p>
              </CCardBody>
            </CCard>
          </CCol>
        </CRow>
      </CContainer>
    </div>
  )
}

export default Logout