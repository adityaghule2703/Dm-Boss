// import React from 'react'
// import classNames from 'classnames'

// import {
//   CAvatar,
//   CButton,
//   CButtonGroup,
//   CCard,
//   CCardBody,
//   CCardFooter,
//   CCardHeader,
//   CCol,
//   CProgress,
//   CRow,
//   CTable,
//   CTableBody,
//   CTableDataCell,
//   CTableHead,
//   CTableHeaderCell,
//   CTableRow,
// } from '@coreui/react'
// import CIcon from '@coreui/icons-react'
// import {
//   cibCcAmex,
//   cibCcApplePay,
//   cibCcMastercard,
//   cibCcPaypal,
//   cibCcStripe,
//   cibCcVisa,
//   cibGoogle,
//   cibFacebook,
//   cibLinkedin,
//   cifBr,
//   cifEs,
//   cifFr,
//   cifIn,
//   cifPl,
//   cifUs,
//   cibTwitter,
//   cilCloudDownload,
//   cilPeople,
//   cilUser,
//   cilUserFemale,
// } from '@coreui/icons'

// import avatar1 from 'src/assets/images/avatars/1.jpg'
// import avatar2 from 'src/assets/images/avatars/2.jpg'
// import avatar3 from 'src/assets/images/avatars/3.jpg'
// import avatar4 from 'src/assets/images/avatars/4.jpg'
// import avatar5 from 'src/assets/images/avatars/5.jpg'
// import avatar6 from 'src/assets/images/avatars/6.jpg'

// import WidgetsBrand from '../widgets/WidgetsBrand'
// import WidgetsDropdown from '../widgets/WidgetsDropdown'
// import MainChart from './MainChart'

// const Dashboard = () => {
//   const progressExample = [
//     { title: 'Visits', value: '29.703 Users', percent: 40, color: 'success' },
//     { title: 'Unique', value: '24.093 Users', percent: 20, color: 'info' },
//     { title: 'Pageviews', value: '78.706 Views', percent: 60, color: 'warning' },
//     { title: 'New Users', value: '22.123 Users', percent: 80, color: 'danger' },
//     { title: 'Bounce Rate', value: 'Average Rate', percent: 40.15, color: 'primary' },
//   ]

//   const progressGroupExample1 = [
//     { title: 'Monday', value1: 34, value2: 78 },
//     { title: 'Tuesday', value1: 56, value2: 94 },
//     { title: 'Wednesday', value1: 12, value2: 67 },
//     { title: 'Thursday', value1: 43, value2: 91 },
//     { title: 'Friday', value1: 22, value2: 73 },
//     { title: 'Saturday', value1: 53, value2: 82 },
//     { title: 'Sunday', value1: 9, value2: 69 },
//   ]

//   const progressGroupExample2 = [
//     { title: 'Male', icon: cilUser, value: 53 },
//     { title: 'Female', icon: cilUserFemale, value: 43 },
//   ]

//   const progressGroupExample3 = [
//     { title: 'Organic Search', icon: cibGoogle, percent: 56, value: '191,235' },
//     { title: 'Facebook', icon: cibFacebook, percent: 15, value: '51,223' },
//     { title: 'Twitter', icon: cibTwitter, percent: 11, value: '37,564' },
//     { title: 'LinkedIn', icon: cibLinkedin, percent: 8, value: '27,319' },
//   ]

//   const tableExample = [
//     {
//       avatar: { src: avatar1, status: 'success' },
//       user: {
//         name: 'Yiorgos Avraamu',
//         new: true,
//         registered: 'Jan 1, 2023',
//       },
//       country: { name: 'USA', flag: cifUs },
//       usage: {
//         value: 50,
//         period: 'Jun 11, 2023 - Jul 10, 2023',
//         color: 'success',
//       },
//       payment: { name: 'Mastercard', icon: cibCcMastercard },
//       activity: '10 sec ago',
//     },
//     {
//       avatar: { src: avatar2, status: 'danger' },
//       user: {
//         name: 'Avram Tarasios',
//         new: false,
//         registered: 'Jan 1, 2023',
//       },
//       country: { name: 'Brazil', flag: cifBr },
//       usage: {
//         value: 22,
//         period: 'Jun 11, 2023 - Jul 10, 2023',
//         color: 'info',
//       },
//       payment: { name: 'Visa', icon: cibCcVisa },
//       activity: '5 minutes ago',
//     },
//     {
//       avatar: { src: avatar3, status: 'warning' },
//       user: { name: 'Quintin Ed', new: true, registered: 'Jan 1, 2023' },
//       country: { name: 'India', flag: cifIn },
//       usage: {
//         value: 74,
//         period: 'Jun 11, 2023 - Jul 10, 2023',
//         color: 'warning',
//       },
//       payment: { name: 'Stripe', icon: cibCcStripe },
//       activity: '1 hour ago',
//     },
//     {
//       avatar: { src: avatar4, status: 'secondary' },
//       user: { name: 'Enéas Kwadwo', new: true, registered: 'Jan 1, 2023' },
//       country: { name: 'France', flag: cifFr },
//       usage: {
//         value: 98,
//         period: 'Jun 11, 2023 - Jul 10, 2023',
//         color: 'danger',
//       },
//       payment: { name: 'PayPal', icon: cibCcPaypal },
//       activity: 'Last month',
//     },
//     {
//       avatar: { src: avatar5, status: 'success' },
//       user: {
//         name: 'Agapetus Tadeáš',
//         new: true,
//         registered: 'Jan 1, 2023',
//       },
//       country: { name: 'Spain', flag: cifEs },
//       usage: {
//         value: 22,
//         period: 'Jun 11, 2023 - Jul 10, 2023',
//         color: 'primary',
//       },
//       payment: { name: 'Google Wallet', icon: cibCcApplePay },
//       activity: 'Last week',
//     },
//     {
//       avatar: { src: avatar6, status: 'danger' },
//       user: {
//         name: 'Friderik Dávid',
//         new: true,
//         registered: 'Jan 1, 2023',
//       },
//       country: { name: 'Poland', flag: cifPl },
//       usage: {
//         value: 43,
//         period: 'Jun 11, 2023 - Jul 10, 2023',
//         color: 'success',
//       },
//       payment: { name: 'Amex', icon: cibCcAmex },
//       activity: 'Last week',
//     },
//   ]

