import React, { useState, useEffect } from 'react'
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

const ContactUsForm = () => {
  const [formData, setFormData] = useState({
    whatsappNumber: ''
  })
  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(true)
  const [message, setMessage] = useState({ type: '', text: '' })

  // Get auth token from wherever it's stored in your app
  const authToken = localStorage.getItem('authToken') || 'your-auth-token-here'

  // Fetch contact data on component mount
  useEffect(() => {
    fetchContactData()
  }, [])

  const fetchContactData = async () => {
    try {
      setFetching(true)
      const response = await fetch('https://api.dmbossbusiness.com/api/v1/admin/contact', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        }
      })

      if (response.status === 401) {
        throw new Error('Authentication failed. Please check your auth token.')
      }

      if (!response.ok) {
        throw new Error('Failed to fetch contact data')
      }

      const data = await response.json()
      
      if (data.success && data.whatsapp) {
        setFormData({ whatsappNumber: data.whatsapp })
      }
    } catch (error) {
      console.error('Error fetching contact data:', error)
      setMessage({ type: 'danger', text: error.message || 'Failed to load contact information' })
    } finally {
      setFetching(false)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage({ type: '', text: '' })

    try {
      const response = await fetch('https://api.dmbossbusiness.com/api/v1/admin/contact', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify({
          whatsapp: formData.whatsappNumber
        })
      })

      const data = await response.json()

      if (response.status === 401) {
        throw new Error('Authentication failed. Please check your auth token.')
      }

      if (!response.ok) {
        throw new Error(data.message || 'Failed to update contact information')
      }

      if (data.success) {
        setMessage({ type: 'success', text: data.message || 'Contact information updated successfully!' })
      } else {
        setMessage({ type: 'danger', text: data.message || 'Failed to update contact information' })
      }
    } catch (error) {
      console.error('Error updating contact:', error)
      setMessage({ type: 'danger', text: error.message || 'An error occurred while updating contact information' })
    } finally {
      setLoading(false)
    }
  }

  if (fetching) {
    return (
      <CContainer>
        <CRow className="justify-content-center">
          <CCol md={12} lg={8}>
            <CCard className="p-4 text-center">
              <CSpinner color="success" />
              <p className="mt-2">Loading contact information...</p>
            </CCard>
          </CCol>
        </CRow>
      </CContainer>
    )
  }

  return (
    <CContainer>
      <CRow className="justify-content-center">
        <CCol md={12} lg={8}>
          {message.text && (
            <CAlert color={message.type} className="mb-3">
              {message.text}
            </CAlert>
          )}
          
          <CCard className="p-4">
            <CCardHeader className='bg-success text-white py-2'>
              <h6 className="mb-0">Contact Details</h6>
            </CCardHeader>
            <CCardBody className="p-3">
              <CForm onSubmit={handleSubmit}>
                <CRow className="mb-2">
                  <CCol md={12}>
                    <CFormLabel className='fw-bold'>WhatsApp Number</CFormLabel>
                    <CFormInput
                      size="sm"
                      type="tel"
                      name="whatsappNumber"
                      value={formData.whatsappNumber}
                      onChange={handleChange}
                      placeholder="Enter WhatsApp number"
                      required
                      pattern="[0-9]{10}"
                      title="Please enter a valid 10-digit WhatsApp number"
                    />
                  </CCol>
                </CRow>

                <CRow>
                  <CCol className="d-flex justify-content-center mt-2">
                    <CButton 
                      size="sm" 
                      type="submit" 
                      color="success" 
                      className="text-white px-3"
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
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>
    </CContainer>
  )
}

export default ContactUsForm