import React, { useState, useEffect } from 'react';
import {
  CForm,
  CFormLabel,
  CFormInput,
  CButton,
  CCol,
  CRow,
  CCard,
  CCardBody,
  CCardHeader,
  CSpinner,
  CAlert
} from '@coreui/react';

const GameRate = () => {
  const [formData, setFormData] = useState({
    SINGLE_ANK: '',
    JODI: '',
    SINGLE_PATTI: '',
    DOUBLE_PATTI: '',
    TRIPLE_PATTI: '',
    HALF_SANGAM: '',
    FULL_SANGAM: '',
    GROUP_JODI: ''
  });

  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [message, setMessage] = useState({ type: '', text: '' });

  // Fetch rates on component mount
  useEffect(() => {
    fetchRates();
  }, []);

  // Effect to auto-dismiss success messages after 3 seconds
  useEffect(() => {
    if (message.type === 'success') {
      const timer = setTimeout(() => {
        setMessage({ type: '', text: '' });
      }, 3000);
      
      return () => clearTimeout(timer);
    }
  }, [message]);

  const fetchRates = async () => {
    try {
      const authToken = localStorage.getItem('authToken');
      const response = await fetch('https://api.dmbossbusiness.com/api/v1/admin/rates', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${authToken}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        const data = await response.json();
        if (data.success && data.numeric) {
          // Update form data with the rates from the numeric object
          setFormData({
            SINGLE_ANK: data.numeric.SINGLE_ANK?.toString() || '',
            JODI: data.numeric.JODI?.toString() || '',
            SINGLE_PATTI: data.numeric.SINGLE_PATTI?.toString() || '',
            DOUBLE_PATTI: data.numeric.DOUBLE_PATTI?.toString() || '',
            TRIPLE_PATTI: data.numeric.TRIPLE_PATTI?.toString() || '',
            HALF_SANGAM: data.numeric.HALF_SANGAM?.toString() || '',
            FULL_SANGAM: data.numeric.FULL_SANGAM?.toString() || '',
            GROUP_JODI: data.numeric.GROUP_JODI?.toString() || ''
          });
        }
      } else {
        console.error('Failed to fetch rates');
        setMessage({ type: 'danger', text: 'Failed to fetch existing rates' });
      }
    } catch (error) {
      console.error('Error fetching rates:', error);
      setMessage({ type: 'danger', text: 'Error fetching existing rates' });
    } finally {
      setFetching(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      // Prepare data for API - convert to the expected format
      const apiData = Object.keys(formData).map(key => ({
        gameName: key,
        rate: formData[key] ? parseFloat(formData[key]) : 0
      }));

      const authToken = localStorage.getItem('authToken');
      const response = await fetch('https://api.dmbossbusiness.com/api/v1/admin/rates', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${authToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(apiData)
      });

      const data = await response.json();

      if (data.success) {
        setMessage({ type: 'success', text: data.message || 'Game rates have been saved successfully!' });
      } else {
        setMessage({ type: 'danger', text: data.message || 'Failed to save game rates' });
      }
    } catch (error) {
      console.error('Error submitting rates:', error);
      setMessage({ type: 'danger', text: 'Error submitting rates' });
    } finally {
      setLoading(false);
    }
  };

  // Helper function to format field names for display
  const formatFieldName = (fieldName) => {
    return fieldName
      .toLowerCase()
      .split('_')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  if (fetching) {
    return (
      <div className="d-flex justify-content-center mt-4">
        <CCard style={{ width: '100%', maxWidth: '800px', backgroundColor: 'white' }}>
          <CCardBody className="p-4 text-center">
            <CSpinner color="primary" />
            <div className="mt-2">Loading rates...</div>
          </CCardBody>
        </CCard>
      </div>
    );
  }

  return (
    <div className="d-flex justify-content-center mt-4">
      <CCard style={{ width: '100%', maxWidth: '1000px', backgroundColor: 'white' }}>
        <CCardHeader className='text-white text-center py-2' style={{backgroundColor:'#c97405ff'}}>
          <h6 className="mb-0">Game Rates</h6>
        </CCardHeader>
        <CCardBody className="p-4">
          {message.text && (
            <CAlert color={message.type} className="mb-4">
              {message.text}
            </CAlert>
          )}
          
          <CForm onSubmit={handleSubmit}>
            <CRow>
              <CCol md={6} className="mb-3">
                <CFormLabel className="fw-bold">{formatFieldName('SINGLE_ANK')}</CFormLabel>
                <CFormInput
                  type="number"
                  name="SINGLE_ANK"
                  value={formData.SINGLE_ANK}
                  onChange={handleChange}
                  step="0.01"
                  min="0"
                  required
                />
              </CCol>
              <CCol md={6} className="mb-3">
                <CFormLabel className="fw-bold">{formatFieldName('JODI')}</CFormLabel>
                <CFormInput
                  type="number"
                  name="JODI"
                  value={formData.JODI}
                  onChange={handleChange}
                  step="0.01"
                  min="0"
                  required
                />
              </CCol>
            </CRow>

            <CRow>
              <CCol md={6} className="mb-3">
                <CFormLabel className="fw-bold">{formatFieldName('SINGLE_PATTI')}</CFormLabel>
                <CFormInput
                  type="number"
                  name="SINGLE_PATTI"
                  value={formData.SINGLE_PATTI}
                  onChange={handleChange}
                  step="0.01"
                  min="0"
                  required
                />
              </CCol>
              <CCol md={6} className="mb-3">
                <CFormLabel className="fw-bold">{formatFieldName('DOUBLE_PATTI')}</CFormLabel>
                <CFormInput
                  type="number"
                  name="DOUBLE_PATTI"
                  value={formData.DOUBLE_PATTI}
                  onChange={handleChange}
                  step="0.01"
                  min="0"
                  required
                />
              </CCol>
            </CRow>

            <CRow>
              <CCol md={6} className="mb-3">
                <CFormLabel className="fw-bold">{formatFieldName('TRIPLE_PATTI')}</CFormLabel>
                <CFormInput
                  type="number"
                  name="TRIPLE_PATTI"
                  value={formData.TRIPLE_PATTI}
                  onChange={handleChange}
                  step="0.01"
                  min="0"
                  required
                />
              </CCol>
              <CCol md={6} className="mb-3">
                <CFormLabel className="fw-bold">{formatFieldName('HALF_SANGAM')}</CFormLabel>
                <CFormInput
                  type="number"
                  name="HALF_SANGAM"
                  value={formData.HALF_SANGAM}
                  onChange={handleChange}
                  step="0.01"
                  min="0"
                  required
                />
              </CCol>
            </CRow>

            <CRow>
              <CCol md={6} className="mb-3">
                <CFormLabel className="fw-bold">{formatFieldName('FULL_SANGAM')}</CFormLabel>
                <CFormInput
                  type="number"
                  name="FULL_SANGAM"
                  value={formData.FULL_SANGAM}
                  onChange={handleChange}
                  step="0.01"
                  min="0"
                  required
                />
              </CCol>
              <CCol md={6} className="mb-3">
                <CFormLabel className="fw-bold">{formatFieldName('GROUP_JODI')}</CFormLabel>
                <CFormInput
                  type="number"
                  name="GROUP_JODI"
                  value={formData.GROUP_JODI}
                  onChange={handleChange}
                  step="0.01"
                  min="0"
                  required
                />
              </CCol>
            </CRow>

            <CRow>
              <CCol className="d-flex justify-content-center mt-4">
                <CButton 
                  type="submit" 
                  color="success" 
                  disabled={loading}
                  style={{ 
                    color: 'white', 
                    padding: '10px 30px',
                    fontWeight: 'bold'
                  }}
                >
                  {loading ? <CSpinner size="sm" /> : 'Submit'}
                </CButton>
              </CCol>
            </CRow>
          </CForm>
        </CCardBody>
      </CCard>
    </div>
  );
};

export default GameRate;