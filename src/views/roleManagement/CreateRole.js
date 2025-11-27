// import React, { useState } from "react";
// import {
//   CForm,
//   CFormInput,
//   CFormSelect,
//   CButton,
//   CCol,
//   CRow,
//   CFormLabel,
// } from "@coreui/react";

// const CreateRole = () => {
//   const [formData, setFormData] = useState({
//     email: "",
//     role: "",
//     password: "",
//     confirmPassword: "",
//   });

//   const roles = ["Admin", "Moderator", "User"];

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (formData.password !== formData.confirmPassword) {
//       alert("Passwords do not match!");
//       return;
//     }
//     console.log(formData);
//     alert("Form submitted successfully!");
//   };

//   return (
//     <div className="p-4" style={{ maxWidth: "600px", margin: "0 auto" }}>
//       <h3 className="text-center mb-4">Create Role</h3>
//       <CForm onSubmit={handleSubmit}>
//         {/* Email */}
//         <CRow className="mb-3">
//           <CFormLabel htmlFor="email" className="col-sm-4 col-form-label">
//             Email
//           </CFormLabel>
//           <CCol sm={8}>
//             <CFormInput
//               type="email"
//               id="email"
//               name="email"
//               value={formData.email}
//               onChange={handleChange}
//               placeholder="Enter Email"
//               required
//             />
//           </CCol>
//         </CRow>

//         {/* Role */}
//         <CRow className="mb-3">
//           <CFormLabel htmlFor="role" className="col-sm-4 col-form-label">
//             Role
//           </CFormLabel>
//           <CCol sm={8}>
//             <CFormSelect
//               id="role"
//               name="role"
//               value={formData.role}
//               onChange={handleChange}
//               required
//             >
//               <option value="">Select Role</option>
//               {roles.map((role) => (
//                 <option key={role} value={role}>
//                   {role}
//                 </option>
//               ))}
//             </CFormSelect>
//           </CCol>
//         </CRow>

//         {/* Password */}
//         <CRow className="mb-3">
//           <CFormLabel htmlFor="password" className="col-sm-4 col-form-label">
//             Password
//           </CFormLabel>
//           <CCol sm={8}>
//             <CFormInput
//               type="password"
//               id="password"
//               name="password"
//               value={formData.password}
//               onChange={handleChange}
//               placeholder="Enter Password"
//               required
//             />
//           </CCol>
//         </CRow>

//         {/* Confirm Password */}
//         <CRow className="mb-3">
//           <CFormLabel
//             htmlFor="confirmPassword"
//             className="col-sm-4 col-form-label"
//           >
//             Re-Enter Password
//           </CFormLabel>
//           <CCol sm={8}>
//             <CFormInput
//               type="password"
//               id="confirmPassword"
//               name="confirmPassword"
//               value={formData.confirmPassword}
//               onChange={handleChange}
//               placeholder="Re-enter Password"
//               required
//             />
//           </CCol>
//         </CRow>

//         {/* Submit */}
//         <CRow className="mb-3">
//           <CCol sm={{ span: 8, offset: 4 }}>
//             <CButton type="submit" color="primary" className="px-4">
//               Submit
//             </CButton>
//           </CCol>
//         </CRow>
//       </CForm>
//     </div>
//   );
// };

// export default CreateRole;
import React, { useState, useEffect } from "react";
import {
  CForm,
  CFormInput,
  CFormSelect,
  CButton,
  CCol,
  CRow,
  CFormLabel,
  CCard,
  CCardBody,
  CAlert,
  CSpinner
} from "@coreui/react";

const CreateRole = () => {
  const [formData, setFormData] = useState({
    email: "",
    role: "",
    password: "",
    reenter_password: "",
  });
  
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetchingRoles, setFetchingRoles] = useState(true);
  const [alert, setAlert] = useState({ visible: false, message: "", type: "" });

  // Get auth token
  const authToken = localStorage.getItem("authToken") || sessionStorage.getItem("authToken");

  // Fetch available roles from API
  useEffect(() => {
    const fetchRoles = async () => {
      if (!authToken) {
        setAlert({
          visible: true,
          message: "Authentication token is missing. Please log in again.",
          type: "danger"
        });
        setFetchingRoles(false);
        return;
      }

      try {
        const response = await fetch("https://api.dmbossbusiness.com/api/v1/role/permissions", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${authToken}`
          }
        });

        if (response.ok) {
          const data = await response.json();
          
          // Extract role names from the response
          if (data.roles && Array.isArray(data.roles)) {
            setRoles(data.roles.map(role => role.name));
          } else {
            console.error("Unexpected API response structure:", data);
            setAlert({
              visible: true,
              message: "Failed to load roles. Unexpected response format.",
              type: "danger"
            });
          }
        } else {
          throw new Error("Failed to fetch roles");
        }
      } catch (error) {
        console.error("Error fetching roles:", error);
        setAlert({
          visible: true,
          message: "An error occurred while fetching roles",
          type: "danger"
        });
      } finally {
        setFetchingRoles(false);
      }
    };

    fetchRoles();
  }, [authToken]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!authToken) {
      setAlert({
        visible: true,
        message: "Authentication token is missing. Please log in again.",
        type: "danger"
      });
      return;
    }
    
    if (formData.password !== formData.reenter_password) {
      setAlert({
        visible: true,
        message: "Passwords do not match!",
        type: "danger"
      });
      return;
    }
    
    if (!formData.role) {
      setAlert({
        visible: true,
        message: "Please select a role!",
        type: "danger"
      });
      return;
    }
    
    setLoading(true);
    
    try {
      const response = await fetch("https://api.dmbossbusiness.com/api/v1/userRole", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${authToken}`
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
          reenter_password: formData.reenter_password,
          role: formData.role
        })
      });

      const data = await response.json();

      if (response.ok) {
        setAlert({
          visible: true,
          message: data.message || "User role created successfully!",
          type: "success"
        });
        // Reset form
        setFormData({
          email: "",
          role: "",
          password: "",
          reenter_password: "",
        });
      } else {
        throw new Error(data.message || "Failed to create user role");
      }
    } catch (error) {
      setAlert({
        visible: true,
        message: error.message || "An error occurred while creating user role",
        type: "danger"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 d-flex justify-content-center">
      <CCard style={{ maxWidth: "600px", width: "100%", backgroundColor: "#fff" }}>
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
            {/* Email */}
            <CRow className="mb-3">
              <CFormLabel htmlFor="email" className="col-sm-4 col-form-label">
                Email
              </CFormLabel>
              <CCol sm={8}>
                <CFormInput
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter Email"
                  required
                />
              </CCol>
            </CRow>

            {/* Role */}
            <CRow className="mb-3">
              <CFormLabel htmlFor="role" className="col-sm-4 col-form-label">
                Role
              </CFormLabel>
              <CCol sm={8}>
                <CFormSelect
                  id="role"
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  required
                  disabled={fetchingRoles}
                >
                  <option value="">Select Role</option>
                  {roles.map((role) => (
                    <option key={role} value={role}>
                      {role.charAt(0).toUpperCase() + role.slice(1)}
                    </option>
                  ))}
                </CFormSelect>
                {fetchingRoles && <small className="text-muted">Loading roles...</small>}
              </CCol>
            </CRow>

            {/* Password */}
            <CRow className="mb-3">
              <CFormLabel htmlFor="password" className="col-sm-4 col-form-label">
                Password
              </CFormLabel>
              <CCol sm={8}>
                <CFormInput
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter Password"
                  required
                />
              </CCol>
            </CRow>

            {/* Confirm Password */}
            <CRow className="mb-3">
              <CFormLabel htmlFor="reenter_password" className="col-sm-4 col-form-label">
                Re-Enter Password
              </CFormLabel>
              <CCol sm={8}>
                <CFormInput
                  type="password"
                  id="reenter_password"
                  name="reenter_password"
                  value={formData.reenter_password}
                  onChange={handleChange}
                  placeholder="Re-Enter Password"
                  required
                />
              </CCol>
            </CRow>

            {/* Submit */}
            <CRow className="mb-3">
              <CCol sm={{ span: 8, offset: 4 }}>
                <CButton 
                  type="submit" 
                  color="success" 
                  className="px-4 text-white"
                  disabled={loading || fetchingRoles}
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

export default CreateRole;