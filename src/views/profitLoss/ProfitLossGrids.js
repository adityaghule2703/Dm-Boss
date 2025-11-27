import React from "react";
import {
  CRow,
  CCol,
  CCard,
  CCardBody,
  CCardTitle,
  CCardText,
  CSpinner
} from "@coreui/react";
import CIcon from "@coreui/icons-react";
import { cilUser, cilChartPie, cilBriefcase } from "@coreui/icons";

const ProfitLossGrids = ({ data, loading }) => {
  if (loading) {
    return (
      <CRow className="g-4 mb-4 p-4">
        <CCol md={4}><CCard><CCardBody className="text-center"><CSpinner /></CCardBody></CCard></CCol>
        <CCol md={4}><CCard><CCardBody className="text-center"><CSpinner /></CCardBody></CCard></CCol>
        <CCol md={4}><CCard><CCardBody className="text-center"><CSpinner /></CCardBody></CCard></CCol>
      </CRow>
    );
  }

  if (!data) {
    return (
      <CRow className="g-4 mb-4 p-4">
        <CCol md={4}>
          <CCard className="shadow-sm border-0 text-white rounded-3" style={{ backgroundColor: "#144c50ff" }}>
            <CCardBody className="text-center">
              <CCardText>No data available</CCardText>
            </CCardBody>
          </CCard>
        </CCol>
        <CCol md={4}>
          <CCard className="shadow-sm border-0 text-white rounded-3" style={{ backgroundColor: "#f7971e" }}>
            <CCardBody className="text-center">
              <CCardText>No data available</CCardText>
            </CCardBody>
          </CCard>
        </CCol>
        <CCol md={4}>
          <CCard className="shadow-sm border-0 text-white rounded-3" style={{ backgroundColor: "#4d590aff" }}>
            <CCardBody className="text-center">
              <CCardText>No data available</CCardText>
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>
    );
  }

  const { depositSummary, withdrawalSummary, profit } = data;

  return (
    <CRow className="g-4 mb-4 p-4">
      {/* Total Deposit */}
      <CCol md={4}>
        <CCard className="shadow-sm border-0 text-white rounded-3 h-100" style={{ backgroundColor: "#144c50ff" }}>
          <CCardBody className="d-flex flex-column justify-content-between">
            <div className="d-flex align-items-center justify-content-between">
              <CCardTitle className="fw-bold text-white">Total Deposit</CCardTitle>
              <CIcon icon={cilBriefcase} size="xl" />
            </div>
            <div>
              <CCardText className="fs-4 mb-1">₹{depositSummary?.totalAmount || 0}</CCardText>
              <CCardText className="small mb-0">Count: {depositSummary?.count || 0}</CCardText>
            </div>
          </CCardBody>
        </CCard>
      </CCol>

      {/* Total Withdrawal */}
      <CCol md={4}>
        <CCard className="shadow-sm border-0 text-white rounded-3 h-100" style={{ backgroundColor: "#f7971e" }}>
          <CCardBody className="d-flex flex-column justify-content-between">
            <div className="d-flex align-items-center justify-content-between">
              <CCardTitle className="fw-bold text-white">Total Withdrawal</CCardTitle>
              <CIcon icon={cilUser} size="xl" />
            </div>
            <div>
              <CCardText className="fs-4 mb-1">₹{withdrawalSummary?.totalAmount || 0}</CCardText>
              <CCardText className="small mb-0">Count: {withdrawalSummary?.count || 0}</CCardText>
            </div>
          </CCardBody>
        </CCard>
      </CCol>

      {/* Total Profit */}
      <CCol md={4}>
        <CCard className="shadow-sm border-0 text-white rounded-3 h-100" style={{ backgroundColor: "#4d590aff" }}>
          <CCardBody className="d-flex flex-column justify-content-between">
            <div className="d-flex align-items-center justify-content-between">
              <CCardTitle className="fw-bold text-white">Total Profit</CCardTitle>
              <CIcon icon={cilChartPie} size="xl" />
            </div>
            <div>
              <CCardText className="fs-4 mb-1">₹{profit || 0}</CCardText>
              {/* Empty element to maintain consistent spacing */}
              <CCardText className="small mb-0 opacity-0">Count: 0</CCardText>
            </div>
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  );
};

export default ProfitLossGrids;