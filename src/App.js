// import React, { Suspense, useEffect } from 'react'
// import { HashRouter, Route, Routes, Navigate } from 'react-router-dom'
// import { useSelector } from 'react-redux'
// import { CSpinner, useColorModes } from '@coreui/react'
// import './scss/style.scss'

// // We use those styles to show code examples, you should remove them in your application.
// import './scss/examples.scss'

// // Containers
// const DefaultLayout = React.lazy(() => import('./layout/DefaultLayout'))

// // Pages
// const Login = React.lazy(() => import('./views/pages/login/Login'))
// const Logout = React.lazy(() => import('./views/pages/logout/Logout'))
// const VerifyOtp = React.lazy(() => import('./views/pages/verifyotp/VerifyOtp'))
// const Register = React.lazy(() => import('./views/pages/register/Register'))
// const Page404 = React.lazy(() => import('./views/pages/page404/Page404'))
// const Page500 = React.lazy(() => import('./views/pages/page500/Page500'))

// // Protected Route Component
// const ProtectedRoute = ({ children }) => {
//   const authToken = localStorage.getItem('authToken')
  
//   if (!authToken) {
//     // Redirect to login if no token found
//     return <Navigate to="/login" replace />
//   }
  
//   return children
// }

// // Public Route Component (redirect to home if already authenticated)
// const PublicRoute = ({ children }) => {
//   const authToken = localStorage.getItem('authToken')
  
//   if (authToken) {
//     // Redirect to home if token exists
//     return <Navigate to="/" replace />
//   }
  
//   return children
// }

// const App = () => {
//   // const { isColorModeSet, setColorMode } = useColorModes('coreui-free-react-admin-template-theme')
//   //const storedTheme = useSelector((state) => state.theme)

//   // useEffect(() => {
//   //   const urlParams = new URLSearchParams(window.location.href.split('?')[1])
//   //   const theme = urlParams.get('theme') && urlParams.get('theme').match(/^[A-Za-z0-9\s]+/)[0]
//   //   if (theme) {
//   //     setColorMode(theme)
//   //   }

//   //   if (isColorModeSet()) {
//   //     return
//   //   }

//   //   setColorMode(storedTheme)
//   // }, [])
//   return (
//     <HashRouter>
//       <Suspense
//         fallback={
//           <div className="pt-3 text-center">
//             <CSpinner color="primary" variant="grow" />
//           </div>
//         }
//       >
//         <Routes>
//           {/* Public routes - only accessible when NOT logged in */}
//           <Route 
//             exact 
//             path="/login" 
//             name="Login Page" 
//             element={
//               <PublicRoute>
//                 <Login />
//               </PublicRoute>
//             } 
//           />
//           <Route 
//             exact 
//             path="/verifyotp" 
//             name="Verify Otp Page" 
//             element={
//               <PublicRoute>
//                 <VerifyOtp />
//               </PublicRoute>
//             } 
//           />
//           <Route 
//             exact 
//             path="/register" 
//             name="Register Page" 
//             element={
//               <PublicRoute>
//                 <Register />
//               </PublicRoute>
//             } 
//           />
          
//           {/* Logout route - accessible regardless of auth state */}
//           <Route exact path="/logout" name="Logout Page" element={<Logout />} />
          
//           {/* Error pages - accessible regardless of auth state */}
//           <Route exact path="/404" name="Page 404" element={<Page404 />} />
//           <Route exact path="/500" name="Page 500" element={<Page500 />} />
          
//           {/* Protected routes - only accessible when logged in */}
//           <Route 
//             path="*" 
//             name="Home" 
//             element={
//               <ProtectedRoute>
//                 <DefaultLayout />
//               </ProtectedRoute>
//             } 
//           />
//         </Routes>
//       </Suspense>
//     </HashRouter>
//   )
// }

// export default App



import React, { Suspense, useEffect, useState } from 'react';
import { HashRouter, Route, Routes, Navigate, useNavigate } from 'react-router-dom';
import { CSpinner } from '@coreui/react';
import './scss/style.scss';

