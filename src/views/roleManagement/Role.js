import React, { useState } from "react";
import {
  CForm,
  CFormInput,
  CFormCheck,
  CButton,
  CCol,
  CRow,
  CFormLabel,
  CCard,
  CCardBody,
  CAlert,
  CSpinner
} from "@coreui/react";

const Role = () => {
  const [roleName, setRoleName] = useState("");
  const [permissions, setPermissions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState({ visible: false, message: "", type: "" });

  // Get auth token from localStorage or wherever it's stored
  const authToken = localStorage.getItem("authToken") || sessionStorage.getItem("authToken");

  // Map sidebar module names to API permission keys (only including specified modules)
  const modulePermissionMap = {
    "Dashboard": "dashboard",
    "Role Management": "role_management",
    "User Management": "user_management",
    "Profit Loss": "profit_loss",
    "Declare Result": "declare_result",
    "Winning Details": "winning_details",
    "Image Slider": "image_slider",
    "Load Report": "load_report",
    "Report Management": "report_management",
    "Wallet Management": "wallet_management",
    "Settings": "settings",
    "Game Management": "game_management",
    "Notice Management": "notice_management"
  };

  const modules = Object.keys(modulePermissionMap);

  // Handle checkbox toggle
  const handlePermissionChange = (module) => {
    setPermissions((prev) =>
      prev.includes(module)
        ? prev.filter((p) => p !== module)
        : [...prev, module]
    );
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Check if we have an auth token
    if (!authToken) {
      setAlert({
        visible: true,
        message: "Authentication token is missing. Please log in again.",
        type: "danger"
      });
      return;
    }
    
    setLoading(true);
    
    try {
      // Convert selected module names to API permission keys
      const apiPermissions = permissions.map(module => modulePermissionMap[module]);
      
      const formData = {
        name: roleName,
        permissions: apiPermissions
      };

      const response = await fetch("https://api.dmbossbusiness.com/api/v1/role/permissions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${authToken}`
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        setAlert({
          visible: true,
          message: data.message || "Role Created Successfully!",
          type: "success"
        });
        // Reset form
        setRoleName("");
        setPermissions([]);
      } else {
        throw new Error(data.message || "Failed to create role");
      }
    } catch (error) {
      setAlert({
        visible: true,
        message: error.message || "An error occurred while creating the role",
        type: "danger"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 d-flex justify-content-center">
      <CCard style={{ maxWidth: "700px", width: "100%", backgroundColor: "#f9fbfd" }}>
        <CCardBody>
          {alert.visible && (
            <CAlert 
              color={alert.type} 
              dismissible 
              onClose={() => setAlert({ ...alert, visible: false })}
              className="mb-3"
            >
              {alert.message}
            </CAlert>
          )}
          
          <CForm onSubmit={handleSubmit}>
            {/* Role Input */}
            <CRow className="mb-3 align-items-center">
              <CFormLabel htmlFor="roleName" className="col-sm-3 col-form-label fw-bold">
                Role
              </CFormLabel>
              <CCol sm={9}>
                <CFormInput
                  type="text"
                  id="roleName"
                  placeholder="Role"
                  value={roleName}
                  onChange={(e) => setRoleName(e.target.value)}
                  required
                />
              </CCol>
            </CRow>

            {/* Permissions */}
            <CRow className="mb-3">
              <CFormLabel className="col-sm-3 col-form-label fw-bold">
                Select Permissions
              </CFormLabel>
              <CCol sm={9}>
                <div className="d-flex flex-column">
                  {modules.map((module) => (
                    <CFormCheck
                      key={module}
                      id={module}
                      label={module}
                      checked={permissions.includes(module)}
                      onChange={() => handlePermissionChange(module)}
                    />
                  ))}
                </div>
              </CCol>
            </CRow>

            {/* Submit Button */}
            <CRow>
              <CCol sm={{ span: 9, offset: 3 }}>
                <CButton 
                  type="submit" 
                  color="success" 
                  className="px-4 text-white"
                  disabled={loading}
                >
                  {loading ? <CSpinner component="span" size="sm" /> : "Submit"}
                </CButton>
              </CCol>
            </CRow>
          </CForm>
        </CCardBody>
      </CCard>
    </div>
  );
};

export default Role;