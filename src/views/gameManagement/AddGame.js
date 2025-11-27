import React, { useState } from 'react';
import {
  CContainer,
  CRow,
  CCol,
  CCard,
  CCardBody,
  CForm,
  CFormLabel,
  CFormInput,
  CFormSelect,
  CButton
} from '@coreui/react';
import axios from 'axios';
import config from '../../config';

const AddGame = ({ onClose, onAddGame }) => {
  const [formData, setFormData] = useState({
    game: '',
    bazar: '',
    open: '',
    close: ''
  });

  const [hasSpecialTiming, setHasSpecialTiming] = useState('no');
  const [perDay, setPerDay] = useState({
    SUNDAY: { timetype: 'open', openTime: '', closeTime: '' },
    MONDAY: { timetype: 'open', openTime: '', closeTime: '' },
    TUESDAY: { timetype: 'open', openTime: '', closeTime: '' },
    WEDNESDAY: { timetype: 'open', openTime: '', closeTime: '' },
    THURSDAY: { timetype: 'open', openTime: '', closeTime: '' },
    FRIDAY: { timetype: 'open', openTime: '', closeTime: '' },
    SATURDAY: { timetype: 'open', openTime: '', closeTime: '' }
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updatedFormData = { ...formData, [name]: value };
    
    // If market name is changing, update bazar name to match
    if (name === 'game') {
      updatedFormData.bazar = value;
    }
    
    setFormData(updatedFormData);

    // When main open/close times change, update all open days with these values
    if ((name === 'open' || name === 'close') && hasSpecialTiming === 'yes') {
      const updatedPerDay = { ...perDay };
      Object.keys(updatedPerDay).forEach(day => {
        if (updatedPerDay[day].timetype === 'open') {
          if (name === 'open') {
            updatedPerDay[day].openTime = value;
          } else if (name === 'close') {
            updatedPerDay[day].closeTime = value;
          }
        }
      });
      setPerDay(updatedPerDay);
    }
  };

  const handleDayChange = (day, field, value) => {
    const updatedPerDay = { ...perDay };
    
    if (field === 'timetype') {
      updatedPerDay[day].timetype = value;
      // When changing to open, set default times from main form
      if (value === 'open') {
        updatedPerDay[day].openTime = formData.open;
        updatedPerDay[day].closeTime = formData.close;
      } else {
        // When changing to close, clear the times
        updatedPerDay[day].openTime = '';
        updatedPerDay[day].closeTime = '';
      }
    } else {
      updatedPerDay[day][field] = value;
    }
    
    setPerDay(updatedPerDay);
  };

  const formatDaysString = () => {
    if (hasSpecialTiming === 'no') {
      return 'null';
    }

    const daysArray = [];
    const daysOrder = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'];
    
    daysOrder.forEach(day => {
      const dayData = perDay[day];
      if (dayData.timetype === 'open') {
        const openTime = dayData.openTime || formData.open;
        const closeTime = dayData.closeTime || formData.close;
        if (openTime && closeTime) {
          daysArray.push(`${day}(${openTime}-${closeTime})`);
        }
      }
    });

    return daysArray.length > 0 ? daysArray.join(',') : 'null';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const token = localStorage.getItem('authToken');
      const daysValue = formatDaysString();
      
      const payload = {
        ...formData,
        days: daysValue
      };

      console.log('Sending payload:', payload);

      const response = await axios.post(`${config.baseURL}/games/games`, payload, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      
      if (response.data.message === 'Game added successfully') {
        alert('Game added successfully!');
        onAddGame(response.data.game);
        onClose();
      } else {
        alert('Failed to add game: ' + response.data.message);
      }
    } catch (err) {
      console.error('Error adding game:', err.response?.data || err.message);
      alert('Error adding game: ' + (err.response?.data?.message || err.message));
    }
  };

  // Update perDay when special timing is enabled
  const handleSpecialTimingChange = (value) => {
    setHasSpecialTiming(value);
    
    if (value === 'yes') {
      // Initialize all days with main form times when enabling special timing
      const updatedPerDay = { ...perDay };
      Object.keys(updatedPerDay).forEach(day => {
        if (updatedPerDay[day].timetype === 'open') {
          updatedPerDay[day].openTime = formData.open;
          updatedPerDay[day].closeTime = formData.close;
        }
      });
      setPerDay(updatedPerDay);
    }
  };

  return (
    <CContainer>
      <CRow className="justify-content-center">
        <CCol md={12}>
          <CCard style={{backgroundColor:'#fff', border: 'none'}}>
            <CCardBody className="p-4">
              <CForm onSubmit={handleSubmit}>
                {/* Game Name */}
                <CRow className="mb-4">
                  <CCol md={6}>
                    <CFormLabel className="fw-bold text-dark">Market Name</CFormLabel>
                    <CFormInput
                      type="text"
                      name="game"
                      value={formData.game}
                      onChange={handleChange}
                      required
                    />
                  </CCol>
                  <CCol md={6}>
                    <CFormLabel className="fw-bold text-dark">Bazar Name</CFormLabel>
                    <CFormInput
                      type="text"
                      name="bazar"
                      value={formData.bazar}
                      onChange={handleChange}
                      required
                    />
                  </CCol>
                </CRow>

                {/* Regular Open/Close Time */}
                <CRow className="mb-4">
                  <CCol md={6}>
                    <CFormLabel className="fw-bold text-dark">Open Time</CFormLabel>
                    <CFormInput
                      type="time"
                      name="open"
                      value={formData.open}
                      onChange={handleChange}
                      required
                    />
                  </CCol>
                  <CCol md={6}>
                    <CFormLabel className="fw-bold text-dark">Close Time</CFormLabel>
                    <CFormInput
                      type="time"
                      name="close"
                      value={formData.close}
                      onChange={handleChange}
                      required
                    />
                  </CCol>
                </CRow>

                {/* Special Timing Toggle */}
                <CRow className="mb-4">
                  <CCol md={12}>
                    <CFormLabel className="fw-bold text-dark">Does market have special timing?</CFormLabel>
                    <CFormSelect
                      value={hasSpecialTiming}
                      onChange={(e) => handleSpecialTimingChange(e.target.value)}
                    >
                      <option value="no">No</option>
                      <option value="yes">Yes</option>
                    </CFormSelect>
                  </CCol>
                </CRow>

                {/* Special Timings for Each Day */}
                {hasSpecialTiming === 'yes' && (
                  <div className="mb-4">
                    <h6 className="fw-bold mb-3 text-dark">Timings (Default values from above will be used)</h6>
                    {Object.entries(perDay).map(([day, data]) => (
                      <CRow key={day} className="mb-3 align-items-center">
                        <CCol md={2}>
                          <CFormLabel className="fw-bold text-dark">{day}</CFormLabel>
                        </CCol>
                        <CCol md={3}>
                          <CFormLabel className="fw-bold small text-dark">Status</CFormLabel>
                          <CFormSelect
                            value={data.timetype}
                            onChange={(e) => handleDayChange(day, 'timetype', e.target.value)}
                          >
                            <option value="open">Open</option>
                            <option value="close">Closed</option>
                          </CFormSelect>
                        </CCol>
                        {data.timetype === 'open' && (
                          <>
                            <CCol md={3}>
                              <CFormLabel className="text-dark">Open Time</CFormLabel>
                              <CFormInput
                                type="time"
                                value={data.openTime}
                                onChange={(e) => handleDayChange(day, 'openTime', e.target.value)}
                              />
                            </CCol>
                            <CCol md={3}>
                              <CFormLabel className="text-dark">Close Time</CFormLabel>
                              <CFormInput
                                type="time"
                                value={data.closeTime}
                                onChange={(e) => handleDayChange(day, 'closeTime', e.target.value)}
                              />
                            </CCol>
                          </>
                        )}
                      </CRow>
                    ))}
                  </div>
                )}

                {/* Buttons */}
                <CRow className="mt-4">
                  <CCol className="d-flex justify-content-between">
                    <CButton
                      color="secondary"
                      onClick={onClose}
                      className="px-4 text-white"
                    >
                      Close
                    </CButton>
                    <CButton
                      type="submit"
                      color="success"
                      className="px-4 text-white"
                    >
                      Save Changes
                    </CButton>
                  </CCol>
                </CRow>
              </CForm>
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>
    </CContainer>
  );
};

export default AddGame;