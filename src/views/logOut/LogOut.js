import React from 'react';
import {
  CContainer,
  CRow,
  CCol,
  CCard,
  CCardBody,
  CCardHeader,
  CButton
} from '@coreui/react';

const Logout = () => {
  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      console.log('User logged out successfully');
      // Add your logout logic here (clear tokens, redirect, etc.)
      alert('You have been logged out successfully!');
    }
  };

  return (
    <CContainer>
      <CRow className="justify-content-center">
        <CCol md={8} lg={6}>
          <CCard className="text-center">
            <CCardHeader className="text-white p-3 m-2 bg-success">
              <strong>Logout </strong>
            </CCardHeader>
            <CCardBody className="p-4 bg-white m-2">
              <div className="mb-4">
                <p className="text-muted">
                  Click the button below to Logout from your account.
                </p>
              </div>
              
              <CButton
                color="danger"
                onClick={handleLogout}
                className=" py-2 fw-bold text-white"
              >
                Logout
              </CButton>
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>
    </CContainer>
  );
};

export default Logout;