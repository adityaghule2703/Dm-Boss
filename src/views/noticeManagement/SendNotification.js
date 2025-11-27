// import React, { useState } from 'react'
// import {
//   CContainer,
//   CCard,
//   CCardHeader,
//   CCardBody,
//   CForm,
//   CFormLabel,
//   CFormTextarea,
//   CButton,
//   CRow,
//   CCol
// } from '@coreui/react'

// const SendNotification = () => {
//   const [formData, setFormData] = useState({
//     sendnoticeContent: ''
//   })

//   const handleChange = (e) => {
//     const { name, value } = e.target
//     setFormData({ ...formData, [name]: value })
//   }

//   const handleSubmit = (e) => {
//     e.preventDefault()
//     console.log('sendnotice content submitted:', formData)
//     alert('sendnotice has been saved successfully!')
//   }

//   return (
//     <CContainer>
//       <CRow className="justify-content-center">
//         <CCol md={12} lg={8}>
//           <CCard className="p-3">
//             <CCardHeader className='bg-danger text-white py-2'>
//               <h6 className="mb-0">Send Notification</h6>
//             </CCardHeader>
//             <CCardBody className="p-3">
//               <CForm onSubmit={handleSubmit}>
                
//                 <CRow className="mb-2">
//                   <CCol md={12}>
//                     <CFormLabel className='fw-bold small'>Message</CFormLabel>
//                     <CFormTextarea
//                       name="sendnoticeContent"
//                       value={formData.sendnoticeContent}
//                       onChange={handleChange}
//                       placeholder="."
//                       rows={4}
//                       required
//                     />
//                   </CCol>
//                 </CRow>

//                 <CRow>
//                   <CCol className="d-flex justify-content-center">
//                     <CButton 
//                       size="sm"
//                       type="submit" 
//                       color="info" 
//                       className="text-white"
//                     >
//                     Submit
//                     </CButton>
//                   </CCol>
//                 </CRow>
//               </CForm>
//             </CCardBody>
//           </CCard>
//         </CCol>
//       </CRow>
//     </CContainer>
//   )
// }

// export default SendNotification;


import React, { useState, useEffect } from 'react';
import {
  CContainer,
  CCard,
  CCardHeader,
  CCardBody,
  CForm,
  CFormLabel,
  CFormInput,
  CFormTextarea,
  CButton,
  CRow,
  CCol,
  CAlert,
  CSpinner
} from '@coreui/react';

const SendNotification = () => {
  const [formData, setFormData] = useState({
    title: '',
    message: '' // Changed from sendnoticeContent to match API
  });
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState({ show: false, message: '', type: '' });
  const [authToken, setAuthToken] = useState('');

  // API endpoint - replace with your actual API URL
  const API_URL = 'https://api.dmbossbusiness.com/api/v1/notification';

  // Get auth token from storage or context
  useEffect(() => {
    // Get token from localStorage, context, or wherever it's stored
    const token = localStorage.getItem('authToken') || '';
    setAuthToken(token);
    
    // Alternatively, if using context:
    // const { authToken } = useAuth(); // Assuming you have an auth context
    // setAuthToken(authToken);
  }, []);

  // Function to send notification via API
  const sendNotification = async (data) => {
    setLoading(true);
    
    // Check if we have an auth token
    if (!authToken) {
      throw new Error("Authentication required. Please log in again.");
    }
    
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify({
          title: data.title,
          message: data.message
        })
      });

      if (response.status === 401) {
        throw new Error("Authentication failed. Please log in again.");
      }
      
      if (response.status === 403) {
        throw new Error("You don't have permission to send notifications.");
      }
      
      if (!response.ok) {
        throw new Error(`Server error! status: ${response.status}`);
      }

      const responseData = await response.json();
      return responseData;
    } catch (error) {
      console.error('API call failed:', error);
      throw new Error(error.message || "Failed to send notification. Please try again.");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate form
    if (!formData.title.trim() || !formData.message.trim()) {
      setAlert({
        show: true,
        message: "Please fill in all fields",
        type: 'warning'
      });
      return;
    }
    
    try {
      const response = await sendNotification(formData);
      
      setAlert({
        show: true,
        message: response.message,
        type: 'success'
      });
      
      // Reset form
      setFormData({ title: '', message: '' });
      
      console.log('API Response:', response);
    } catch (error) {
      setAlert({
        show: true,
        message: error.message,
        type: 'danger'
      });
      
      console.error('API Error:', error);
    } finally {
      setLoading(false);
      
      // Hide alert after 5 seconds
      setTimeout(() => {
        setAlert({ show: false, message: '', type: '' });
      }, 5000);
    }
  };

  return (
    <CContainer>
      {/* Alert Notification */}
      {alert.show && (
        <CAlert 
          color={alert.type} 
          className="position-fixed top-0 end-0 m-3"
          style={{ zIndex: 9999, minWidth: '300px' }}
          dismissible
          onClose={() => setAlert({ show: false, message: '', type: '' })}
        >
          {alert.message}
        </CAlert>
      )}
       
      <CRow className="justify-content-center">
        <CCol md={12} lg={8}>
          <h5>Send Notification</h5>
          <CCard className="p-3">
            <CCardHeader className='bg-danger text-white py-2'>
              <h6 className="mb-0">Send Notification</h6>
            </CCardHeader>
            <CCardBody className="p-3">
              {!authToken ? (
                <CAlert color="warning">
                  Authentication required. Please log in to send notifications.
                </CAlert>
              ) : (
                <CForm onSubmit={handleSubmit}>
                  {/* Title Input Field */}
                  <CRow className="mb-3 px-4">
                    <CCol md={12}>
                      <CFormLabel className='fw-bold small'>Title</CFormLabel>
                      <CFormInput
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="Enter Title"
                        required
                      />
                    </CCol>
                  </CRow>

                  {/* Message Textarea */}
                  <CRow className="mb-2 px-4">
                    <CCol md={12}>
                      <CFormLabel className='fw-bold small'>Message</CFormLabel>
                      <CFormTextarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Enter your notification message"
                        rows={4}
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
                        disabled={loading || !authToken}
                      >
                        {loading ? (
                          <>
                            <CSpinner size="sm" className="me-2" />
                            Sending...
                          </>
                        ) : (
                          'Submit'
                        )}
                      </CButton>
                    </CCol>
                  </CRow>
                </CForm>
              )}
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>
    </CContainer>
  );
};

export default SendNotification;