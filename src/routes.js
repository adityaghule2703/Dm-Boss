import React from 'react'
import ApprovedWithdrawRequests from './views/walletManagement/ApprovedWithdrawRequests'

// Lazy load all components
const Dashboard = React.lazy(() => import('./views/dashboard/Dashboard'))
const DmImageSlider = React.lazy(() => import('./views/imageSlider/DmImageSlider'))
const BidHistory = React.lazy(() => import('./views/reportManagement/BidHistory'))
const MainSettings = React.lazy(() => import('./views/settings/MainSettings'))
const GameRate = React.lazy(() => import('./views/gameManagement/GameRate'))
const Notice = React.lazy(() => import('./views/noticeManagement/Notice'))
const LogOut = React.lazy(() => import('./views/logOut/LogOut'))
const Role = React.lazy(() => import('./views/roleManagement/Role'))
const DepositeTransaction = React.lazy(() => import('./views/profitLoss/DepositTransaction'))
const Declare = React.lazy(() => import('./views/declareResult/Declare'))
const Winning = React.lazy(() => import('./views/winningDetails/Winning'))
const DepositePointRequest = React.lazy(() => import('./views/walletManagement/DepositePointRequest'))
const AddPoint = React.lazy(() => import('./views/walletManagement/AddPoint'))
const CreateRole = React.lazy(() => import('./views/roleManagement/CreateRole'))
const GameList = React.lazy(() => import('./views/gameManagement/GameList'))
const SendNotification = React.lazy(() => import('./views/noticeManagement/SendNotification'))
const AddGame = React.lazy(() => import('./views/gameManagement/AddGame'))
const EditGame = React.lazy(() => import('./views/gameManagement/EditGame'))
const LoadReport = React.lazy(() => import('./views/loadReport/LoadReport'))
const WithdrawPoint = React.lazy(() => import('./views/walletManagement/WithDrawPoint'))
const UserManagement = React.lazy(() => import('./views/userManagement/UserManagement'))
const WithDrawReport = React.lazy(() => import('./views/reportManagement/WithDrawReport'))
const WithdrawReport = React.lazy(() => import('./views/walletManagement/WithdrawReport'))
const DepositeReport = React.lazy(() => import('./views/walletManagement/DepositeReport'))
const RoleList = React.lazy(() => import('./views/roleManagement/RoleList'))
const UpdateUser = React.lazy(() => import('./views/userManagement/UpdateUser'))
const ContactUsForm = React.lazy(() => import('./views/settings/ContactUsForm'))
const ChangePasswordForm = React.lazy(() => import('./views/settings/ChangePasswordForm'))
const SetQRCodeForm = React.lazy(() => import('./views/settings/SetQRCodeForm'))
const ActivityLogsForm = React.lazy(() => import('./views/settings/ActivityLogsForm'))
const UserDetails = React.lazy(() => import('./views/userManagement/UserDetails'))
const AllTransactions = React.lazy(() => import('./views/transactions/AllTransactions'))
const BidWinningSummary = React.lazy(() => import('./views/profitLossNew/BidWinningSummary'))
const ApprovedDepositRequests = React.lazy(() => import('./views/walletManagement/ApprovedDepositRequests'))
const PendingRejectedDepositRequests = React.lazy(() => import('./views/walletManagement/PendingRejectedDepositRequests'))

const routes = [
  { path: '/', exact: true, name: 'Home' },
  { path: '/dashboard', name: 'Dashboard', element: Dashboard },
  { path: '/settings/imageSlider', name: 'Image Slider', element: DmImageSlider },
  { path: '/loadReport', name: 'Load Report', element: LoadReport },
  { path: '/reportManagement/bidHistory', name: 'Bid History', element: BidHistory },
  { path: '/reportManagement/withdrawReport', name: 'WithDraw Report', element: WithDrawReport },
  { path: '/transactions', name: 'Transactions', element: AllTransactions },
  { path: '/walletManagement/withdrawPoint', name: 'WithDraw Point', element: WithdrawPoint },
  { path: '/walletManagement/depositePoint', name: 'Deposite point', element: DepositePointRequest },
  { path: '/walletManagement/approvedDepositRequests', name: 'Approved Deposit Request', element: ApprovedDepositRequests },
  { path: '/walletManagement/approvedWithdrawRequests', name: 'Approved Withdraw Request', element: ApprovedWithdrawRequests },
  { path: '/walletManagement/pendingDepositRequests', name: 'Pending Deposit Request', element: PendingRejectedDepositRequests },
  { path: '/walletManagement/addPoint', name: 'Add point', element: AddPoint },
  { path: '/settings/mainSetting', name: 'Main Setting', element: MainSettings },
  { path: '/settings/contactUsForm', name: 'Contact Us', element: ContactUsForm },
  { path: '/settings/activityLogsForms', name: 'Activity Logs', element: ActivityLogsForm },
  { path: '/settings/changePasswordForm', name: 'Change Password', element: ChangePasswordForm },
  { path: '/settings/setQRCodeForm', name: 'QR Code', element: SetQRCodeForm },
  { path: '/walletManagement/withdrawReport', name: 'Withdraw Report', element: WithdrawReport },
  { path: '/walletManagement/depositeReport', name: 'Deposite Report', element: DepositeReport },
  { path: '/gameManage/gameRate', name: 'Game Rate', element: GameRate },
  { path: '/gameManage/gameList', name: 'Game List', element: GameList },
  { path: '/add-game', name: 'Add game', element: AddGame },
  { path: '/edit-game/:id', name: 'Edit game', element: EditGame },
  { path: '/noticeManage/notice', name: 'Notice', element: Notice },
  { path: '/noticeManage/sendNotice', name: 'Send Notification', element: SendNotification },
  { path: '/logOut', name: 'LogOut', element: LogOut },
  { path: '/roleManagement/role', name: 'Role', element: Role },
  { path: '/roleManagement/roleList', name: 'Role List', element: RoleList },
  { path: '/userManagement', name: 'userManagement', element: UserManagement },
  { path: '/userManagement/updateuser', name: 'Update User', element: UpdateUser },
  { path: '/userManagement/:userId', name: 'User Details', element: UserDetails },
  { path: '/profitLoss', name: 'Profit Loss', element: DepositeTransaction },
  { path: '/profitLossBid', name: 'Profit Loss Bid', element: BidWinningSummary },
  { path: '/declareResult', name: 'Declare Result', element: Declare },
  { path: '/winningDetails', name: 'Winning Details', element: Winning },
  { path: '/imageSlider', name: 'Winning Details', element: Winning },
  { path: '/roleManagement/createRole', name: 'Create Role', element: CreateRole },
]

export default routes