//   return (
//     <>
//       <WidgetsDropdown className="mb-4" />
//       <CCard className="mb-4">
//         <CCardBody>
//           <CRow>
//             <CCol sm={5}>
//               <h4 id="traffic" className="card-title mb-0">
//                 Traffic
//               </h4>
//               <div className="small text-body-secondary">January - July 2023</div>
//             </CCol>
//             <CCol sm={7} className="d-none d-md-block">
//               <CButton color="primary" className="float-end">
//                 <CIcon icon={cilCloudDownload} />
//               </CButton>
//               <CButtonGroup className="float-end me-3">
//                 {['Day', 'Month', 'Year'].map((value) => (
//                   <CButton
//                     color="outline-secondary"
//                     key={value}
//                     className="mx-0"
//                     active={value === 'Month'}
//                   >
//                     {value}
//                   </CButton>
//                 ))}
//               </CButtonGroup>
//             </CCol>
//           </CRow>
//           <MainChart />
//         </CCardBody>
//         <CCardFooter>
//           <CRow
//             xs={{ cols: 1, gutter: 4 }}
//             sm={{ cols: 2 }}
//             lg={{ cols: 4 }}
//             xl={{ cols: 5 }}
//             className="mb-2 text-center"
//           >
//             {progressExample.map((item, index, items) => (
//               <CCol
//                 className={classNames({
//                   'd-none d-xl-block': index + 1 === items.length,
//                 })}
//                 key={index}
//               >
//                 <div className="text-body-secondary">{item.title}</div>
//                 <div className="fw-semibold text-truncate">
//                   {item.value} ({item.percent}%)
//                 </div>
//                 <CProgress thin className="mt-2" color={item.color} value={item.percent} />
//               </CCol>
//             ))}
//           </CRow>
//         </CCardFooter>
//       </CCard>
//       <WidgetsBrand className="mb-4" withCharts />
//       <CRow>
//         <CCol xs>
//           <CCard className="mb-4">
//             <CCardHeader>Traffic {' & '} Sales</CCardHeader>
//             <CCardBody>
//               <CRow>
//                 <CCol xs={12} md={6} xl={6}>
//                   <CRow>
//                     <CCol xs={6}>
//                       <div className="border-start border-start-4 border-start-info py-1 px-3">
//                         <div className="text-body-secondary text-truncate small">New Clients</div>
//                         <div className="fs-5 fw-semibold">9,123</div>
//                       </div>
//                     </CCol>
//                     <CCol xs={6}>
//                       <div className="border-start border-start-4 border-start-danger py-1 px-3 mb-3">
//                         <div className="text-body-secondary text-truncate small">
//                           Recurring Clients
//                         </div>
//                         <div className="fs-5 fw-semibold">22,643</div>
//                       </div>
//                     </CCol>
//                   </CRow>
//                   <hr className="mt-0" />
//                   {progressGroupExample1.map((item, index) => (
//                     <div className="progress-group mb-4" key={index}>
//                       <div className="progress-group-prepend">
//                         <span className="text-body-secondary small">{item.title}</span>
//                       </div>
//                       <div className="progress-group-bars">
//                         <CProgress thin color="info" value={item.value1} />
//                         <CProgress thin color="danger" value={item.value2} />
//                       </div>
//                     </div>
//                   ))}
//                 </CCol>
//                 <CCol xs={12} md={6} xl={6}>
//                   <CRow>
//                     <CCol xs={6}>
//                       <div className="border-start border-start-4 border-start-warning py-1 px-3 mb-3">
//                         <div className="text-body-secondary text-truncate small">Pageviews</div>
//                         <div className="fs-5 fw-semibold">78,623</div>
//                       </div>
//                     </CCol>
//                     <CCol xs={6}>
//                       <div className="border-start border-start-4 border-start-success py-1 px-3 mb-3">
//                         <div className="text-body-secondary text-truncate small">Organic</div>
//                         <div className="fs-5 fw-semibold">49,123</div>
//                       </div>
//                     </CCol>
//                   </CRow>

//                   <hr className="mt-0" />

