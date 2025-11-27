// import React, { useState, useEffect } from 'react'
// import { useNavigate, useLocation } from 'react-router-dom'
// import {
//   CButton,
//   CCard,
//   CCardBody,
//   CCol,
//   CContainer,
//   CForm,
//   CFormInput,
//   CInputGroup,
//   CInputGroupText,
//   CRow,
//   CAlert,
//   CSpinner
// } from '@coreui/react'
// import CIcon from '@coreui/icons-react'
// import { cilLockLocked, cilShieldAlt, cilUser } from '@coreui/icons'

// const VerifyOTP = () => {
//   const [formData, setFormData] = useState({
//     email: '',
//     otp: ''
//   })
//   const [loading, setLoading] = useState(false)
//   const [error, setError] = useState('')
//   const [sessionToken, setSessionToken] = useState('')
//   const navigate = useNavigate()
//   const location = useLocation()

//   useEffect(() => {
//     // Get sessionToken from localStorage
//     const token = localStorage.getItem('sessionToken')
//     if (!token) {
//       setError('No session found. Please login again.')
//       setTimeout(() => navigate('/login'), 2000)
//       return
//     }
//     setSessionToken(token)

//     // Pre-fill email from location state if available
//     if (location.state?.email) {
//       setFormData(prev => ({
//         ...prev,
//         email: location.state.email
//       }))
//     }
//   }, [location, navigate])

//   const handleInputChange = (e) => {
//     const { name, value } = e.target
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }))
//   }

//   const handleSubmit = async (e) => {
//     e.preventDefault()
//     setLoading(true)
//     setError('')

//     if (!sessionToken) {
//       setError('Session expired. Please login again.')
//       setLoading(false)
//       return
//     }

//     if (!formData.email || !formData.otp) {
//       setError('Please enter both email and OTP')
//       setLoading(false)
//       return
//     }

//     try {
//       const response = await fetch('https://api.dmbossbusiness.com/api/v1/admin/auth/verify-otp', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({
//           email: formData.email,
//           sessionToken: sessionToken,
//           otp: formData.otp
//         })
//       })

//       console.log('Response status:', response.status)
      
//       const contentType = response.headers.get('content-type')
//       if (contentType && contentType.includes('application/json')) {
//         const data = await response.json()
//         console.log('Response data:', data)
        
//         if (response.ok) {
//           // Handle successful OTP verification
//           console.log('OTP verification successful')
          
//           // Save the JWT token to localStorage
//           if (data.token) {
//             localStorage.setItem('authToken', data.token)
//             console.log('JWT token saved to localStorage')
            
//             // Optional: You might want to store admin info too
//             localStorage.setItem('adminData', JSON.stringify(data.admin))
//           }
          
//           // Clean up the session token since it's no longer needed
//           localStorage.removeItem('sessionToken')
          
//           // Redirect to dashboard after successful verification
//           navigate('/dashboard')
//         } else {
//           setError(data.message || 'OTP verification failed')
//         }
//       } else {
//         const text = await response.text()
//         console.log('Non-JSON response:', text)
//         setError('Server returned an invalid response format')
//       }
//     } catch (error) {
//       console.error('OTP verification error details:', error)
//       setError('Network error. Please check your connection and try again.')
//     } finally {
//       setLoading(false)
//     }
//   }

//   const handleResendOTP = async () => {
//     // Implement resend OTP functionality if needed
//     console.log('Resend OTP functionality')
//   }

//   if (!sessionToken) {
//     return (
//       <div className="bg-body-tertiary min-vh-100 d-flex flex-row align-items-center">
//         <CContainer>
//           <CRow className="justify-content-center">
//             <CCol md={6}>
//               <CAlert color="danger">
//                 No session found. Redirecting to login...
//               </CAlert>
//             </CCol>
//           </CRow>
//         </CContainer>
//       </div>
//     )
//   }

//   return (
//     <div className="bg-body-tertiary min-vh-100 d-flex flex-row align-items-center">
//       <CContainer>
//         <CRow className="justify-content-center">
//           <CCol md={6} lg={4}>
//             <CCard className="p-4">
//               <CCardBody>
//                 <CForm onSubmit={handleSubmit}>
//                   <div className="text-center mb-4">
//                     <CIcon icon={cilShieldAlt} size="xxl" className="text-primary" />
//                     <h1>Verify OTP</h1>
//                     <p className="text-body-secondary">
//                       Enter your email and the OTP sent to you
//                     </p>
//                   </div>
                  
