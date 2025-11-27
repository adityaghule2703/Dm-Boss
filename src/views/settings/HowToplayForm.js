import React, { useState } from 'react'
import {
  CContainer,
  CCard,
  CCardHeader,
  CCardBody,
  CForm,
  CFormLabel,
  CFormTextarea,
  CButton,
  CRow,
  CCol
} from '@coreui/react'

const HowToPlayForm = () => {
  const [formData, setFormData] = useState({
    howToPlayContent: ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('How to Play content submitted:', formData)
    alert('How to Play content has been saved successfully!')
  }

  return (
    <CContainer>
      <CRow className="justify-content-center">
        <CCol md={12} lg={8}>
          <CCard className="p-3">
            <CCardHeader className='bg-success text-white py-2'>
              <h6 className="mb-0">How to Play</h6>
            </CCardHeader>
            <CCardBody className="p-3">
              <CForm onSubmit={handleSubmit}>
                <CRow className="mb-2">
                  <CCol md={12}>
                    <CFormLabel className='fw-bold small'>How To Play Content</CFormLabel>
                    <CFormTextarea
                      name="howToPlayContent"
                      value={formData.howToPlayContent}
                      onChange={handleChange}
                      placeholder="Enter how to play instructions..."
                      rows={6}
                      required
                    />
                  </CCol>
                </CRow>

                <CRow>
                  <CCol className="d-flex justify-content-center">
                    <CButton 
                      size="sm"
                      type="submit" 
                      color="info" 
                      className="text-white"
                    >
                    Submit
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

export default HowToPlayForm;