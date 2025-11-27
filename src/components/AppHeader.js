import React, { useEffect, useRef, useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import {
  CContainer,
  CDropdown,
  CDropdownItem,
  CDropdownMenu,
  CDropdownToggle,
  CHeader,
  CHeaderNav,
  CHeaderToggler,
  CNavLink,
  CNavItem,
  CBadge
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import {
  cilBell,
  cilMenu,
} from '@coreui/icons'

import { AppBreadcrumb } from './index'
import { AppHeaderDropdown } from './header/index'

const AppHeader = () => {
  const headerRef = useRef()
  const navigate = useNavigate()
  const [pendingWithdrawCount, setPendingWithdrawCount] = useState(0)
  const [approvedWithdrawCount, setApprovedWithdrawCount] = useState(0)
  const [pendingDepositCount, setPendingDepositCount] = useState(0)
  const [approvedDepositCount, setApprovedDepositCount] = useState(0)
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])

  const dispatch = useDispatch()
  const sidebarShow = useSelector((state) => state.sidebarShow)

  useEffect(() => {
    document.addEventListener('scroll', () => {
      headerRef.current &&
        headerRef.current.classList.toggle('shadow-sm', document.documentElement.scrollTop > 0)
    })
  }, [])

  // Fetch withdrawal counts (pending and approved) - PENDING WITHOUT DATE FILTER
  useEffect(() => {
    const fetchWithdrawalCounts = async () => {
      try {
        const authToken = localStorage.getItem('authToken');
        
        // For pending withdrawals - fetch ALL data without date filter
        const pendingResponse = await fetch(`https://api.dmbossbusiness.com/api/v1/admin/withdraw`, {
          headers: {
            'Authorization': `Bearer ${authToken}`
          }
        });
        
        // For approved withdrawals - still use date filter
        const approvedResponse = await fetch(`https://api.dmbossbusiness.com/api/v1/admin/withdraw?date=${selectedDate}`, {
          headers: {
            'Authorization': `Bearer ${authToken}`
          }
        });
        
        if (pendingResponse.ok) {
          const data = await pendingResponse.json();
          if (data.success) {
            // Count ALL pending withdrawals (status = 0) without date filter
            const pending = data.data.filter(withdrawal => withdrawal.status === 0).length;
            setPendingWithdrawCount(pending);
          }
        }
        
        if (approvedResponse.ok) {
          const data = await approvedResponse.json();
          if (data.success) {
            // Count approved withdrawals (status = 1) with date filter
            const approved = data.data.filter(withdrawal => withdrawal.status === 1).length;
            setApprovedWithdrawCount(approved);
          }
        }
      } catch (error) {
        console.error('Error fetching withdrawal counts:', error);
      }
    };

    fetchWithdrawalCounts();
  }, [selectedDate]);

  // Fetch deposit counts (pending+rejected and approved) with date filter
  useEffect(() => {
    const fetchDepositCounts = async () => {
      try {
        const authToken = localStorage.getItem('authToken');
        
        // Fetch pending and rejected deposits with date parameter
        const pendingResponse = await fetch(`https://api.dmbossbusiness.com/api/v1/admin/deposit/pending-rejected?date=${selectedDate}`, {
          headers: {
            'Authorization': `Bearer ${authToken}`
          }
        });
        
        // Fetch approved deposits with date parameter
        const approvedResponse = await fetch(`https://api.dmbossbusiness.com/api/v1/admin/deposit/approved?date=${selectedDate}`, {
          headers: {
            'Authorization': `Bearer ${authToken}`
          }
        });
        
        if (pendingResponse.ok) {
          const data = await pendingResponse.json();
          if (data.success) {
            setPendingDepositCount(data.deposits.length);
          }
        }
        
        if (approvedResponse.ok) {
          const data = await approvedResponse.json();
          if (data.success) {
            setApprovedDepositCount(data.deposits.length);
          }
        }
      } catch (error) {
        console.error('Error fetching deposit counts:', error);
      }
    };

    fetchDepositCounts();
  }, [selectedDate]);

  // Listen for date changes from both WithdrawPoint and ApprovedDepositRequests pages
  useEffect(() => {
    const handleDateChange = (event) => {
      setSelectedDate(event.detail);
    };

    window.addEventListener('dateFilterChange', handleDateChange);

    return () => {
      window.removeEventListener('dateFilterChange', handleDateChange);
    };
  }, []);

  // Set up interval to periodically check for new requests
  useEffect(() => {
    const intervalId = setInterval(() => {
      // Refresh withdrawal counts
      const fetchWithdrawalCounts = async () => {
        try {
          const authToken = localStorage.getItem('authToken');
          
          // For pending withdrawals - fetch ALL data without date filter
          const pendingResponse = await fetch(`https://api.dmbossbusiness.com/api/v1/admin/withdraw`, {
            headers: {
              'Authorization': `Bearer ${authToken}`
            }
          });
          
          // For approved withdrawals - still use date filter
          const approvedResponse = await fetch(`https://api.dmbossbusiness.com/api/v1/admin/withdraw?date=${selectedDate}`, {
            headers: {
              'Authorization': `Bearer ${authToken}`
            }
          });
          
          if (pendingResponse.ok) {
            const data = await pendingResponse.json();
            if (data.success) {
              // Count ALL pending withdrawals (status = 0) without date filter
              const pending = data.data.filter(withdrawal => withdrawal.status === 0).length;
              setPendingWithdrawCount(pending);
            }
          }
          
          if (approvedResponse.ok) {
            const data = await approvedResponse.json();
            if (data.success) {
              // Count approved withdrawals (status = 1) with date filter
              const approved = data.data.filter(withdrawal => withdrawal.status === 1).length;
              setApprovedWithdrawCount(approved);
            }
          }
        } catch (error) {
          console.error('Error fetching withdrawal counts:', error);
        }
      };

      // Refresh deposit counts
      const fetchDepositCounts = async () => {
        try {
          const authToken = localStorage.getItem('authToken');
          
          const pendingResponse = await fetch(`https://api.dmbossbusiness.com/api/v1/admin/deposit/pending-rejected?date=${selectedDate}`, {
            headers: {
              'Authorization': `Bearer ${authToken}`
            }
          });
          
          const approvedResponse = await fetch(`https://api.dmbossbusiness.com/api/v1/admin/deposit/approved?date=${selectedDate}`, {
            headers: {
              'Authorization': `Bearer ${authToken}`
            }
          });
          
          if (pendingResponse.ok) {
            const data = await pendingResponse.json();
            if (data.success) {
              setPendingDepositCount(data.deposits.length);
            }
          }
          
          if (approvedResponse.ok) {
            const data = await approvedResponse.json();
            if (data.success) {
              setApprovedDepositCount(data.deposits.length);
            }
          }
        } catch (error) {
          console.error('Error fetching deposit counts:', error);
        }
      };

      fetchWithdrawalCounts();
      fetchDepositCounts();
    }, 60000); // Check every minute
    
    return () => clearInterval(intervalId);
  }, [selectedDate]);

  const handlePendingWithdrawClick = () => {
    navigate('/walletManagement/withdrawPoint')
  }

  const handleApprovedWithdrawClick = () => {
    navigate('/walletManagement/approvedWithdrawRequests')
  }

  const handlePendingDepositClick = () => {
    navigate('/walletManagement/pendingDepositRequests')
  }

  const handleApprovedDepositClick = () => {
    navigate('/walletManagement/approvedDepositRequests')
  }

  return (
    <CHeader position="sticky" className="mb-4 p-0" ref={headerRef}>
      <CContainer className="border-bottom px-4" fluid>
        <CHeaderToggler
          onClick={() => dispatch({ type: 'set', sidebarShow: !sidebarShow })}
          style={{ marginInlineStart: '-14px' }}
        >
          <CIcon icon={cilMenu} size="md" />
        </CHeaderToggler>
        <CHeaderNav className="d-none d-md-flex">
         
        </CHeaderNav>
        <CHeaderNav className="ms-auto">
          
          {/* Pending Withdraw Bell Icon (Red) - Shows ALL pending withdrawals */}
          <CNavItem>
            <CNavLink onClick={handlePendingWithdrawClick} style={{ cursor: 'pointer', marginRight: '15px' }}>
              <div style={{ 
                position: 'relative', 
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <CIcon 
                  icon={cilBell} 
                  size="xl" 
                  style={{ 
                    color: 'red', 
                    fill: 'red',
                    zIndex: 1,
                    position: 'relative',
                    fontSize: '1.7rem'
                  }} 
                />
                <CBadge 
                  color="danger" 
                  shape="rounded-pill"
                  style={{
                    position: 'absolute',
                    top: '-10px',
                    right: '-10px',
                    fontSize: '0.7rem',
                    padding: '0.2rem 0.5rem',
                    minWidth: '1.4rem',
                    height: '1.4rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '2px solid white',
                    zIndex: 2,
                    fontWeight: 'bold'
                  }}
                >
                  {pendingWithdrawCount}
                </CBadge>
              </div>
            </CNavLink>
          </CNavItem>

          {/* Approved Withdraw Bell Icon (Blue) - Shows date filtered approved withdrawals */}
          <CNavItem>
            <CNavLink onClick={handleApprovedWithdrawClick} style={{ cursor: 'pointer', marginRight: '15px' }}>
              <div style={{ 
                position: 'relative', 
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <CIcon 
                  icon={cilBell} 
                  size="xl" 
                  style={{ 
                    color: 'blue', 
                    fill: 'blue',
                    zIndex: 1,
                    position: 'relative',
                    fontSize: '1.7rem'
                  }} 
                />
                <CBadge 
                  color="primary" 
                  shape="rounded-pill"
                  style={{
                    position: 'absolute',
                    top: '-10px',
                    right: '-10px',
                    fontSize: '0.7rem',
                    padding: '0.2rem 0.5rem',
                    minWidth: '1.4rem',
                    height: '1.4rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '2px solid white',
                    zIndex: 2,
                    fontWeight: 'bold'
                  }}
                >
                  {approvedWithdrawCount}
                </CBadge>
              </div>
            </CNavLink>
          </CNavItem>
         
          {/* Approved Deposit Bell Icon (Green) - Shows date filtered approved deposits */}
          <CNavItem>
            <CNavLink onClick={handleApprovedDepositClick} style={{ cursor: 'pointer', marginRight: '15px' }}>
              <div style={{ 
                position: 'relative', 
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <CIcon 
                  icon={cilBell} 
                  size="xl" 
                  style={{ 
                    color: 'green', 
                    fill: 'green',
                    zIndex: 1,
                    position: 'relative',
                    fontSize: '1.7rem'
                  }} 
                />
                <CBadge 
                  color="success" 
                  shape="rounded-pill"
                  style={{
                    position: 'absolute',
                    top: '-10px',
                    right: '-10px',
                    fontSize: '0.7rem',
                    padding: '0.2rem 0.5rem',
                    minWidth: '1.4rem',
                    height: '1.4rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '2px solid white',
                    zIndex: 2,
                    fontWeight: 'bold'
                  }}
                >
                  {approvedDepositCount}
                </CBadge>
              </div>
            </CNavLink>
          </CNavItem>
          
          {/* Pending+Rejected Deposit Bell Icon (Yellow) - Shows date filtered pending+rejected deposits */}
          <CNavItem>
            <CNavLink onClick={handlePendingDepositClick} style={{ cursor: 'pointer', marginRight: '15px' }}>
              <div style={{ 
                position: 'relative', 
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <CIcon 
                  icon={cilBell} 
                  size="xl" 
                  style={{ 
                    color: 'orange', 
                    fill: 'orange',
                    zIndex: 1,
                    position: 'relative',
                    fontSize: '1.7rem'
                  }} 
                />
                <CBadge 
                  color="warning" 
                  shape="rounded-pill"
                  style={{
                    position: 'absolute',
                    top: '-10px',
                    right: '-10px',
                    fontSize: '0.7rem',
                    padding: '0.2rem 0.5rem',
                    minWidth: '1.4rem',
                    height: '1.4rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '2px solid white',
                    zIndex: 2,
                    fontWeight: 'bold'
                  }}
                >
                  {pendingDepositCount}
                </CBadge>
              </div>
            </CNavLink>
          </CNavItem>
          
          <CNavItem>
          </CNavItem>
          <CNavItem>
          </CNavItem>
        </CHeaderNav>
      </CContainer>
      <CContainer className="px-4" fluid>
        <AppBreadcrumb />
      </CContainer>
    </CHeader>
  )
}

export default AppHeader