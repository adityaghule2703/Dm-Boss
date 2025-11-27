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
import { cilChartLine, cilMoney, cilCash } from "@coreui/icons";

const BidWinningGrids = ({ data, loading }) => {
  if (loading) {
    return (
      <CRow className="g-4 mb-4 p-4">
        <CCol md={4}><CCard><CCardBody className="text-center"><CSpinner /></CCardBody></CCard></CCol>
        <CCol md={4}><CCard><CCardBody className="text-center"><CSpinner /></CCardBody></CCard></CCol>
        <CCol md={4}><CCard><CCardBody className="text-center"><CSpinner /></CCardBody></CCard></CCol>
      </CRow>
    );
  }

  if (!data || !data.summary) {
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

  const { overallBidAmount, overallWinAmount, overallProfitLoss, isOverallProfit } = data.summary;

  return (
    <CRow className="g-4 mb-4 p-4">
      {/* Total Bids */}
      <CCol md={4}>
        <CCard className="shadow-sm border-0 text-white rounded-3 h-100" style={{ backgroundColor: "#144c50ff" }}>
          <CCardBody className="d-flex flex-column justify-content-between">
            <div className="d-flex align-items-center justify-content-between">
              <CCardTitle className="fw-bold text-white">Total Bids</CCardTitle>
              <CIcon icon={cilMoney} size="xl" />
            </div>
            <div>
              <CCardText className="fs-4 mb-1">₹{overallBidAmount || 0}</CCardText>
              <CCardText className="small mb-0">Overall Bid Amount</CCardText>
            </div>
          </CCardBody>
        </CCard>
      </CCol>

      {/* Total Wins */}
      <CCol md={4}>
        <CCard className="shadow-sm border-0 text-white rounded-3 h-100" style={{ backgroundColor: "#f7971e" }}>
          <CCardBody className="d-flex flex-column justify-content-between">
            <div className="d-flex align-items-center justify-content-between">
              <CCardTitle className="fw-bold text-white">Total Wins</CCardTitle>
              <CIcon icon={cilCash} size="xl" />
            </div>
            <div>
              <CCardText className="fs-4 mb-1">₹{overallWinAmount || 0}</CCardText>
              <CCardText className="small mb-0">Overall Win Amount</CCardText>
            </div>
          </CCardBody>
        </CCard>
      </CCol>

      {/* Profit/Loss */}
      <CCol md={4}>
        <CCard className="shadow-sm border-0 text-white rounded-3 h-100" style={{ backgroundColor: isOverallProfit ? "#4d590aff" : "#dc3545" }}>
          <CCardBody className="d-flex flex-column justify-content-between">
            <div className="d-flex align-items-center justify-content-between">
              <CCardTitle className="fw-bold text-white">{isOverallProfit ? "Profit" : "Loss"}</CCardTitle>
              <CIcon icon={cilChartLine} size="xl" />
            </div>
            <div>
              <CCardText className="fs-4 mb-1">₹{Math.abs(overallProfitLoss) || 0}</CCardText>
              <CCardText className="small mb-0">Overall {isOverallProfit ? "Profit" : "Loss"}</CCardText>
            </div>
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  );
};

export default BidWinningGrids;