//                   {error && (
//                     <CAlert color="danger" className="mb-3">
//                       {error}
//                     </CAlert>
//                   )}
                  
//                   <CInputGroup className="mb-3">
//                     <CInputGroupText>
//                       <CIcon icon={cilUser} />
//                     </CInputGroupText>
//                     <CFormInput
//                       type="email"
//                       name="email"
//                       placeholder="Email"
//                       autoComplete="email"
//                       value={formData.email}
//                       onChange={handleInputChange}
//                       required
//                       disabled={loading}
//                     />
//                   </CInputGroup>
                  
//                   <CInputGroup className="mb-4">
//                     <CInputGroupText>
//                       <CIcon icon={cilLockLocked} />
//                     </CInputGroupText>
//                     <CFormInput
//                       type="text"
//                       name="otp"
//                       placeholder="Enter OTP"
//                       value={formData.otp}
//                       onChange={handleInputChange}
//                       required
//                       disabled={loading}
//                       maxLength="6" // Adjust based on your OTP length
//                     />
//                   </CInputGroup>
                  
//                   <CRow>
//                     <CCol xs={6}>
//                       <CButton 
//                         color="primary" 
//                         className="px-4 w-100" 
//                         type="submit"
//                         disabled={loading}
//                       >
//                         {loading ? (
//                           <>
//                             <CSpinner component="span" size="sm" aria-hidden="true" />
//                             Verifying...
//                           </>
//                         ) : (
//                           'Verify OTP'
//                         )}
//                       </CButton>
//                     </CCol>
//                     <CCol xs={6}>
//                       <CButton 
//                         color="secondary" 
//                         className="px-4 w-100" 
//                         onClick={handleResendOTP}
//                         disabled={loading}
//                       >
//                         Resend OTP
//                       </CButton>
//                     </CCol>
//                   </CRow>
                  
//                   <div className="text-center mt-3">
//                     <CButton 
//                       color="link" 
//                       onClick={() => navigate('/login')}
//                       disabled={loading}
//                     >
//                       Back to Login
//                     </CButton>
//                   </div>
//                 </CForm>
//               </CCardBody>
//             </CCard>
//           </CCol>
//         </CRow>
//       </CContainer>
//     </div>
//   )
// }

// export default VerifyOTP