//                   {progressGroupExample2.map((item, index) => (
//                     <div className="progress-group mb-4" key={index}>
//                       <div className="progress-group-header">
//                         <CIcon className="me-2" icon={item.icon} size="lg" />
//                         <span>{item.title}</span>
//                         <span className="ms-auto fw-semibold">{item.value}%</span>
//                       </div>
//                       <div className="progress-group-bars">
//                         <CProgress thin color="warning" value={item.value} />
//                       </div>
//                     </div>
//                   ))}

//                   <div className="mb-5"></div>

//                   {progressGroupExample3.map((item, index) => (
//                     <div className="progress-group" key={index}>
//                       <div className="progress-group-header">
//                         <CIcon className="me-2" icon={item.icon} size="lg" />
//                         <span>{item.title}</span>
//                         <span className="ms-auto fw-semibold">
//                           {item.value}{' '}
//                           <span className="text-body-secondary small">({item.percent}%)</span>
//                         </span>
//                       </div>
//                       <div className="progress-group-bars">
//                         <CProgress thin color="success" value={item.percent} />
//                       </div>
//                     </div>
//                   ))}
//                 </CCol>
//               </CRow>

//               <br />

//               <CTable align="middle" className="mb-0 border" hover responsive>
//                 <CTableHead className="text-nowrap">
//                   <CTableRow>
//                     <CTableHeaderCell className="bg-body-tertiary text-center">
//                       <CIcon icon={cilPeople} />
//                     </CTableHeaderCell>
//                     <CTableHeaderCell className="bg-body-tertiary">User</CTableHeaderCell>
//                     <CTableHeaderCell className="bg-body-tertiary text-center">
//                       Country
//                     </CTableHeaderCell>
//                     <CTableHeaderCell className="bg-body-tertiary">Usage</CTableHeaderCell>
//                     <CTableHeaderCell className="bg-body-tertiary text-center">
//                       Payment Method
//                     </CTableHeaderCell>
//                     <CTableHeaderCell className="bg-body-tertiary">Activity</CTableHeaderCell>
//                   </CTableRow>
//                 </CTableHead>
//                 <CTableBody>
//                   {tableExample.map((item, index) => (
//                     <CTableRow v-for="item in tableItems" key={index}>
//                       <CTableDataCell className="text-center">
//                         <CAvatar size="md" src={item.avatar.src} status={item.avatar.status} />
//                       </CTableDataCell>
//                       <CTableDataCell>
//                         <div>{item.user.name}</div>
//                         <div className="small text-body-secondary text-nowrap">
//                           <span>{item.user.new ? 'New' : 'Recurring'}</span> | Registered:{' '}
//                           {item.user.registered}
//                         </div>
//                       </CTableDataCell>
//                       <CTableDataCell className="text-center">
//                         <CIcon size="xl" icon={item.country.flag} title={item.country.name} />
//                       </CTableDataCell>
//                       <CTableDataCell>
//                         <div className="d-flex justify-content-between text-nowrap">
//                           <div className="fw-semibold">{item.usage.value}%</div>
//                           <div className="ms-3">
//                             <small className="text-body-secondary">{item.usage.period}</small>
//                           </div>
//                         </div>
//                         <CProgress thin color={item.usage.color} value={item.usage.value} />
//                       </CTableDataCell>
//                       <CTableDataCell className="text-center">
//                         <CIcon size="xl" icon={item.payment.icon} />
//                       </CTableDataCell>
//                       <CTableDataCell>
//                         <div className="small text-body-secondary text-nowrap">Last login</div>
//                         <div className="fw-semibold text-nowrap">{item.activity}</div>
//                       </CTableDataCell>
//                     </CTableRow>
//                   ))}
//                 </CTableBody>
//               </CTable>
//             </CCardBody>
//           </CCard>
//         </CCol>
//       </CRow>
//     </>
//   )
// }

// export default Dashboard

// import React from 'react'
// import { CRow, CCol, CCard, CCardBody, CCardTitle, CCardText } from '@coreui/react'
// import { CIcon } from '@coreui/icons-react'
// import { cilUser, cilMoney, cilMap, cilChartPie, cilGraph, cilGradient, cilArrowRight, cilArrowThickRight } from '@coreui/icons'

// const Dashboard = () => {
//   // Example data
//   const approvedUsers = 120
//   const todaysBid = 4500
//   const numberOfMarkets = 15

//   const cardStyle = {
//     borderRadius: '15px',
//     color: 'white',
//     cursor: 'pointer',
//     transition: 'transform 0.2s',
//   }

//   const cardHover = {
//     transform: 'scale(1.05)',
//   }

