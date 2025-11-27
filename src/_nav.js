import CIcon from '@coreui/icons-react'
import '@fortawesome/fontawesome-free/css/all.min.css'
import { cilSpeedometer } from '@coreui/icons'
import { CNavGroup, CNavItem, CNavTitle } from '@coreui/react'
import { getUserRole, hasPermission } from './utils/permission'

const menuPermissions = {
  dashboard: 'dashboard',
  roleManagement: 'role_management',
  userManagement: 'user_management',
  profitLoss: 'profit_loss',
  declareResult: 'declare_result',
  winningDetails: 'winning_details',
  imageSlider: 'image_slider',
  loadReport: 'load_report',
  reportManagement: 'report_management',
  walletManagement: 'wallet_management',
  settings: 'settings',
  gameManagement: 'game_management',
  noticeManagement: 'notice_management',
  transactionManagement: 'transaction'
}

const getNavItems = () => {
  try {
    const userRole = getUserRole()
    const isSuperAdmin = userRole === 'superadmin'
    
    const navItems = []

    // Dashboard - always visible for authenticated users
    navItems.push({
      component: CNavItem,
      name: 'Dashboard',
      to: '/dashboard',
      icon: <CIcon icon={cilSpeedometer} customClassName="nav-icon" />,
    })
    
    
       
     // Transaction Management - FIXED: Added missing closing brace
    // if (isSuperAdmin || hasPermission(menuPermissions.transactionManagement)) {
    //   navItems.push({
    //     component: CNavItem,
    //     name: 'All Transactions',
    //     to: '/transactions',
    //     icon: <i className="fas fa-exchange-alt"></i>,
    //     badge: {
    //       color: 'info',
    //       text: 'NEW',
    //     },
    //   })
    // }

    if (isSuperAdmin || hasPermission(menuPermissions.userManagement)) {
      navItems.push({
        component: CNavItem,
        name: 'User Management',
        to: '/userManagement',
        icon: <i className="fas fa-th"></i>,
        badge: {
          color: 'danger',
          text: 'NEW',
        },
      })
    }
    
    // Profit Loss
    if (isSuperAdmin || hasPermission(menuPermissions.profitLoss)) {
      navItems.push({
        component: CNavItem,
        name: 'Profit Loss',
        to: '/profitLoss',
        icon: <i className="fas fa-th"></i>,
        badge: {
          color: 'danger',
          text: 'NEW',
        },
      })
    }

    // Profit Loss
    if (isSuperAdmin || hasPermission(menuPermissions.profitLossBid)) {
      navItems.push({
        component: CNavItem,
        name: 'Profit Loss Bid',
        to: '/profitLossBid',
        icon: <i className="fas fa-th"></i>,
        badge: {
          color: 'danger',
          text: 'NEW',
        },
      })
    }
    
    // Declare Result
    if (isSuperAdmin || hasPermission(menuPermissions.declareResult)) {
      navItems.push({
        component: CNavItem,
        name: 'Declare Result',
        to: '/declareResult',
        icon: <i className="fas fa-th"></i>,
      })
    }
    
    // Winning Details
    if (isSuperAdmin || hasPermission(menuPermissions.winningDetails)) {
      navItems.push({
        component: CNavItem,
        name: 'Winning Details',
        to: '/winningDetails',
        icon: <i className="fas fa-th"></i>,
      })
    }
    
    // Image Slider
    // if (isSuperAdmin || hasPermission(menuPermissions.imageSlider)) {
    //   navItems.push({
    //     component: CNavItem,
    //     name: 'Image Slider',
    //     to: '/imageSlider',
    //     icon: <i className="fas fa-th"></i>,
    //   })
    // }
    
    // Load Report
    if (isSuperAdmin || hasPermission(menuPermissions.loadReport)) {
      navItems.push({
        component: CNavItem,
        name: 'Load Report',
        to: '/loadReport',
        icon: <i className="far fa-circle"></i>,
      })
    }

    if (isSuperAdmin || hasPermission(menuPermissions.bidHistory)) {
      navItems.push({
        component: CNavItem,
        name: 'Bid History',
        to: '/reportManagement/bidHistory',
        icon: <i className="fas fa-file"></i>,
      })
    }

    if (isSuperAdmin || hasPermission(menuPermissions.setQRCodeForm)) {
      navItems.push({
        component: CNavItem,
        name: 'QR Code',
        to: '/settings/setQRCodeForm',
        icon: <i className="fas fa-file"></i>,
      })
    }

    // {
          //   component: CNavItem,
          //   name: 'QR Code',
          //   to: '/settings/setQRCodeForm',
          // },
    
   
    
    // Wallet Management
    if (isSuperAdmin || hasPermission(menuPermissions.walletManagement)) {
      navItems.push({
        component: CNavGroup,
        name: 'Wallet Management',
        icon: <i className="fas fa-chart-pie"></i>,
        items: [
          {
            component: CNavItem,
            name: 'Withdraw Pending Request',
            to: '/walletManagement/withdrawPoint',
          },
          {
            component: CNavItem,
            name: 'Deposit Pending Request',
            to: '/walletManagement/depositePoint',
          },
          // {
          //   component: CNavItem,
          //   name: 'Add Point',
          //   to: '/walletManagement/addPoint',
          // },
          {
            component: CNavItem,
            name: 'Withdraw Report',
            to: '/walletManagement/withdrawReport',
          },
          {
            component: CNavItem,
            name: 'Deposite Report',
            to: '/walletManagement/depositeReport',
          },
        ],
      })
    }
    
    // Settings
    if (isSuperAdmin || hasPermission(menuPermissions.settings)) {
      navItems.push({
        component: CNavGroup,
        name: 'Settings',
        icon: <i className="fas fa-tree"></i>,
        items: [
          {
            component: CNavItem,
            name: 'Main Setting',
            to: '/settings/mainSetting',
          },
          {
            component: CNavItem,
            name: 'Contact Us',
            to: '/settings/contactUsForm',
          },
          {
            component: CNavItem,
            name: 'Activity Logs',
            to: '/settings/activityLogsForms',
          },
          {
            component: CNavItem,
            name: 'Change Password',
            to: '/settings/changePasswordForm',
          },

         {  
        component: CNavItem,
        name: 'Image Slider',
        to: '/settings/imageSlider',
        
         }

          // {
          //   component: CNavItem,
          //   name: 'QR Code',
          //   to: '/settings/setQRCodeForm',
          // },
        ],
      })
    }
    
    // Game Management
    if (isSuperAdmin || hasPermission(menuPermissions.gameManagement)) {
      navItems.push({
        component: CNavGroup,
        name: 'Game Management',
        icon: <i className="fas fa-edit"></i>,
        items: [
          {
            component: CNavItem,
            name: 'Game List',
            to: '/gameManage/gameList',
          },
          {
            component: CNavItem,
            name: 'Game Rate',
            to: '/gameManage/gameRate',
          },
        ],
      })
    }

    if (isSuperAdmin || hasPermission(menuPermissions.roleManagement)) {
      navItems.push({
        component: CNavGroup,
        name: 'Role Management',
        icon: <i className="fas fa-th"></i>,
        items: [
          {
            component: CNavItem,
            name: 'Role',
            to: '/roleManagement/role',
          },
          {
            component: CNavItem,
            name: 'CreateRole',
            to: '/roleManagement/createRole',
          },
          {
            component: CNavItem,
            name: 'RoleList',
            to: '/roleManagement/roleList',
          },
        ],
      })
    }

    
    // Notice Management
    if (isSuperAdmin || hasPermission(menuPermissions.noticeManagement)) {
      navItems.push({
        component: CNavGroup,
        name: 'Notice Management',
        icon: <i className="fas fa-th-large"></i>,
        items: [
          {
            component: CNavItem,
            name: 'Notice',
            to: '/noticeManage/notice',
          },
          {
            component: CNavItem,
            name: 'Send Notification',
            to: '/noticeManage/sendNotice',
          },
        ],
      })
    }
    
    // Logout - always visible for authenticated users
    navItems.push({
      component: CNavItem,
      name: 'Log-Out',
      to: '/logout',
      icon: <CIcon icon={cilSpeedometer} customClassName="nav-icon" />,
    })
    
    return navItems
  } catch (error) {
    console.error('Error generating navigation items:', error)
    return [] // Return empty array instead of crashing
  }
}

