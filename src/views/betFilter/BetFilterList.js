import '../../css/table.css';
import React, { useState } from 'react';
import {
  CTable,
  CTableHead,
  CTableRow,
  CTableHeaderCell,
  CTableBody,
  CTableDataCell,
  CCard,
  CCardBody,
  CCardHeader,
  CButton,
  CFormInput,
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
  CPagination,
  CPaginationItem
} from '@coreui/react';
import CIcon from '@coreui/icons-react';
import { cilCopy, cilPrint, cilDescription, cilSpreadsheet, cilListFilter, cilArrowTop, cilArrowBottom } from '@coreui/icons';
 
const BetFilterList = () => {
  const [users, setUsers] = useState([
    { id: 1, username: 'johndoe123', points: 1500, gameName: 'Poker', number: '1234', createdAt: '2023-06-15 14:30' },
    { id: 2, username: 'janesmith', points: 2500, gameName: 'Blackjack', number: '5678', createdAt: '2023-06-14 10:15' },
    { id: 3, username: 'bobjohnson', points: 3200, gameName: 'Roulette', number: '9012', createdAt: '2023-06-16 16:45' },
  ]);
 
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' });
  const [searchTerm, setSearchTerm] = useState('');
 
  // Handle sorting
  const handleSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
 
    const sortedUsers = [...users].sort((a, b) => {
      if (a[key] < b[key]) {
        return direction === 'ascending' ? -1 : 1;
      }
      if (a[key] > b[key]) {
        return direction === 'ascending' ? 1 : -1;
      }
      return 0;
    });
 
    setUsers(sortedUsers);
  };
 
  // Get sort icon for a column
  const getSortIcon = (key) => {
    if (sortConfig.key !== key) {
      return null;
    }
    return sortConfig.direction === 'ascending'
      ? <CIcon icon={cilArrowTop} className="ms-1" />
      : <CIcon icon={cilArrowBottom} className="ms-1" />;
  };
 
  // Filter users based on search term
  const filteredUsers = users.filter(user =>
    Object.values(user).some(value =>
      value.toString().toLowerCase().includes(searchTerm.toLowerCase())
    )
  );
 
  return (
    <div>
      <CCard className='table-container'>
        <CCardHeader className='card-header'>
        </CCardHeader>
        
        <CCardBody>
          <div className="d-flex justify-content-between mb-3">
            <div>
              <CButton color="secondary" size="sm" className="me-1">
                <CIcon icon={cilCopy} /> Copy
              </CButton>
               <CButton color="secondary" size="sm" className="me-1">
                <CIcon icon={cilSpreadsheet}/> CSV
              </CButton>
              <CButton color="secondary" size="sm" className="me-1">
                <CIcon icon={cilSpreadsheet}/> Excel
              </CButton>
              <CButton color="secondary" size="sm" className="me-1">
                <CIcon icon={cilDescription}/> PDF
              </CButton>
              <CButton color="secondary" size="sm" className="me-1">
                <CIcon icon={cilPrint} /> Print
              </CButton>
              {/* <CDropdown variant="btn-group">
                <CDropdownToggle color="secondary" size="sm">
                  <CIcon icon={cilListFilter} /> Column Visibility
                </CDropdownToggle>
                <CDropdownMenu>
                  <CDropdownItem>#</CDropdownItem>
                  <CDropdownItem>Username</CDropdownItem>
                  <CDropdownItem>Points</CDropdownItem>
                  <CDropdownItem>Game Name</CDropdownItem>
                  <CDropdownItem>Number</CDropdownItem>
                  <CDropdownItem>Created At</CDropdownItem>
                </CDropdownMenu>
              </CDropdown> */}
            </div>
            <div>
              <CFormInput
                type="text"
                placeholder="Search..."
                style={{maxWidth: '350px'}}
                className="d-inline-block"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          
          <CTable striped bordered hover responsive className='responsive-table'>
            <CTableHead>
              <CTableRow>
                <CTableHeaderCell scope="col" onClick={() => handleSort('id')} className="sortable-header">
                  # {getSortIcon('id')}
                </CTableHeaderCell>
                <CTableHeaderCell scope="col" onClick={() => handleSort('username')} className="sortable-header">
                  Username {getSortIcon('username')}
                </CTableHeaderCell>
                <CTableHeaderCell scope="col" onClick={() => handleSort('points')} className="sortable-header">
                  Points {getSortIcon('points')}
                </CTableHeaderCell>
                <CTableHeaderCell scope="col" onClick={() => handleSort('gameName')} className="sortable-header">
                  Game Name {getSortIcon('gameName')}
                </CTableHeaderCell>
                <CTableHeaderCell scope="col" onClick={() => handleSort('number')} className="sortable-header">
                  Number {getSortIcon('number')}
                </CTableHeaderCell>
                <CTableHeaderCell scope="col" onClick={() => handleSort('createdAt')} className="sortable-header">
                  Created At {getSortIcon('createdAt')}
                </CTableHeaderCell>
              </CTableRow>
            </CTableHead>
            <CTableBody>
              {filteredUsers.map((user) => (
                <CTableRow key={user.id}>
                  <CTableHeaderCell scope="row">{user.id}</CTableHeaderCell>
                  <CTableDataCell>{user.username}</CTableDataCell>
                  <CTableDataCell>{user.points}</CTableDataCell>
                  <CTableDataCell>{user.gameName}</CTableDataCell>
                  <CTableDataCell>{user.number}</CTableDataCell>
                  <CTableDataCell>{user.createdAt}</CTableDataCell>
                </CTableRow>
              ))}
            </CTableBody>
          </CTable>
          <CPagination align="end" className="mt-2">
            <CPaginationItem>Previous</CPaginationItem>
            <CPaginationItem>1</CPaginationItem>
            <CPaginationItem>Next</CPaginationItem>
          </CPagination>
        </CCardBody>
      </CCard>
    </div>
  );
};
 
export default BetFilterList;