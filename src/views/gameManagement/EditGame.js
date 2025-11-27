import React, { useState, useEffect } from 'react';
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
  CButton,
  CModal,
  CModalHeader,
  CModalTitle,
  CModalBody
} from '@coreui/react';
import axios from 'axios';

const EditGame = ({ gameId, visible, onClose, onUpdateGame }) => {
  const [formData, setFormData] = useState({
    game: '',
    bazar: '',
    open: '',
    close: '',
    active: true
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

  const [loading, setLoading] = useState(false);
  const [initialData, setInitialData] = useState(null);

  useEffect(() => {
    if (gameId && visible) {
      fetchGameData();
    }
  }, [gameId, visible]);

  const fetchGameData = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('authToken');
      
      // Fetch all games
      const response = await axios.get('https://api.dmbossbusiness.com/api/v1/games/games', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      
      // Access the games array from the response
      const gamesData = response.data.games || [];
      
      // Find the specific game by ID
      const gameData = gamesData.find(game => game._id === gameId);
      
      if (!gameData) {
        throw new Error('Game not found');
      }
      
      setInitialData(gameData);
      
      setFormData({
        game: gameData.game || '',
        bazar: gameData.bazar || '',
        open: gameData.open || '',
        close: gameData.close || '',
        active: gameData.active
      });

      // Parse the days string
      const parsedDays = parseDaysString(gameData.days);
      setPerDay(parsedDays);

      // Check if special timing is enabled
      setHasSpecialTiming(gameData.days && gameData.days !== 'null' ? 'yes' : 'no');
    } catch (err) {
      console.error('Error fetching game data:', err);
      alert('Error fetching game data: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const parseDaysString = (daysString) => {
    const defaultDays = {
      SUNDAY: { timetype: 'close', openTime: '', closeTime: '' },
      MONDAY: { timetype: 'close', openTime: '', closeTime: '' },
      TUESDAY: { timetype: 'close', openTime: '', closeTime: '' },
      WEDNESDAY: { timetype: 'close', openTime: '', closeTime: '' },
      THURSDAY: { timetype: 'close', openTime: '', closeTime: '' },
      FRIDAY: { timetype: 'close', openTime: '', closeTime: '' },
      SATURDAY: { timetype: 'close', openTime: '', closeTime: '' }
    };

    if (!daysString || daysString === 'null') {
      return defaultDays;
    }

    const dayEntries = daysString.split(',');
    dayEntries.forEach(entry => {
      const match = entry.match(/([A-Z]+)\(([^)]+)\)/);
      if (match) {
        const day = match[1];
        const times = match[2].split('-');
        if (times.length === 2) {
          defaultDays[day] = {
            timetype: 'open',
            openTime: times[0],
            closeTime: times[1]
          };
        }
      }
    });

    return defaultDays;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleDayChange = (day, field, value) => {
    const updatedPerDay = { ...perDay };
    updatedPerDay[day][field] = value;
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
      const payload = {
        ...formData,
        days: formatDaysString()
      };

      console.log('Updating with payload:', payload);

      const response = await axios.put(
        `https://api.dmbossbusiness.com/api/v1/games/games/${gameId}`,
        payload,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      
      // Check for success based on the response structure
      if (response.data && response.data.message && response.data.message.includes("successfully")) {
        alert('Game updated successfully!');
        // Pass the updated game data (assuming it's in the response)
        onUpdateGame(response.data.game || response.data);
        onClose();
      } else {
        alert('Failed to update game: ' + (response.data.message || 'Unknown error'));
      }
    } catch (err) {
      console.error('Error updating game:', err.response?.data || err.message);
      alert('Error updating game: ' + (err.response?.data?.message || err.message));
    }
  };

  const handleReset = () => {
    if (initialData) {
      setFormData({
        game: initialData.game || '',
        bazar: initialData.bazar || '',
        open: initialData.open || '',
        close: initialData.close || '',
        active: initialData.active
      });

      const parsedDays = parseDaysString(initialData.days);
      setPerDay(parsedDays);

      setHasSpecialTiming(initialData.days && initialData.days !== 'null' ? 'yes' : 'no');
    }
    alert('Form reset to original values');
  };

  if (loading) {
    return (
      <CModal visible={visible} onClose={onClose} size="lg">
        <CModalHeader>
          <CModalTitle>Edit Game</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <div className="text-center p-4">Loading game data...</div>
        </CModalBody>
      </CModal>
    );
  }

  return (
    <CModal visible={visible} onClose={onClose} size="lg">
      <CModalHeader>
        <CModalTitle>Edit Game</CModalTitle>
      </CModalHeader>
      <CModalBody>
        <CContainer fluid>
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

                    {/* Status */}
                    <CRow className="mb-4">
                      <CCol md={6}>
                        <CFormLabel className="fw-bold text-dark">Status</CFormLabel>
                        <CFormSelect
                          name="active"
                          value={formData.active}
                          onChange={(e) => handleChange({
                            target: { name: 'active', value: e.target.value === 'true' }
                          })}
                        >
                          <option value={true}>Active</option>
                          <option value={false}>Inactive</option>
                        </CFormSelect>
                      </CCol>
                    </CRow>

                    {/* Special Timing Toggle */}
                    <CRow className="mb-4">
                      <CCol md={12}>
                        <CFormLabel className="fw-bold text-dark">Does market have special timing?</CFormLabel>
                        <CFormSelect
                          value={hasSpecialTiming}
                          onChange={(e) => setHasSpecialTiming(e.target.value)}
                        >
                          <option value="no">No</option>
                          <option value="yes">Yes</option>
                        </CFormSelect>
                      </CCol>
                    </CRow>

                    {/* Special Timings for Each Day */}
                    {hasSpecialTiming === 'yes' && (
                      <div className="mb-4">
                        <h6 className="fw-bold mb-3 text-dark">Timings</h6>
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
                                    placeholder={formData.open}
                                    required
                                  />
                                </CCol>
                                <CCol md={3}>
                                  <CFormLabel className="text-dark">Close Time</CFormLabel>
                                  <CFormInput
                                    type="time"
                                    value={data.closeTime}
                                    onChange={(e) => handleDayChange(day, 'closeTime', e.target.value)}
                                    placeholder={formData.close}
                                    required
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
                        <div>
                          <CButton
                            color="danger"
                            onClick={onClose}
                            className="px-4 text-white me-2"
                          >
                            Cancel
                          </CButton>
                          <CButton
                            color="warning"
                            onClick={handleReset}
                            className="px-4 text-white"
                          >
                            Reset
                          </CButton>
                        </div>
                        <CButton
                          type="submit"
                          color="success"
                          className="px-4 text-white"
                        >
                          Update Game
                        </CButton>
                      </CCol>
                    </CRow>
                  </CForm>
                </CCardBody>
              </CCard>
            </CCol>
          </CRow>
        </CContainer>
      </CModalBody>
    </CModal>
  );
};

export default EditGame;