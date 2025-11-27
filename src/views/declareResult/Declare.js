import React, { useState, useEffect, useRef } from 'react';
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
  CFormSelect,
  CSpinner,
  CAlert,
  CInputGroup
} from '@coreui/react';
import CIcon from '@coreui/icons-react';
import { cilX, cilWindowMaximize, cilWindowMinimize } from '@coreui/icons';
import DeclareResultList from './DeclareResultList';
import axios from 'axios';

const Declare = () => {
   const getTodayDate = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const [formData, setFormData] = useState({
    date: getTodayDate(),
    market: '',
    session: 'open',
    openPanna: '',
    openDigit: '',
    closePanna: '',
    closeDigit: ''
  });
  
  const [isMinimized, setIsMinimized] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [marketOptions, setMarketOptions] = useState([]);
  const [pannaOptions, setPannaOptions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [showMarketDropdown, setShowMarketDropdown] = useState(false);
  const [showOpenPannaDropdown, setShowOpenPannaDropdown] = useState(false);
  const [showClosePannaDropdown, setShowClosePannaDropdown] = useState(false);
  const [marketSearchTerm, setMarketSearchTerm] = useState('');
  const [openPannaSearchTerm, setOpenPannaSearchTerm] = useState('');
  const [closePannaSearchTerm, setClosePannaSearchTerm] = useState('');
  const marketDropdownRef = useRef(null);
  const openPannaDropdownRef = useRef(null);
  const closePannaDropdownRef = useRef(null);

  // Panna options (all possible panna values)
  const allPannaOptions = [
    '100', '119', '155', '227', '335', '344', '399', '588', '669', '200',
    '110', '228', '255', '336', '499', '660', '688', '778', '300', '166',
    '229', '337', '355', '445', '599', '779', '788', '400', '112', '220',
    '266', '338', '446', '455', '699', '770', '500', '113', '122', '177',
    '339', '366', '447', '799', '889', '600', '114', '277', '330', '448',
    '466', '556', '880', '899', '700', '115', '133', '188', '223', '377',
    '449', '557', '566', '800', '116', '224', '233', '288', '440', '477',
    '558', '990', '900', '117', '144', '199', '225', '388', '559', '577',
    '667', '550', '668', '244', '299', '226', '488', '677', '118', '334',
    '128', '137', '146', '236', '245', '290', '380', '470', '489', '560',
    '678', '579', '129', '138', '147', '156', '237', '246', '345', '390',
    '480', '570', '679', '120', '139', '148', '157', '238', '247', '256',
    '346', '490', '580', '670', '689', '130', '149', '158', '167', '239',
    '248', '257', '347', '356', '590', '680', '789', '140', '159', '168',
    '230', '249', '258', '267', '348', '357', '456', '690', '780', '123',
    '150', '169', '178', '240', '259', '268', '349', '358', '457', '367',
    '790', '124', '160', '179', '250', '269', '278', '340', '359', '368',
    '458', '467', '890', '125', '134', '170', '189', '260', '279', '350',
    '369', '378', '459', '567', '468', '126', '135', '180', '234', '270',
    '289', '360', '379', '450', '469', '478', '568', '127', '136', '145',
    '190', '235', '280', '370', '479', '460', '569', '389', '578', '589',
    '000', '111', '222', '333', '444', '555', '666', '777', '888', '999'
  ];

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (marketDropdownRef.current && !marketDropdownRef.current.contains(event.target)) {
        setShowMarketDropdown(false);
      }
      if (openPannaDropdownRef.current && !openPannaDropdownRef.current.contains(event.target)) {
        setShowOpenPannaDropdown(false);
      }
      if (closePannaDropdownRef.current && !closePannaDropdownRef.current.contains(event.target)) {
        setShowClosePannaDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Fetch games/markets from API
  useEffect(() => {
    const fetchGames = async () => {
      try {
        const token = localStorage.getItem('authToken');
        const response = await axios.get('https://api.dmbossbusiness.com/api/v1/games/games', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        
        
        if (response.data && response.data.success === 1 && Array.isArray(response.data.games)) {
          // Filter only active games and map to options
          const activeGames = response.data.games
            .filter(game => game.active)
            .map(game => ({
              value: game._id,
              label: game.game
            }));
          
          setMarketOptions(activeGames);
        }
      } catch (err) {
        console.error('Error fetching games:', err);
        setMessage({ type: 'danger', text: 'Error fetching market options' });
      }
    };

    fetchGames();
  }, []);

  // Prepare panna options
  useEffect(() => {
    const options = allPannaOptions.map(panna => ({
      value: panna,
      label: panna
    }));
    setPannaOptions(options);
  }, []);

  // Auto-hide message after 3 seconds
  useEffect(() => {
    if (message.text) {
      const timer = setTimeout(() => {
        setMessage({ type: '', text: '' });
      }, 3000);
      
      return () => clearTimeout(timer);
    }
  }, [message]);

  // Format date to DD/MM/YYYY
  const formatDate = (dateString) => {
    if (!dateString) return '';
    
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    
    return `${day}/${month}/${year}`;
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));

    // Calculate digit when panna changes - get the last digit of the sum
    if ((field === 'openPanna' || field === 'closePanna') && value) {
      const total = value.split('').reduce((sum, num) => sum + parseInt(num), 0);
      const lastDigit = total.toString().slice(-1); // Get the last digit
      
      if (field === 'openPanna') {
        setFormData(prev => ({
          ...prev,
          openDigit: lastDigit
        }));
      } else {
        setFormData(prev => ({
          ...prev,
          closeDigit: lastDigit
        }));
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });
    
    try {
      const token = localStorage.getItem('authToken');
      const formattedDate = formatDate(formData.date);
      
      const payload = {
        resultDate: formattedDate, // Use formatted date with slashes
        market: formData.market,
        session: formData.session.toUpperCase(),
      };

      // Add appropriate fields based on session
      if (formData.session === 'open') {
        payload.open = formData.openDigit;
        payload.open_panna = formData.openPanna;
      } else {
        payload.close = formData.closeDigit;
        payload.close_panna = formData.closePanna;
      }

      const response = await axios.post('https://api.dmbossbusiness.com/api/v1/admin/results/declare', payload, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      if (response.data.success) {
        setMessage({ type: 'success', text: 'Result declared successfully!' });
        
        // Reset form completely
        setFormData({
          date: '',
          market: '',
          session: 'open',
          openPanna: '',
          openDigit: '',
          closePanna: '',
          closeDigit: ''
        });
      } else {
        setMessage({ type: 'danger', text: 'Failed to declare result: ' + response.data.message });
      }
    } catch (err) {
      console.error('Error declaring result:', err);
      setMessage({ 
        type: 'danger', 
        text: 'Error declaring result: ' + (err.response?.data?.message || err.message) 
      });
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    if (formData.session === 'open') {
      setFormData(prev => ({
        ...prev,
        openPanna: '',
        openDigit: ''
      }));
      setOpenPannaSearchTerm('');
    } else {
      setFormData(prev => ({
        ...prev,
        closePanna: '',
        closeDigit: ''
      }));
      setClosePannaSearchTerm('');
    }
  };

  const toggleMinimize = () => {
    setIsMinimized(!isMinimized);
  };

  const handleClose = () => {
    setIsVisible(false);
  };

  // Filter market options based on search term
  const filteredMarketOptions = marketOptions.filter(option => 
    option.label.toLowerCase().includes(marketSearchTerm.toLowerCase())
  );

  // Filter panna options based on search term
  const filteredOpenPannaOptions = pannaOptions.filter(option => 
    option.label.toLowerCase().includes(openPannaSearchTerm.toLowerCase())
  );

  const filteredClosePannaOptions = pannaOptions.filter(option => 
    option.label.toLowerCase().includes(closePannaSearchTerm.toLowerCase())
  );

  if (!isVisible) {
    return (
      <CContainer>
        <h4>Declare Result</h4>
        <CButton 
          color="secondary" 
          variant="outline" 
          onClick={() => setIsVisible(true)}
          className="mb-3"
        >
          Show Filters
        </CButton>
        <DeclareResultList />
      </CContainer>
    );
  }

  return (
    <CContainer>
      <h4>Declare Result</h4>
      
      {message.text && (
        <CAlert color={message.type} className="mb-3">
          {message.text}
        </CAlert>
      )}
      
      <CCard>
        <CCardHeader className="d-flex justify-content-between align-items-center">
          <h6 className="mb-0">Declare Result</h6>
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
              {/* First Row: Date, Market */}
              <CRow className="mb-3">
                <CCol md={6}>
                  <div className="form-group">
                    <label htmlFor="date" className="form-label">Date</label>
                    <CFormInput
                      type="date"
                      id="date"
                      value={formData.date}
                      onChange={(e) => handleInputChange('date', e.target.value)}
                      required
                    />
                  </div>
                </CCol>
                
                <CCol md={6}>
                  <div className="form-group" ref={marketDropdownRef}>
                    <label className="form-label">Market</label>
                    <div className="dropdown">
                      <button
                        className="form-select text-start"
                        type="button"
                        onClick={() => setShowMarketDropdown(!showMarketDropdown)}
                        style={{ textAlign: 'left' }}
                      >
                        {formData.market ? 
                          marketOptions.find(opt => opt.value === formData.market)?.label || 'Select Market' : 
                          'Select Market'}
                      </button>
                      
                      {showMarketDropdown && (
                        <div 
                          className="dropdown-menu show w-100 p-0" 
                          style={{maxHeight: '300px', overflowY: 'auto'}}
                        >
                          {/* Market options list without search box */}
                          <div style={{maxHeight: '300px', overflowY: 'auto'}}>
                            {marketOptions.length > 0 ? (
                              marketOptions.map(option => (
                                <button
                                  key={option.value}
                                  className="dropdown-item"
                                  type="button"
                                  onClick={() => {
                                    handleInputChange('market', option.value);
                                    setShowMarketDropdown(false);
                                  }}
                                >
                                  {option.label}
                                </button>
                              ))
                            ) : (
                              <div className="dropdown-item-text text-muted text-center py-2">
                                No markets found
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </CCol>
              </CRow>

              {/* Session Dropdown */}
              <CRow className="mb-3">
                <CCol md={6}>
                  <div className="form-group">
                    <label htmlFor="session" className="form-label">Session</label>
                    <CFormSelect
                      id="session"
                      value={formData.session}
                      onChange={(e) => handleInputChange('session', e.target.value)}
                      required
                    >
                      <option value="open">Open Session</option>
                      <option value="close">Close Session</option>
                    </CFormSelect>
                  </div>
                </CCol>
              </CRow>
              
              {/* Panna and Digit Fields */}
              {formData.session === 'open' ? (
                <CRow className="mb-3">
                  <CCol md={6}>
                    <div className="form-group" ref={openPannaDropdownRef}>
                      <label className="form-label">Open Panna</label>
                      <div className="dropdown">
                        <button
                          className="form-select text-start"
                          type="button"
                          onClick={() => setShowOpenPannaDropdown(!showOpenPannaDropdown)}
                          style={{ textAlign: 'left' }}
                        >
                          {formData.openPanna || 'Select Panna'}
                        </button>
                        
                        {showOpenPannaDropdown && (
                          <div 
                            className="dropdown-menu show w-100 p-0" 
                            style={{maxHeight: '300px', overflowY: 'auto'}}
                          >
                            {/* Search box at the top of dropdown */}
                            <div className="p-2 border-bottom bg-light">
                              <CInputGroup>
                                <CFormInput
                                  placeholder="Search panna..."
                                  value={openPannaSearchTerm}
                                  onChange={(e) => setOpenPannaSearchTerm(e.target.value)}
                                  autoFocus
                                />
                              </CInputGroup>
                            </div>
                            
                            {/* Panna options list */}
                            <div style={{maxHeight: '250px', overflowY: 'auto'}}>
                              {filteredOpenPannaOptions.length > 0 ? (
                                filteredOpenPannaOptions.map(option => (
                                  <button
                                    key={option.value}
                                    className="dropdown-item"
                                    type="button"
                                    onClick={() => {
                                      handleInputChange('openPanna', option.value);
                                      setShowOpenPannaDropdown(false);
                                      setOpenPannaSearchTerm('');
                                    }}
                                  >
                                    {option.label}
                                  </button>
                                ))
                              ) : (
                                <div className="dropdown-item-text text-muted text-center py-2">
                                  No panna found
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </CCol>
                  
                  <CCol md={6}>
                    <div className="form-group">
                      <label htmlFor="openDigit" className="form-label">Open Digit</label>
                      <CFormInput
                        type="text"
                        id="openDigit"
                        value={formData.openDigit}
                        onChange={(e) => handleInputChange('openDigit', e.target.value)}
                        maxLength={1}
                        readOnly
                        required
                      />
                    </div>
                  </CCol>
                </CRow>
              ) : (
                <CRow className="mb-3">
                  <CCol md={6}>
                    <div className="form-group" ref={closePannaDropdownRef}>
                      <label className="form-label">Close Panna</label>
                      <div className="dropdown">
                        <button
                          className="form-select text-start"
                          type="button"
                          onClick={() => setShowClosePannaDropdown(!showClosePannaDropdown)}
                          style={{ textAlign: 'left' }}
                        >
                          {formData.closePanna || 'Select Panna'}
                        </button>
                        
                        {showClosePannaDropdown && (
                          <div 
                            className="dropdown-menu show w-100 p-0" 
                            style={{maxHeight: '300px', overflowY: 'auto'}}
                          >
                            {/* Search box at the top of dropdown */}
                            <div className="p-2 border-bottom bg-light">
                              <CInputGroup>
                                <CFormInput
                                  placeholder="Search panna..."
                                  value={closePannaSearchTerm}
                                  onChange={(e) => setClosePannaSearchTerm(e.target.value)}
                                  autoFocus
                                />
                              </CInputGroup>
                            </div>
                            
                            {/* Panna options list */}
                            <div style={{maxHeight: '250px', overflowY: 'auto'}}>
                              {filteredClosePannaOptions.length > 0 ? (
                                filteredClosePannaOptions.map(option => (
                                  <button
                                    key={option.value}
                                    className="dropdown-item"
                                    type="button"
                                    onClick={() => {
                                      handleInputChange('closePanna', option.value);
                                      setShowClosePannaDropdown(false);
                                      setClosePannaSearchTerm('');
                                    }}
                                  >
                                    {option.label}
                                  </button>
                                ))
                              ) : (
                                <div className="dropdown-item-text text-muted text-center py-2">
                                  No panna found
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </CCol>
                  
                  <CCol md={6}>
                    <div className="form-group">
                      <label htmlFor="closeDigit" className="form-label">Close Digit</label>
                      <CFormInput
                        type="text"
                        id="closeDigit"
                        value={formData.closeDigit}
                        onChange={(e) => handleInputChange('closeDigit', e.target.value)}
                        maxLength={1}
                        readOnly
                        required
                      />
                    </div>
                  </CCol>
                </CRow>
              )}

              {/* Save Button */}
              <CRow>
                <CCol md={12}>
                  <div className="d-flex gap-2">
                    <CButton 
                      type="submit" 
                      color="success"
                      className='text-white'
                      disabled={loading}
                      style={{ whiteSpace: 'nowrap' }}
                    >
                      {loading ? (
                        <>
                          <CSpinner size="sm" /> Declaring...
                        </>
                      ) : (
                        'Declare Result'
                      )}
                    </CButton>
                    <CButton 
                      type="button" 
                      color="secondary"
                      onClick={handleClear}
                    >
                      Clear
                    </CButton>
                  </div>
                </CCol>
              </CRow>
            </CForm>
          </CCardBody>
        )}
      </CCard>

      <DeclareResultList />
    </CContainer>
  );
};

export default Declare;