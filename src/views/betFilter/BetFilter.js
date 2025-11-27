import React, { useState } from 'react';
import {
  CForm,
  CRow,
  CCol,
  CFormInput,
  CButton,
  CCard,
  CCardBody,
  CCardHeader,
  CContainer,
  CFormSelect
} from '@coreui/react';
import CIcon from '@coreui/icons-react';
import { cilX, cilWindowMaximize, cilWindowMinimize } from '@coreui/icons';
import BetFilterList from './BetFilterList';

const BetFilter = () => {
  const [formData, setFormData] = useState({
    date: '',
    amount: '',
    game: ''
  });
  
  const [isMinimized, setIsMinimized] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  // Sample game options
  const gameOptions = [
    { value: '', label: 'Select Game' },
    { value: 'singlepatti', label: 'Single Patti' },
    { value: 'doublepatti', label: 'Double Patti' },
    { value: 'bulksp', label: 'Bulk Sp' },
    { value: 'bulkdp', label: 'Bulk Dp' },
    
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert(`Filters Applied: Date - ${formData.date}, Amount - ${formData.amount}, Game - ${formData.game}`);
  };

  const handleClear = () => {
    setFormData({
      date: '',
      amount: '',
      game: ''
    });
  };

  const toggleMinimize = () => {
    setIsMinimized(!isMinimized);
  };

  const handleClose = () => {
    setIsVisible(false);
  };

  if (!isVisible) {
    return (
      <CContainer>
        <h4>Bet Report</h4>
        <CButton 
          color="secondary" 
          variant="outline" 
          onClick={() => setIsVisible(true)}
          className="mb-3"
        >
          Show Filters
        </CButton>
      </CContainer>
    );
  }

  return (
    <CContainer>
    <h4>Bet Report</h4>
      <CCard>
        <CCardHeader className="d-flex justify-content-between align-items-center">
          <h6 className="mb-0">Filters</h6>
          <div>
            <CButton
              color="link"
              size="sm"
              className="text-dark p-1 me-1"
              onClick={toggleMinimize}
              title={isMinimized ? "Maximize" : "Minimize"}
            >
              <CIcon icon={isMinimized ? cilWindowMaximize : cilWindowMinimize} />
            </CButton>
            <CButton
              color="link"
              size="sm"
              className="text-dark p-1"
              onClick={handleClose}
              title="Close"
            >
              <CIcon icon={cilX} />
            </CButton>
          </div>
        </CCardHeader>
        
        {!isMinimized && (
          <CCardBody>
            <CForm onSubmit={handleSubmit}>
              <CRow className="g-3 align-items-end">
                <CCol md={3}>
                  <CFormInput
                    type="date"
                    id="date"
                    label="Date"
                    value={formData.date}
                    onChange={(e) => handleInputChange('date', e.target.value)}
                  />
                </CCol>
                
                <CCol md={3}>
                  <CFormInput
                    type="number"
                    id="amount"
                    label="Amount"
                    value={formData.amount}
                    onChange={(e) => handleInputChange('amount', e.target.value)}
                    placeholder="Enter amount"
                  />
                </CCol>
                
                <CCol md={3}>
                  <CFormSelect
                    id="game"
                    label="Game"
                    value={formData.game}
                    onChange={(e) => handleInputChange('game', e.target.value)}
                    options={gameOptions}
                  />
                </CCol>
                
                <CCol md={3} className="d-flex align-items-end">
                  <div className="d-flex gap-2" style={{ paddingBottom: '2px' }}>
                    <CButton 
                      type="submit" 
                      color="success"
                      className='text-white'
                    >
                      Submit
                    </CButton>
                  </div>
                </CCol>
              </CRow>
            </CForm>
          </CCardBody>
        )}
      </CCard>
      <BetFilterList />
    </CContainer>
  );
};

export default BetFilter;