// Export the function that generates nav items
export default getNavItems




// import React from 'react'
// import CIcon from '@coreui/icons-react'
// import '@fortawesome/fontawesome-free/css/all.min.css';
// import {

//   cilSpeedometer,
// } from '@coreui/icons'
// import { CNavGroup, CNavItem, CNavTitle } from '@coreui/react'

// const _nav = [
//   {
//     component: CNavItem,
//     name: 'Dashboard',
//     to: '/dashboard',
//     icon: <CIcon icon={cilSpeedometer} customClassName="nav-icon" />,
//   },
//   {
//     component: CNavGroup,
//     name: 'Role Management',
//     icon:<i className="fas fa-th"></i>,
//     items: [
//       {
//         component: CNavItem,
//         name: ' Role ',
//         to: '/roleManagement/role',
//       },
//       {
//         component: CNavItem,
//         name: ' CreateRole ',
//         to: '/roleManagement/createRole',
//       },
//        {
//         component: CNavItem,
//         name: ' RoleList ',
//         to: '/roleManagement/roleList',
//       },
//     ],
//   },

//     {
//     component: CNavItem,
//     name: 'User Management',
//     to: '/userManagement',
//     icon:<i className="fas fa-th"></i>,
//     badge: {
//       color: 'danger',
//       text: 'NEW',
//     },
//   }, 
//  {
//     component: CNavItem,
//     name: 'Profit Loss',
//     to: '/profitLoss',
//     icon:<i className="fas fa-th"></i>,
//     badge: {
//       color: 'danger',
//       text: 'NEW',
//     },
//   },
//    {
//     component: CNavItem,
//     name: 'Declare Result',
//     to: '/declareResult',
//     icon:<i className="fas fa-th"></i>,
//   },
  