import React, { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import {
  CButton,
  CCard,
  CCardBody,
  CCardGroup,
  CCol,
  CContainer,
  CForm,
  CFormInput,
  CInputGroup,
  CInputGroupText,
  CRow,
  CAlert,
  CSpinner
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilLockLocked, cilShieldAlt, cilUser } from '@coreui/icons'

const VerifyOTP = () => {
  const [formData, setFormData] = useState({
    email: '',
    otp: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [sessionToken, setSessionToken] = useState('')
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    // Get sessionToken from localStorage
    const token = localStorage.getItem('sessionToken')
    if (!token) {
      setError('No session found. Please login again.')
      setTimeout(() => navigate('/login'), 2000)
      return
    }
    setSessionToken(token)

    // Pre-fill email from location state if available
    if (location.state?.email) {
      setFormData(prev => ({
        ...prev,
        email: location.state.email
      }))
    }
  }, [location, navigate])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    if (!sessionToken) {
      setError('Session expired. Please login again.')
      setLoading(false)
      return
    }

    if (!formData.email || !formData.otp) {
      setError('Please enter both email and OTP')
      setLoading(false)
      return
    }

    try {
      const response = await fetch('https://api.dmbossbusiness.com/api/v1/admin/auth/verify-otp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: formData.email,
          sessionToken: sessionToken,
          otp: formData.otp
        })
      })

      console.log('Response status:', response.status)
      
      const contentType = response.headers.get('content-type')
      if (contentType && contentType.includes('application/json')) {
        const data = await response.json()
        console.log('Response data:', data)
        
        if (response.ok) {
          // Handle successful OTP verification
          console.log('OTP verification successful')
          
          // Save the JWT token to localStorage
          if (data.token) {
            localStorage.setItem('authToken', data.token)
            console.log('JWT token saved to localStorage')
            
            // Store admin info including permissions
            if (data.admin) {
              localStorage.setItem('adminData', JSON.stringify(data.admin))
              
              // Store permissions separately for easy access
              if (data.admin.permissions && Array.isArray(data.admin.permissions)) {
                localStorage.setItem('userPermissions', JSON.stringify(data.admin.permissions))
                console.log('User permissions saved to localStorage:', data.admin.permissions)
              }
            }
          }
          
          // Clean up the session token since it's no longer needed
          localStorage.removeItem('sessionToken')
          
          // Redirect to dashboard after successful verification
          navigate('/dashboard')
        } else {
          setError(data.message || 'OTP verification failed')
        }
      } else {
        const text = await response.text()
        console.log('Non-JSON response:', text)
        setError('Server returned an invalid response format')
      }
    } catch (error) {
      console.error('OTP verification error details:', error)
      setError('Network error. Please check your connection and try again.')
    } finally {
      setLoading(false)
    }
  }

  if (!sessionToken) {
    return (
      <div className="bg-body-tertiary min-vh-100 d-flex flex-row align-items-center">
        <CContainer>
          <CRow className="justify-content-center">
            <CCol md={6}>
              <CAlert color="danger">
                No session found. Redirecting to login...
              </CAlert>
            </CCol>
          </CRow>
        </CContainer>
      </div>
    )
  }

  return (
    <div className="bg-body-tertiary min-vh-100 d-flex flex-row align-items-center">
      <CContainer>
        <CRow className="justify-content-center">
          <CCol md={8}>
            <CCardGroup>
              <CCard className="p-4">
                <CCardBody>
                  <CForm onSubmit={handleSubmit}>
                    <div className="text-center mb-4">
                      <CIcon icon={cilShieldAlt} size="xxl" className="text-primary" />
                      <h1>Verify OTP</h1>
                      <p className="text-body-secondary">
                        Enter your email and the OTP sent to you
                      </p>
                    </div>
                    
                    {error && (
                      <CAlert color="danger" className="mb-3">
                        {error}
                      </CAlert>
                    )}
                    
                    <CInputGroup className="mb-3">
                      <CInputGroupText>
                        <CIcon icon={cilUser} />
                      </CInputGroupText>
                      <CFormInput
                        type="email"
                        name="email"
                        placeholder="Email"
                        autoComplete="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        disabled={loading}
                      />
                    </CInputGroup>
                    
                    <CInputGroup className="mb-4">
                      <CInputGroupText>
                        <CIcon icon={cilLockLocked} />
                      </CInputGroupText>
                      <CFormInput
                        type="text"
                        name="otp"
                        placeholder="Enter OTP"
                        value={formData.otp}
                        onChange={handleInputChange}
                        required
                        disabled={loading}
                        maxLength="6" // Adjust based on your OTP length
                      />
                    </CInputGroup>
                    
                    <div className="d-grid gap-2">
                      <CButton 
                        color="primary" 
                        className="px-4" 
                        type="submit"
                        disabled={loading}
                      >
                        {loading ? (
                          <>
                            <CSpinner component="span" size="sm" aria-hidden="true" />
                            Verifying...
                          </>
                        ) : (
                          'Verify OTP'
                        )}
                      </CButton>
                    </div>
                    
                    <div className="text-center mt-3">
                      <CButton 
                        color="link" 
                        onClick={() => navigate('/login')}
                        disabled={loading}
                      >
                        Back to Login
                      </CButton>
                    </div>
                  </CForm>
                </CCardBody>
              </CCard>
              <CCard className="text-white bg-primary py-5" style={{ width: '44%' }}>
                <CCardBody className="text-center d-flex flex-column justify-content-center align-items-center">
                  <div className="mb-4">
                    <img 
                      src="./dmboss-logo.png" 
                      alt="DM Boss Logo" 
                      style={{ height: '100px', width: 'auto', marginBottom: '1.5rem' }}
                    />
                    <h2>Secure Verification</h2>
                    <p>
                      Two-factor authentication for enhanced security of your admin account.
                    </p>
                  </div>
                </CCardBody>
              </CCard>
            </CCardGroup>
          </CCol>
        </CRow>
      </CContainer>
    </div>
  )
}

export default VerifyOTP