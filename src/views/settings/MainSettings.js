// import React, { useState } from 'react';
// import {
//   CForm,
//   CFormLabel,
//   CFormInput,
//   CFormSwitch,
//   CButton,
//   CCol,
//   CRow,
//   CCard,
//   CCardBody,
// } from '@coreui/react';

// const MainSettingsForm = () => {
//   const [formData, setFormData] = useState({
//     daysToKeepBidHistory: '',
//     signupReward: '',
//     minBalanceAfterWithdraw: '',
//     minDeposit: '',
//     maxWithdraw: '',
//     minWithdraw: '',
//     whatsappSupport: false,
//     whatsappNumber: '',
//     whatsappSupportMo: '',
//     withdrawOpenTime: '',
//     withdrawCloseTime: '',
//     upiManualVerify: false,
//     whatsappInReset: false,
//     razorpay: false,
//     otpVerify: false,
//   });

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log(formData);
//     alert('Settings saved successfully!');
//   };

//   return (
//     <div className="d-flex justify-content-center mt-4">
//       <CCard style={{ width: '100%', maxWidth: '700px', backgroundColor: 'white', padding: '20px' }}>
//         <CCardBody>
// <h6
//   className="mb-4 text-center" 
//   style={{
//     backgroundColor: '#5d9cfaff',  
//     padding: '10px',
//     borderRadius: '6px',
//     color:'white'
//   }}
// >Add Value's Limit</h6>

   
//           <CForm onSubmit={handleSubmit}>
//             {/* Days to Keep Bid History */}
//             <CRow className="mb-3">
//               <CCol>
//                 <CFormLabel className="fw-bold">Days to Keep Bid History</CFormLabel>
//                 <CFormInput
//                   type="text"
//                   name="daysToKeepBidHistory"
//                   value={formData.daysToKeepBidHistory}
//                   onChange={handleChange}
                  
//                 />
//               </CCol>
//             </CRow>

//             {/* Signup Reward */}
//             <CRow className="mb-3">
//               <CCol>
//                 <CFormLabel className="fw-bold">Signup Reward</CFormLabel>
//                 <CFormInput
//                   type="text"
//                   name="signupReward"
//                   value={formData.signupReward}
//                   onChange={handleChange}
                  
//                 />
//               </CCol>
//             </CRow>

//             {/* Minimum Balance After Withdraw */}
//             <CRow className="mb-3">
//               <CCol>
//                 <CFormLabel className="fw-bold">Minimum Balance After Withdraw</CFormLabel>
//                 <CFormInput
//                   type="text"
//                   name="minBalanceAfterWithdraw"
//                   value={formData.minBalanceAfterWithdraw}
//                   onChange={handleChange}
                  
//                 />
//               </CCol>
//             </CRow>

//             {/* Minimum Deposit */}
//             <CRow className="mb-3">
//               <CCol>
//                 <CFormLabel className="fw-bold">Minimum Deposit</CFormLabel>
//                 <CFormInput
//                   type="text"
//                   name="minDeposit"
//                   value={formData.minDeposit}
//                   onChange={handleChange}
                  
//                 />
//               </CCol>
//             </CRow>

//             {/* Maximum Withdraw */}
//             <CRow className="mb-3">
//               <CCol>
//                 <CFormLabel className="fw-bold">Maximum Withdraw</CFormLabel>
//                 <CFormInput
//                   type="text"
//                   name="maxWithdraw"
//                   value={formData.maxWithdraw}
//                   onChange={handleChange}
                 
//                 />
//               </CCol>
//             </CRow>

//             {/* Minimum Withdraw */}
//             <CRow className="mb-3">
//               <CCol>
//                 <CFormLabel className="fw-bold">Minimum Withdraw</CFormLabel>
//                 <CFormInput
//                   type="text"
//                   name="minWithdraw"
//                   value={formData.minWithdraw}
//                   onChange={handleChange}
                  
//                 />
//               </CCol>
//             </CRow>
//           </CForm>
//         </CCardBody>
//       </CCard>
//     </div>
//   );
// };

// export default MainSettingsForm;

import React, { useState, useEffect } from 'react';
import {
  CForm,
  CFormLabel,
  CFormInput,
  CFormSelect,
  CButton,
  CCol,
  CRow,
  CCard,
  CCardBody,
  CSpinner,
  CAlert
} from '@coreui/react';
import { CIcon } from '@coreui/icons-react';
import { cilClock } from '@coreui/icons';
import axios from 'axios';