//    {
//     component: CNavItem,
//     name: 'Winning Details',
//     to: '/winningDetails',
//     icon:<i className="fas fa-th"></i>,
//   },
  
//     {
//     component: CNavItem,
//     name: 'Image Slider',
//     to: '/imageSlider',
//     icon:<i className="fas fa-th"></i>,
//   },

//   {
//     component: CNavItem,
//     name: 'Load Report',
//     to: '/loadReport',
//    icon:<i className="far fa-circle"></i>,

//   },

  
//   {
//     component: CNavGroup,
//     name: 'Report Management',
//   icon:<i className="fas fa-file"></i> , 
//     items: [
//       {
//         component: CNavItem,
//         name: ' Bid History ',
//         to: '/reportManagement/bidHistory',
//       },
//     ],
//   },
//     {
//     component: CNavGroup,
//     name: 'Wallet Management',
//     icon:<i className="fas fa-chart-pie"></i>,
//     items: [
//       {
//         component: CNavItem,
//         name: ' Withdraw Point Request',
//         to: '/walletManagement/withdrawPoint',
//       },
//       {
//         component: CNavItem,
//         name: ' Deposite Point Request ',
//         to: '/walletManagement/depositePoint',
//       },
//       {
//         component: CNavItem,
//         name: 'Add Point ',
//         to: '/walletManagement/addPoint',
//       },
//        {
//         component: CNavItem,
//         name: 'Withdraw Report',
//         to: '/walletManagement/withdrawReport',
//       },
//        {
//         component: CNavItem,
//         name: 'Deposite Report ',
//         to: '/walletManagement/depositeReport',
//       },
//     ],
//   },

//     {
//     component: CNavGroup,
//     name: 'Settings',
//     icon:<i className="fas fa-tree"></i>,
//     items: [
//       {
//         component: CNavItem,
//         name: ' Main Setting ',
//         to: '/settings/mainSetting',
//       },
//       {
//         component: CNavItem,
//         name: ' Contact Us ',
//         to: '/settings/contactUsForm',
//       },
//       {
//         component: CNavItem,
//         name: ' Activity Logs ',
//         to: '/settings/activityLogsForms',
//       },
//       {
//         component: CNavItem,
//         name: ' Change Password ',
//         to: '/settings/changePasswordForm',
//       },
//       {
//         component: CNavItem,
//         name: ' QR Code ',
//         to: '/settings/setQRCodeForm',
//       },
//     ],
//   },
//    {
//     component: CNavGroup,
//     name: 'Game Management',
//     icon:<i className="fas fa-edit"></i>
// ,
//     items: [
//       {
//         component: CNavItem,
//         name: ' Game List',
//         to: '/gameManage/gameList',
//       },
//       {
//         component: CNavItem,
//         name: ' Game Rate',
//         to: '/gameManage/gameRate',
//       },
//     ],
//   },
//   {
//     component: CNavGroup,
//     name: 'Notice Management',
    
//      icon:<i className="fas fa-th-large"></i>,


//     items: [
//       {
//         component: CNavItem,
//         name: ' Notice',
//         to: '/noticeManage/notice',
//       },
//       {
//         component: CNavItem,
//         name: ' Send Notification',
//         to: '/noticeManage/sendNotice',
//       },
//     ],
//   },

//   {
//     component: CNavItem,
//     name: 'Log-Out',
//     to: '/logOut',
//     icon: <CIcon icon={cilSpeedometer} customClassName="nav-icon" />,
//   },
// ]

// export default _nav