//   return (
//     <div style={{ padding: '30px', backgroundColor: '#f2f5e5ff', minHeight: '100vh' }}>
//       <CRow className="mb-4 justify-content-center">
//         <CCol sm={6}>
//           <CCard
//             style={{
//               ...cardStyle,
//               background: 'linear-gradient(135deg, #f7971e 0%, #f7ab07ff 100%)',
//             }}
//             onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.05)')}
//             onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
//           >
//             <CCardBody className="d-flex align-items-center justify-content-between">
//               <div style={{ flex:'1',textAlign: 'center' }}>
//                 <CCardText style={{ fontSize: '28px', fontWeight: 'bold' }}>{approvedUsers}</CCardText>
//                 <CCardTitle style={{ fontSize: '18px', marginBottom: '5px' }}>Approved Users</CCardTitle>
//               </div>
//             <CIcon icon={cilUser} size="3xl" style={{ marginRight: '20px' }} />
//             </CCardBody>
//             <div
// style={{borderTop: '1px solid rgba(255,255,255,0.3)',justifyContent:'center',gap:'10px',padding: '8px 12px',display: 'flex',alignItems: 'center',color: '#fff',fontWeight: '500',cursor: 'pointer',}}>
//         <span>More Info</span>
//         <span
// style={{display: 'inline-flex',justifyContent: 'center',alignItems: 'center',width: '28px',height: '28px',borderRadius: '50%',border: '1px solid #fff', backgroundColor: '#fff', }}>
//     <CIcon icon={cilArrowRight} size="sm" style={{ color: '#f7971e' }} />
//   </span>
//       </div>
//           </CCard>
//         </CCol>
//       </CRow>

  

// <CRow className="mb-4 justify-content-center">
//   <CCol sm={6}>
//     <CCard
//       style={{
//         ...cardStyle,
//          background: 'linear-gradient(135deg, #144c50ff 0%, #72ebdbff 100%)',
//         transition: 'transform 0.3s', 
//       }}
//       onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.05)')}
//       onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
//     >
//       <CCardBody
//         className="d-flex align-items-center justify-content-between"
//       >
//        <div style={{ flex:'1',textAlign: 'center' }}>
//           <CCardText style={{ fontSize: '28px', fontWeight: 'bold' }}>{todaysBid}</CCardText>
//           <CCardTitle style={{ fontSize: '18px', marginBottom: '5px' }}>Today's Bid Amount</CCardTitle>
//         </div>
//         <CIcon icon={cilMoney} size="3xl" />
//       </CCardBody>
//       <div
// style={{borderTop: '1px solid rgba(255,255,255,0.3)',justifyContent:'center',padding: '8px 12px',gap:'10px',display: 'flex',alignItems: 'center',color: '#fff',fontWeight: '500',cursor: 'pointer',}}>
//         <span>More Info</span>
//         <span
// style={{display: 'inline-flex',justifyContent: 'center',alignItems: 'center',width: '28px',height: '28px',borderRadius: '50%',border: '1px solid #fff', backgroundColor: '#fff', }}>
//     <CIcon icon={cilArrowRight} size="sm" style={{ color: '#144c50ff' }} />
//   </span>
//       </div>
//     </CCard>
//   </CCol>
// </CRow>

//       <CRow className="mb-4 justify-content-center">
//         <CCol sm={6}>
//           <CCard
//             style={{
//               ...cardStyle,
             
//               background: 'linear-gradient(135deg, #ff3765ff 0%, #f34c73ff 100%)',
//             }}
//             onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.05)')}
//             onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}>
//             {/* <CCardBody className="d-flex align-items-center"> */}
//             <CCardBody className="d-flex align-items-center justify-content-between">
//               <div style={{ flex:'1',textAlign: 'center' }}>
//                 <CCardText style={{ fontSize: '28px', fontWeight: 'bold' }}>{numberOfMarkets}</CCardText>
//                 <CCardTitle style={{ fontSize: '18px', marginBottom: '5px' }}>Number of Markets</CCardTitle>
//               </div>
//               <CIcon icon={cilChartPie} size="3xl" style={{ marginBottom: '20px' }} />
//             </CCardBody>
//             <div
//          style={{borderTop: '1px solid rgba(255,255,255,0.3)',justifyContent:'center',gap:'10px',padding: '8px 12px',display: 'flex',alignItems: 'center',color: '#fff',fontWeight: '500',cursor: 'pointer',}}>
//         <span>More Info</span>
//         <span
//         style={{display: 'inline-flex',justifyContent: 'center',alignItems: 'center',width: '28px',height: '28px',borderRadius: '50%',border: '1px solid #fff', backgroundColor: '#fff', }}>
//        <CIcon icon={cilArrowRight} size="sm" style={{ color: '#ff3765ff' }} />
//         </span>
//       </div>
//           </CCard>
//         </CCol>
//       </CRow>
//     </div>
//   )
// }

// export default Dashboard

// import React from 'react'
// import { CRow, CCol, CCard, CCardBody, CCardTitle, CCardText } from '@coreui/react'
// import { CIcon } from '@coreui/icons-react'
// import { cilUser, cilMoney, cilChartPie, cilArrowRight } from '@coreui/icons'

// const Dashboard = () => {
//   // Example data
//   const approvedUsers = 120
//   const todaysBid = 4500
//   const numberOfMarkets = 15

//   const cardStyle = {
//     borderRadius: '15px',
//     color: 'white',
//     cursor: 'pointer',
//     transition: 'transform 0.2s',
//     height: '100%',
//   }

//   return (
//     <div style={{ padding: '30px', backgroundColor: '#f2f5e5ff', minHeight: '100vh' }}>
//       <h2 className="mb-4 text-center">Dashboard Overview</h2>
      