const MainSettingsForm = () => {
  const [formData, setFormData] = useState({
    history_delete_days: '',
    signup_reward: '',
    minBalanceAfterWithdraw: '',
    min_deposit: '',
    min_withdraw: '',
    max_withdraw: '',
    withdraw_times_per_day: '',
    upi: '',
    merchant: '',
    upi_2: '',
    merchant_2: '',
    upi_3: '',
    merchant_3: '',
    whatsapp_active: '0',
    whatsapp: '',
    whatsapp_support: '',
    withdrawOpenTime: '',
    withdrawCloseTime: '',
    verify_upi_payment: '0',
    whatsapp_reset: '0',
    gpay: '',
    phonepe: '',
    paytm: '',
    razorpay: '0',
    otp_verification: '0',
    chat_support: '',
    welcome_msg: '',
    how_to_deposite: '',
    how_to_withdraw: '',
    how_to_play: ''
  });
  
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  // Get auth token from localStorage or your auth context
  const authToken = localStorage.getItem('authToken'); // Adjust based on your auth implementation

  // Function to format time for input[type="time"]
  const formatTimeForInput = (timeString) => {
    if (!timeString) return '';
    
    // If it's already in HH:MM format, return as is
    if (/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/.test(timeString)) {
      return timeString;
    }
    
    // Try to parse various time formats
    const timeParts = timeString.split(':');
    if (timeParts.length >= 2) {
      const hours = timeParts[0].padStart(2, '0');
      const minutes = timeParts[1].padStart(2, '0');
      return `${hours}:${minutes}`;
    }
    
    return '';
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      setLoading(true);
      const response = await axios.get('https://api.dmbossbusiness.com/api/v1/admin/settings', {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });
      
      if (response.data.success) {
        // Map API response to form fields
        const settings = response.data.data;
        setFormData({
          history_delete_days: settings.history_delete_days || '',
          signup_reward: settings.signup_reward || '',
          minBalanceAfterWithdraw: settings.minBalanceAfterWithdraw || '',
          min_deposit: settings.min_deposit || '',
          min_withdraw: settings.min_withdraw || '',
          max_withdraw: settings.max_withdraw || '',
          withdraw_times_per_day: settings.withdraw_times_per_day || '',
          upi: settings.upi || '',
          merchant: settings.merchant || '',
          upi_2: settings.upi_2 || '',
          merchant_2: settings.merchant_2 || '',
          upi_3: settings.upi_3 || '',
          merchant_3: settings.merchant_3 || '',
          whatsapp_active: settings.whatsapp_active || '0',
          whatsapp: settings.whatsapp || '',
          whatsapp_support: settings.whatsapp_support || '',
          withdrawOpenTime: formatTimeForInput(settings.withdrawOpenTime) || '',
          withdrawCloseTime: formatTimeForInput(settings.withdrawCloseTime) || '',
          verify_upi_payment: settings.verify_upi_payment || '0',
          whatsapp_reset: settings.whatsapp_reset || '0',
          gpay: settings.gpay || '',
          phonepe: settings.phonepe || '',
          paytm: settings.paytm || '',
          razorpay: settings.razorpay || '0',
          otp_verification: settings.otp_verification || '0',
          chat_support: settings.chat_support || '',
          welcome_msg: settings.welcome_msg || '',
          how_to_deposite: settings.how_to_deposite || '',
          how_to_withdraw: settings.how_to_withdraw || '',
          how_to_play: settings.how_to_play || ''
        });
      }
    } catch (error) {
      console.error('Error fetching settings:', error);
      setMessage({ type: 'danger', text: 'Failed to load settings' });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      setSaving(true);
      setMessage({ type: '', text: '' });
      
      const response = await axios.put(
        'https://api.dmbossbusiness.com/api/v1/admin/settings',
        formData,
        {
          headers: {
            'Authorization': `Bearer ${authToken}`,
            'Content-Type': 'application/json'
          }
        }
      );
      
      if (response.data.success) {
        setMessage({ type: 'success', text: 'Settings saved successfully!' });
      } else {
        setMessage({ type: 'danger', text: response.data.message || 'Failed to save settings' });
      }
    } catch (error) {
      console.error('Error saving settings:', error);
      setMessage({ type: 'danger', text: 'Failed to save settings' });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center mt-4">
        <CCard style={{ width: '100%', maxWidth: '800px', backgroundColor: 'white', padding: '20px' }}>
          <CCardBody className="text-center">
            <CSpinner />
            <div>Loading settings...</div>
          </CCardBody>
        </CCard>
      </div>
    );
  }

  return (
    <div className="d-flex justify-content-center mt-4">
      <CCard style={{ width: '100%', maxWidth: '1000px', backgroundColor: 'white', padding: '20px' }}>
        <CCardBody>
          <h6
            className="mb-4 text-center"
            style={{backgroundColor: '#5d9cfaff',padding: '10px',borderRadius: '6px',color: 'white',}}
          >
            Add Value's Limit
          </h6>
          
          {message.text && (
            <CAlert color={message.type} className="mb-3">
              {message.text}
            </CAlert>
          )}
          
          <CForm onSubmit={handleSubmit}>
            {/* Days to Keep Bid History */}
            <CRow className="mb-3">
              <CCol>
                <CFormLabel className="fw-bold">Days to Keep Bid History</CFormLabel>
                <CFormInput
                  type="text"
                  name="history_delete_days"
                  value={formData.history_delete_days}
                  onChange={handleChange}
                />
              </CCol>
            </CRow>

            {/* Signup Reward */}
            <CRow className="mb-3">
              <CCol>
                <CFormLabel className="fw-bold">Signup Reward</CFormLabel>
                <CFormInput
                  type="text"
                  name="signup_reward"
                  value={formData.signup_reward}
                  onChange={handleChange}
                />
              </CCol>
            </CRow>

            {/* Minimum Balance After Withdraw */}
            <CRow className="mb-3">
              <CCol>
                <CFormLabel className="fw-bold">Minimum Balance After Withdraw</CFormLabel>
                <CFormInput
                  type="text"
                  name="minBalanceAfterWithdraw"
                  value={formData.minBalanceAfterWithdraw}
                  onChange={handleChange}
                />
              </CCol>
            </CRow>

            {/* Minimum Deposit */}
            <CRow className="mb-3">
              <CCol>
                <CFormLabel className="fw-bold">Minimum Deposit</CFormLabel>
                <CFormInput
                  type="text"
                  name="min_deposit"
                  value={formData.min_deposit}
                  onChange={handleChange}
                />
              </CCol>
            </CRow>

            {/* Minimum Withdraw */}
            <CRow className="mb-3">
              <CCol>
                <CFormLabel className="fw-bold">Minimum Withdraw</CFormLabel>
                <CFormInput
                  type="text"
                  name="min_withdraw"
                  value={formData.min_withdraw}
                  onChange={handleChange}
                />
              </CCol>
            </CRow>

            {/* Maximum Withdraw */}
            <CRow className="mb-3">
              <CCol>
                <CFormLabel className="fw-bold">Maximum Withdraw</CFormLabel>
                <CFormInput
                  type="text"
                  name="max_withdraw"
                  value={formData.max_withdraw}
                  onChange={handleChange}
                />
              </CCol>
            </CRow>

            {/* Withdraw Times Per Day */}
            <CRow className="mb-3">
              <CCol>
                <CFormLabel className="fw-bold">Withdraw Times Per Day</CFormLabel>
                <CFormInput
                  type="text"
                  name="withdraw_times_per_day"
                  value={formData.withdraw_times_per_day}
                  onChange={handleChange}
                />
              </CCol>
            </CRow>

            {/* UPI Payment Methods */}
            <CRow className="mb-3">
              <CCol md={6}>
                <CFormLabel className="fw-bold">UPI 1</CFormLabel>
                <CFormInput
                  type="text"
                  name="upi"
                  value={formData.upi}
                  onChange={handleChange}
                  placeholder="UPI ID"
                />
              </CCol>
              <CCol md={6}>
                <CFormLabel className="fw-bold">Merchant 1</CFormLabel>
                <CFormInput
                  type="text"
                  name="merchant"
                  value={formData.merchant}
                  onChange={handleChange}
                  placeholder="Merchant Name"
                />
              </CCol>
            </CRow>

            <CRow className="mb-3">
              <CCol md={6}>
                <CFormLabel className="fw-bold">UPI 2</CFormLabel>
                <CFormInput
                  type="text"
                  name="upi_2"
                  value={formData.upi_2}
                  onChange={handleChange}
                  placeholder="UPI ID"
                />
              </CCol>
              <CCol md={6}>
                <CFormLabel className="fw-bold">Merchant 2</CFormLabel>
                <CFormInput
                  type="text"
                  name="merchant_2"
                  value={formData.merchant_2}
                  onChange={handleChange}
                  placeholder="Merchant Name"
                />
              </CCol>
            </CRow>

            <CRow className="mb-3">
              <CCol md={6}>
                <CFormLabel className="fw-bold">UPI 3</CFormLabel>
                <CFormInput
                  type="text"
                  name="upi_3"
                  value={formData.upi_3}
                  onChange={handleChange}
                  placeholder="UPI ID"
                />
              </CCol>
              <CCol md={6}>
                <CFormLabel className="fw-bold">Merchant 3</CFormLabel>
                <CFormInput
                  type="text"
                  name="merchant_3"
                  value={formData.merchant_3}
                  onChange={handleChange}
                  placeholder="Merchant Name"
                />
              </CCol>
            </CRow>

            {/* WhatsApp Support */}
            <CRow className="mb-3">
              <CCol>
                <CFormLabel className="fw-bold">WhatsApp Support</CFormLabel>
                <CFormSelect
                  name="whatsapp_active"
                  value={formData.whatsapp_active}
                  onChange={handleChange}
                >
                  <option value="0">Off</option>
                  <option value="1">On</option>
                </CFormSelect>
              </CCol>
            </CRow>

            {/* Conditional WhatsApp fields */}
            {formData.whatsapp_active === '1' && (
              <>
                <CRow className="mb-3">
                  <CCol>
                    <CFormLabel className="fw-bold">WhatsApp Number</CFormLabel>
                    <CFormInput
                      type="text"
                      name="whatsapp"
                      value={formData.whatsapp}
                      onChange={handleChange}
                      placeholder="Enter WhatsApp number"
                    />
                  </CCol>
                </CRow>

                <CRow className="mb-3">
                  <CCol>
                    <CFormLabel className="fw-bold">WhatsApp Support Mo.</CFormLabel>
                    <CFormInput
                      type="text"
                      name="whatsapp_support"
                      value={formData.whatsapp_support}
                      onChange={handleChange}
                      placeholder="Enter support MO"
                    />
                  </CCol>
                </CRow>
              </>
            )}

            {/* Withdraw Open Time */}
            <CRow className="mb-3">
              <CCol>
                <CFormLabel className="fw-bold">Withdraw Open Time</CFormLabel>
                <div className="position-relative">
                  <CFormInput
                    type="time"
                    name="withdrawOpenTime"
                    value={formData.withdrawOpenTime}
                    onChange={handleChange}
                  />
                  <CIcon 
                    
                    style={{ position: 'absolute', right: '10px', top: '8px', cursor: 'pointer' }} 
                    onClick={() => document.querySelector('input[name="withdrawOpenTime"]').showPicker()}
                  />
                </div>
              </CCol>
            </CRow>

            {/* Withdraw Close Time */}
            <CRow className="mb-3">
              <CCol>
                <CFormLabel className="fw-bold">Withdraw Close Time</CFormLabel>
                <div className="position-relative">
                  <CFormInput
                    type="time"
                    name="withdrawCloseTime"
                    value={formData.withdrawCloseTime}
                    onChange={handleChange}
                  />
                  <CIcon 
                    
                    style={{ position: 'absolute', right: '10px', top: '8px', cursor: 'pointer' }} 
                    onClick={() => document.querySelector('input[name="withdrawCloseTime"]').showPicker()}
                  />
                </div>
              </CCol>
            </CRow>

            {/* UPI Manual Verify */}
            <CRow className="mb-3">
              <CCol>
                <CFormLabel className="fw-bold">UPI Manual Verify</CFormLabel>
                <CFormSelect
                  name="verify_upi_payment"
                  value={formData.verify_upi_payment}
                  onChange={handleChange}
                >
                  <option value="0">Off</option>
                  <option value="1">On</option>
                </CFormSelect>
              </CCol>
            </CRow>

            {/* WhatsApp in Reset */}
            <CRow className="mb-3">
              <CCol>
                <CFormLabel className="fw-bold">WhatsApp in Reset</CFormLabel>
                <CFormSelect
                  name="whatsapp_reset"
                  value={formData.whatsapp_reset}
                  onChange={handleChange}
                >
                  <option value="0">Off</option>
                  <option value="1">On</option>
                </CFormSelect>
              </CCol>
            </CRow>

            {/* Payment Methods */}
            <CRow className="mb-3">
              <CCol md={4}>
                <CFormLabel className="fw-bold">GPay</CFormLabel>
                <CFormInput
                  type="text"
                  name="gpay"
                  value={formData.gpay}
                  onChange={handleChange}
                  placeholder="GPay UPI ID"
                />
              </CCol>
              <CCol md={4}>
                <CFormLabel className="fw-bold">PhonePe</CFormLabel>
                <CFormInput
                  type="text"
                  name="phonepe"
                  value={formData.phonepe}
                  onChange={handleChange}
                  placeholder="PhonePe UPI ID"
                />
              </CCol>
              <CCol md={4}>
                <CFormLabel className="fw-bold">Paytm</CFormLabel>
                <CFormInput
                  type="text"
                  name="paytm"
                  value={formData.paytm}
                  onChange={handleChange}
                  placeholder="Paytm UPI ID"
                />
              </CCol>
            </CRow>

            {/* Razorpay */}
            <CRow className="mb-3">
              <CCol>
                <CFormLabel className="fw-bold">Razorpay</CFormLabel>
                <CFormSelect
                  name="razorpay"
                  value={formData.razorpay}
                  onChange={handleChange}
                >
                  <option value="0">Off</option>
                  <option value="1">On</option>
                </CFormSelect>
              </CCol>
            </CRow>

                        <CRow className="mb-3">
              <CCol>
                <CFormLabel className="fw-bold">OTP Verification</CFormLabel>
                <CFormSelect
                  name="otp_verification"
                  value={formData.otp_verification}
                  onChange={handleChange}
                >
                  <option value="0">Off</option>
                  <option value="1">On</option>
                </CFormSelect>
              </CCol>
            </CRow>

            {/* Chat Support */}
            <CRow className="mb-3">
              <CCol>
                <CFormLabel className="fw-bold">Chat Support</CFormLabel>
                <CFormInput
                  type="text"
                  name="chat_support"
                  value={formData.chat_support}
                  onChange={handleChange}
                  placeholder="Chat support URL"
                />
              </CCol>
            </CRow>

            {/* Welcome Message */}
            <CRow className="mb-3">
              <CCol>
                <CFormLabel className="fw-bold">Welcome Message</CFormLabel>
                <CFormInput
                  type="text"
                  name="welcome_msg"
                  value={formData.welcome_msg}
                  onChange={handleChange}
                  placeholder="Welcome message for users"
                />
              </CCol>
            </CRow>

            {/* How to Play */}
            <CRow className="mb-3">
              <CCol>
                <CFormLabel className="fw-bold">How to Play</CFormLabel>
                <CFormInput
                  type="url"
                  name="how_to_play"
                  value={formData.how_to_play}
                  onChange={handleChange}
                  placeholder="https://www.example.com"
                />
              </CCol>
            </CRow>

            {/* How to Deposit */}
            <CRow className="mb-3">
              <CCol>
                <CFormLabel className="fw-bold">How to Deposit</CFormLabel>
                <CFormInput
                  type="url"
                  name="how_to_deposite"
                  value={formData.how_to_deposite}
                  onChange={handleChange}
                  placeholder="https://www.example.com"
                />
              </CCol>
            </CRow>

            {/* How to Withdraw */}
            <CRow className="mb-3">
              <CCol>
                <CFormLabel className="fw-bold">How to Withdraw</CFormLabel>
                <CFormInput
                  type="url"
                  name="how_to_withdraw"
                  value={formData.how_to_withdraw}
                  onChange={handleChange}
                  placeholder="https://www.example.com"
                />
              </CCol>
            </CRow>

            {/* Submit Button */}
            <CRow className="mb-3">
              <CCol className="d-flex justify-content-center">
                <CButton 
                  type="submit" 
                  color="info" 
                  style={{ color: 'white' }}
                  disabled={saving}
                >
                  {saving ? <CSpinner size="sm" /> : 'Submit'}
                </CButton>
              </CCol>
            </CRow>
          </CForm>
        </CCardBody>
      </CCard>
    </div>
  );
};

export default MainSettingsForm;