// Containers
const DefaultLayout = React.lazy(() => import('./layout/DefaultLayout'));
const Login = React.lazy(() => import('./views/pages/login/Login'));
const Logout = React.lazy(() => import('./views/pages/logout/Logout'));
const VerifyOtp = React.lazy(() => import('./views/pages/verifyotp/VerifyOtp'));
const Register = React.lazy(() => import('./views/pages/register/Register'));
const Page404 = React.lazy(() => import('./views/pages/page404/Page404'));
const Page500 = React.lazy(() => import('./views/pages/page500/Page500'));

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const authToken = localStorage.getItem('authToken');
  
  if (!authToken) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
};

// Public Route Component
const PublicRoute = ({ children }) => {
  const authToken = localStorage.getItem('authToken');
  
  if (authToken) {
    return <Navigate to="/" replace />;
  }
  
  return children;
};

// Token Expiration Handler Component
const TokenExpirationHandler = ({ children }) => {
  const navigate = useNavigate();
  
  useEffect(() => {
    // Check if we have a login time stored
    const loginTime = localStorage.getItem('loginTime');
    
    if (!loginTime) {
      // If no login time is found, set it to now
      localStorage.setItem('loginTime', new Date().getTime().toString());
      return;
    }
    
    const expirationTime = parseInt(loginTime) + 7200000; // 2 hours in ms
    const currentTime = new Date().getTime();
    
    // If token is already expired
    if (currentTime >= expirationTime) {
      handleLogout();
      return;
    }
    
    // Set timeout for exact expiration
    const timeUntilExpiration = expirationTime - currentTime;
    const logoutTimer = setTimeout(() => {
      handleLogout();
    }, timeUntilExpiration);
    
    return () => {
      clearTimeout(logoutTimer);
    };
  }, [navigate]);
  
  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('sessionToken');
    localStorage.removeItem('adminData');
    localStorage.removeItem('loginTime');
    navigate('/login', { 
      state: { 
        message: 'Your session has expired. Please login again.' 
      } 
    });
  };
  
  return <>{children}</>;
};

// Update Login component to set login time on successful login
const LoginWithTimeTracking = (props) => {
  const navigate = useNavigate();
  
  const onLoginSuccess = (token, userData) => {
    // Store the login time
    localStorage.setItem('loginTime', new Date().getTime().toString());
    
    // Navigate to the appropriate page
    navigate('/');
  };
  
  return <Login {...props} onLoginSuccess={onLoginSuccess} />;
};

const App = () => {
  return (
    <HashRouter>
      <Suspense
        fallback={
          <div className="pt-3 text-center">
            <CSpinner color="primary" variant="grow" />
          </div>
        }
      >
        <Routes>
          {/* Public routes */}
          <Route 
            exact 
            path="/login" 
            name="Login Page" 
            element={
              <PublicRoute>
                <LoginWithTimeTracking />
              </PublicRoute>
            } 
          />
          <Route 
            exact 
            path="/verifyotp" 
            name="Verify Otp Page" 
            element={
              <PublicRoute>
                <VerifyOtp />
              </PublicRoute>
            } 
          />
          <Route 
            exact 
            path="/register" 
            name="Register Page"  
            element={
              <PublicRoute>
                <Register />
              </PublicRoute>
            } 
          />
          
          {/* Logout route */}
          <Route exact path="/logout" name="Logout Page" element={<Logout />} />
          
          {/* Error pages */}
          <Route exact path="/404" name="Page 404" element={<Page404 />} />
          <Route exact path="/500" name="Page 500" element={<Page500 />} />
          
          {/* Protected routes with token expiration handling */}
          <Route 
            path="*" 
            name="Home" 
            element={
              <ProtectedRoute>
                <TokenExpirationHandler>
                  <DefaultLayout />
                </TokenExpirationHandler>
              </ProtectedRoute>
            } 
          />
        </Routes>
      </Suspense>
    </HashRouter>
  );
};

export default App;