//       <CRow className="mb-4">
//         <CCol md={4} className="mb-3 mb-md-0">
//           <CCard
//             style={{
//               ...cardStyle,
//               background: 'linear-gradient(135deg, #f7971e 0%, #f7ab07ff 100%)',
//             }}
//             onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.05)')}
//             onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
//           >
//             <CCardBody className="d-flex align-items-center justify-content-between">
//               <div style={{ flex:'1', textAlign: 'center' }}>
//                 <CCardText style={{ fontSize: '28px', fontWeight: 'bold' }}>{approvedUsers}</CCardText>
//                 <CCardTitle style={{ fontSize: '18px', marginBottom: '5px' }}>Approved Users</CCardTitle>
//               </div>
//               <CIcon icon={cilUser} size="3xl" style={{ marginRight: '20px' }} />
//             </CCardBody>
//             <div style={{
//               borderTop: '1px solid rgba(255,255,255,0.3)',
//               justifyContent:'center',
//               gap:'10px',
//               padding: '8px 12px',
//               display: 'flex',
//               alignItems: 'center',
//               color: '#fff',
//               fontWeight: '500',
//               cursor: 'pointer',
//             }}>
//               <span>More Info</span>
//               <span style={{
//                 display: 'inline-flex',
//                 justifyContent: 'center',
//                 alignItems: 'center',
//                 width: '28px',
//                 height: '28px',
//                 borderRadius: '50%',
//                 border: '1px solid #fff', 
//                 backgroundColor: '#fff', 
//               }}>
//                 <CIcon icon={cilArrowRight} size="sm" style={{ color: '#f7971e' }} />
//               </span>
//             </div>
//           </CCard>
//         </CCol>

//         <CCol md={4} className="mb-3 mb-md-0">
//           <CCard
//             style={{
//               ...cardStyle,
//               background: 'linear-gradient(135deg, #144c50ff 0%, #72ebdbff 100%)',
//             }}
//             onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.05)')}
//             onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
//           >
//             <CCardBody className="d-flex align-items-center justify-content-between">
//               <div style={{ flex:'1', textAlign: 'center' }}>
//                 <CCardText style={{ fontSize: '28px', fontWeight: 'bold' }}>{todaysBid}</CCardText>
//                 <CCardTitle style={{ fontSize: '18px', marginBottom: '5px' }}>Today's Bid Amount</CCardTitle>
//               </div>
//               <CIcon icon={cilMoney} size="3xl" />
//             </CCardBody>
//             <div style={{
//               borderTop: '1px solid rgba(255,255,255,0.3)',
//               justifyContent:'center',
//               padding: '8px 12px',
//               gap:'10px',
//               display: 'flex',
//               alignItems: 'center',
//               color: '#fff',
//               fontWeight: '500',
//               cursor: 'pointer',
//             }}>
//               <span>More Info</span>
//               <span style={{
//                 display: 'inline-flex',
//                 justifyContent: 'center',
//                 alignItems: 'center',
//                 width: '28px',
//                 height: '28px',
//                 borderRadius: '50%',
//                 border: '1px solid #fff', 
//                 backgroundColor: '#fff', 
//               }}>
//                 <CIcon icon={cilArrowRight} size="sm" style={{ color: '#144c50ff' }} />
//               </span>
//             </div>
//           </CCard>
//         </CCol>

//         <CCol md={4}>
//           <CCard
//             style={{
//               ...cardStyle,
//               background: 'linear-gradient(135deg, #ff3765ff 0%, #f34c73ff 100%)',
//             }}
//             onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.05)')}
//             onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
//           >
//             <CCardBody className="d-flex align-items-center justify-content-between">
//               <div style={{ flex:'1', textAlign: 'center' }}>
//                 <CCardText style={{ fontSize: '28px', fontWeight: 'bold' }}>{numberOfMarkets}</CCardText>
//                 <CCardTitle style={{ fontSize: '18px', marginBottom: '5px' }}>Number of Markets</CCardTitle>
//               </div>
//               <CIcon icon={cilChartPie} size="3xl" />
//             </CCardBody>
//             <div style={{
//               borderTop: '1px solid rgba(255,255,255,0.3)',
//               justifyContent:'center',
//               gap:'10px',
//               padding: '8px 12px',
//               display: 'flex',
//               alignItems: 'center',
//               color: '#fff',
//               fontWeight: '500',
//               cursor: 'pointer',
//             }}>
//               <span>More Info</span>
//               <span style={{
//                 display: 'inline-flex',
//                 justifyContent: 'center',
//                 alignItems: 'center',
//                 width: '28px',
//                 height: '28px',
//                 borderRadius: '50%',
//                 border: '1px solid #fff', 
//                 backgroundColor: '#fff', 
//               }}>
//                 <CIcon icon={cilArrowRight} size="sm" style={{ color: '#ff3765ff' }} />
//               </span>
//             </div>
//           </CCard>
//         </CCol>
//       </CRow>
//     </div>
//   )
// }

// export default Dashboard


import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { CRow, CCol, CCard, CCardBody, CCardTitle, CCardText } from '@coreui/react'
import { CIcon } from '@coreui/icons-react'
import { cilUser, cilMoney, cilChartPie, cilArrowRight, cilCalendar } from '@coreui/icons'

const Dashboard = () => {
  const navigate = useNavigate()
  const [usersCount, setUsersCount] = useState(0)
  const [marketsCount, setMarketsCount] = useState(0)
  const [bidAmount, setBidAmount] = useState(0)
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])
  const [gameTypeData, setGameTypeData] = useState({})
  const [loading, setLoading] = useState({
    users: true,
    markets: true,
    bids: true,
    gameTypes: true
  })

  const getAuthToken = () => {
    return localStorage.getItem('authToken') || sessionStorage.getItem('authToken')
  }

  // Format date from YYYY-MM-DD to DD/MM/YYYY for API
  const formatDateForAPI = (dateString) => {
    if (!dateString) return '';
    
    // Convert from YYYY-MM-DD to DD/MM/YYYY
    const dateParts = dateString.split('-');
    if (dateParts.length === 3) {
      return `${dateParts[2]}/${dateParts[1]}/${dateParts[0]}`;
    }
    return dateString;
  }

  useEffect(() => {
    const authToken = getAuthToken()
    
    if (!authToken) {
      console.error('No authentication token found')
      setLoading({ users: false, markets: false, bids: false, gameTypes: false })
      return
    }

    // Fetch users data with authentication
    fetch('https://api.dmbossbusiness.com/api/v1/admin/users', {
      headers: {
        'Authorization': `Bearer ${authToken}`,
        'Content-Type': 'application/json'
      }
    })
      .then(response => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }
        return response.json()
      })
      .then(data => {
        if (data.success) {
          setUsersCount(data.count)
        }
        setLoading(prev => ({ ...prev, users: false }))
      })
      .catch(error => {
        console.error('Error fetching users:', error)
        setLoading(prev => ({ ...prev, users: false }))
      })

    // Fetch markets data
    fetch('https://api.dmbossbusiness.com/api/v1/games/games', {
      headers: {
        'Authorization': `Bearer ${authToken}`,
        'Content-Type': 'application/json'
      }
    })
      .then(response => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }
        return response.json()
      })
      .then(data => {
        if (data.success === 1 && Array.isArray(data.games)) {
          setMarketsCount(data.games.length)
        } else {
          console.error('Unexpected API response structure:', data)
          setMarketsCount(0)
        }
        setLoading(prev => ({ ...prev, markets: false }))
      })
      .catch(error => {
        console.error('Error fetching markets:', error)
        setLoading(prev => ({ ...prev, markets: false }))
      })

    // Fetch bid amount and game type data for the selected date
    fetchBidAmount(authToken, selectedDate)
    fetchGameTypeData(authToken, selectedDate)
  }, [selectedDate])

  // Function to fetch bid amount for a specific date
  const fetchBidAmount = async (authToken, date) => {
    try {
      setLoading(prev => ({ ...prev, bids: true }))
      
      // Format date for API (DD/MM/YYYY)
      const formattedDate = formatDateForAPI(date)
      
      // Fetch all bets for the selected date
      const response = await fetch(`https://api.dmbossbusiness.com/api/v1/user/bets/get-bet?Date=${formattedDate}`, {
        headers: {
          'Authorization': `Bearer ${authToken}`,
          'Content-Type': 'application/json'
        }
      })
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      
      const data = await response.json()
      
      if (data.success === 1 && Array.isArray(data.bets)) {
        // Calculate total bid amount for the date
        const totalBidAmount = data.bets.reduce((sum, bet) => sum + (parseFloat(bet.amount) || 0), 0)
        setBidAmount(totalBidAmount)
      } else {
        setBidAmount(0)
      }
    } catch (error) {
      console.error('Error fetching bid amount:', error)
      setBidAmount(0)
    } finally {
      setLoading(prev => ({ ...prev, bids: false }))
    }
  }

  // Function to fetch game type data for the chart
  const fetchGameTypeData = async (authToken, date) => {
    try {
      setLoading(prev => ({ ...prev, gameTypes: true }))
      
      // Format date for API (DD/MM/YYYY)
      const formattedDate = formatDateForAPI(date)
      
      // Fetch all bets for the selected date
      const response = await fetch(`https://api.dmbossbusiness.com/api/v1/user/bets/get-bet?Date=${formattedDate}`, {
        headers: {
          'Authorization': `Bearer ${authToken}`,
          'Content-Type': 'application/json'
        }
      })
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      
      const data = await response.json()
      
      if (data.success === 1 && Array.isArray(data.bets)) {
        // Count bets by game type
        const gameTypeCounts = {}
        
        data.bets.forEach(bet => {
          const gameType = bet.gameType
          if (gameTypeCounts[gameType]) {
            gameTypeCounts[gameType] += 1
          } else {
            gameTypeCounts[gameType] = 1
          }
        })
        
        setGameTypeData(gameTypeCounts)
      } else {
        setGameTypeData({})
      }
    } catch (error) {
      console.error('Error fetching game type data:', error)
      setGameTypeData({})
    } finally {
      setLoading(prev => ({ ...prev, gameTypes: false }))
    }
  }

  // Handle date change
  const handleDateChange = (e) => {
    setSelectedDate(e.target.value)
  }

  // Handle card clicks for navigation
  const handleCardClick = (path) => {
    navigate(path)
  }

  // Format game type for display
  const formatGameType = (gameType) => {
    const gameTypeMap = {
      'SINGLE_ANK': 'Single Ank',
      'JODI': 'Jodi',
      'SINGLE_PATTI': 'Single Patti',
      'DOUBLE_PATTI': 'Double Patti',
      'TRIPLE_PATTI': 'Triple Patti',
      'HALF_SANGAM': 'Half Sangam',
      'FULL_SANGAM': 'Full Sangam',
      'GROUP_JODI': 'Group Jodi',
      'PANEL_GROUP': 'Panel Group',
      'BULK_JODI': 'Bulk Jodi',
      'BULK_SP': 'Bulk Single Patti',
      'BULK_DP': 'Bulk Double Patti'
    };
    
    return gameTypeMap[gameType] || gameType;
  }

  const cardStyle = {
    borderRadius: '15px',
    color: 'white',
    cursor: 'pointer',
    transition: 'transform 0.2s',
    height: '100%',
  }

  const chartContainerStyle = {
    backgroundColor: 'white',
    borderRadius: '15px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    padding: '20px',
    height: '100%'
  }

  // Game Type Distribution Chart
  const GameTypeChart = () => {
    const gameTypes = Object.keys(gameTypeData)
    const counts = Object.values(gameTypeData)
    
    // If no data is available yet
    if (loading.gameTypes || gameTypes.length === 0) {
      return (
        <div style={chartContainerStyle}>
          <h5 className="text-center mb-3">Game Type Distribution ({selectedDate})</h5>
          <div className="text-center mt-4">
            {loading.gameTypes ? 'Loading game type data...' : 'No bid data available for this date'}
          </div>
        </div>
      )
    }
    
    // Calculate maximum value for scaling
    const maxCount = Math.max(...counts)
    
    return (
      <div style={chartContainerStyle}>
        <h5 className="text-center mb-3">Game Type Distribution ({selectedDate})</h5>
        <div style={{ position: 'relative', height: '250px' }}>
          <div style={{
            position: 'absolute',
            bottom: '30px',
            left: '40px',
            right: '20px',
            height: '200px',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between'
          }}>
            {gameTypes.map((gameType, index) => (
              <div key={index} style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                width: `${100 / gameTypes.length}%`
              }}>
                <div style={{
                  height: `${(counts[index] / maxCount) * 160}px`,
                  width: '20px',
                  backgroundColor: 'rgba(75, 192, 192, 0.6)',
                  borderRadius: '4px 4px 0 0'
                }}></div>
                <span style={{ fontSize: '12px', marginTop: '5px', textAlign: 'center' }}>
                  {formatGameType(gameType).split(' ').map((word, i) => (
                    <div key={i}>{word}</div>
                  ))}
                </span>
              </div>
            ))}
          </div>
          {/* Y-axis labels */}
          <div style={{
            position: 'absolute',
            left: '0',
            bottom: '30px',
            top: '0',
            width: '40px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}>
            {[0, Math.floor(maxCount/2), maxCount].map((value) => (
              <span key={value} style={{ fontSize: '10px' }}>{value}</span>
            ))}
          </div>
        </div>
      </div>
    )
  }

  const PieChart = () => {
    return (
      <div style={chartContainerStyle}>
        <h5 className="text-center mb-3">Market Share Distribution</h5>
        <div style={{ position: 'relative', height: '250px', width: '100%', display: 'flex', justifyContent: 'center' }}>
          {/* This is a simplified representation of a pie chart */}
          <div style={{
            position: 'relative',
            width: '200px',
            height: '200px',
            borderRadius: '50%',
            background: 'conic-gradient(rgba(255, 99, 132, 0.8) 0% 45%, rgba(54, 162, 235, 0.8) 45% 70%, rgba(255, 206, 86, 0.8) 70% 90%, rgba(75, 192, 192, 0.8) 90% 100%)'
          }}></div>
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            backgroundColor: 'white',
            borderRadius: '50%',
            width: '80px',
            height: '80px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 'bold'
          }}></div>
          
          {/* Legend */}
          <div style={{
            position: 'absolute',
            right: '10px',
            top: '50%',
            transform: 'translateY(-50%)'
          }}>
            {['Market A', 'Market B', 'Market C', 'Market D'].map((label, index) => (
              <div key={index} style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
                <div style={{
                  width: '12px',
                  height: '12px',
                  backgroundColor: ['rgba(255, 99, 132, 0.8)', 'rgba(54, 162, 235, 0.8)', 'rgba(255, 206, 86, 0.8)', 'rgba(75, 192, 192, 0.8)'][index],
                  marginRight: '5px',
                  borderRadius: '2px'
                }}></div>
                <span style={{ fontSize: '12px' }}>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div style={{ padding: '30px', backgroundColor: '#f2f5e5ff', minHeight: '100vh' }}>
      <h2 className="mb-4 text-center">Dashboard Overview</h2>
      
      {/* First Row - Stats Cards */}
      <CRow className="mb-4">
        <CCol md={4} className="mb-3 mb-md-0">
          <CCard
            style={{
              ...cardStyle,
              background: 'linear-gradient(135deg, #f7971e 0%, #f7ab07ff 100%)',
            }}
            onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.05)')}
            onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
            onClick={() => handleCardClick('/userManagement')}
          >
            <CCardBody className="d-flex align-items-center justify-content-between">
              <div style={{ flex:'1', textAlign: 'center' }}>
                <CCardText style={{ fontSize: '28px', fontWeight: 'bold' }}>
                  {loading.users ? 'Loading...' : usersCount}
                </CCardText>
                <CCardTitle style={{ fontSize: '18px', marginBottom: '5px' }}>Users</CCardTitle>
              </div>
              <CIcon icon={cilUser} size="xl" style={{ marginRight: '20px' }} />
            </CCardBody>
            <div style={{
              borderTop: '1px solid rgba(255,255,255,0.3)',
              justifyContent:'center',
              gap:'10px',
              padding: '8px 12px',
              display: 'flex',
              alignItems: 'center',
              color: '#fff',
              fontWeight: '500',
              cursor: 'pointer',
            }}>
              <span>More Info</span>
              <span style={{
                display: 'inline-flex',
                justifyContent: 'center',
                alignItems: 'center',
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                border: '1px solid #fff', 
                backgroundColor: '#fff', 
              }}>
                <CIcon icon={cilArrowRight} size="sm" style={{ color: '#f7971e' }} />
              </span>
            </div>
          </CCard>
        </CCol>

        <CCol md={4} className="mb-3 mb-md-0">
          <CCard
            style={{
              ...cardStyle,
              background: 'linear-gradient(135deg, #144c50ff 0%, #72ebdbff 100%)',
              position: 'relative'
            }}
            onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.05)')}
            onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
          >
            {/* Date Picker in top right corner */}
            <div style={{
              position: 'absolute',
              top: '10px',
              right: '10px',
              zIndex: 1
            }}>
              <label htmlFor="bid-date" style={{ cursor: 'pointer' }}>
                <CIcon icon={cilCalendar} size="lg" style={{ color: 'white' }} />
              </label>
              <input
                id="bid-date"
                type="date"
                value={selectedDate}
                onChange={handleDateChange}
                style={{
                  position: 'absolute',
                  top: '0',
                  right: '0',
                  width: '24px',
                  height: '24px',
                  opacity: 0,
                  cursor: 'pointer'
                }}
              />
            </div>
            
            <CCardBody 
              className="d-flex align-items-center justify-content-between"
            >
              <div style={{ flex:'1', textAlign: 'center' }}>
                <CCardText style={{ fontSize: '28px', fontWeight: 'bold' }}>
                  {loading.bids ? 'Loading...' : `₹${bidAmount.toLocaleString('en-IN')}`}
                </CCardText>
                <CCardTitle style={{ fontSize: '18px', marginBottom: '5px' }}>
                  {selectedDate === new Date().toISOString().split('T')[0] ? "Today's" : "Selected Date's"} Bid Amount
                </CCardTitle>
              </div>
              <CIcon icon={cilMoney} size="xl" />
            </CCardBody>
            <div style={{
              borderTop: '1px solid rgba(255,255,255,0.3)',
              justifyContent:'center',
              padding: '8px 12px',
              gap:'10px',
              display: 'flex',
              alignItems: 'center',
              color: '#fff',
              fontWeight: '500',
              cursor: 'pointer',
            }}
            onClick={() => handleCardClick('/reportManagement/bidHistory')}
            >
              <span>More Info</span>
              <span style={{
                display: 'inline-flex',
                justifyContent: 'center',
                alignItems: 'center',
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                border: '1px solid #fff', 
                backgroundColor: '#fff', 
              }}>
                <CIcon icon={cilArrowRight} size="sm" style={{ color: '#144c50ff' }} />
              </span>
            </div>
          </CCard>
        </CCol>

        <CCol md={4}>
          <CCard
            style={{
              ...cardStyle,
              background: 'linear-gradient(135deg, #ff3765ff 0%, #f34c73ff 100%)',
            }}
            onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.05)')}
            onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
            onClick={() => handleCardClick('/gameManage/gameList')}
          >
            <CCardBody className="d-flex align-items-center justify-content-between">
              <div style={{ flex:'1', textAlign: 'center' }}>
                <CCardText style={{ fontSize: '28px', fontWeight: 'bold' }}>
                  {loading.markets ? 'Loading...' : marketsCount}
                </CCardText>
                <CCardTitle style={{ fontSize: '18px', marginBottom: '5px' }}>Number of Markets</CCardTitle>
              </div>
              <CIcon icon={cilChartPie} size="xl" />
            </CCardBody>
            <div style={{
              borderTop: '1px solid rgba(255,255,255,0.3)',
              justifyContent:'center',
              gap:'10px',
              padding: '8px 12px',
              display: 'flex',
              alignItems: 'center',
              color: '#fff',
              fontWeight: '500',
              cursor: 'pointer',
            }}>
              <span>More Info</span>
              <span style={{
                display: 'inline-flex',
                justifyContent: 'center',
                alignItems: 'center',
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                border: '1px solid #fff', 
                backgroundColor: 'rgba(255,255,255,0.3)', 
              }}>
                <CIcon icon={cilArrowRight} size="sm" style={{ color: '#ff3765ff' }} />
              </span>
            </div>
          </CCard>
        </CCol>
      </CRow>

      {/* Second Row - Charts */}
      <CRow>
        <CCol lg={8} className="mb-3 mb-lg-0">
          <GameTypeChart />
        </CCol>
        <CCol lg={4}>
          <PieChart />
        </CCol>
      </CRow>
    </div>
  )
}

export default Dashboard