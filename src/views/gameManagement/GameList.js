import '../../css/table.css';
import React, { useState, useEffect, useMemo, useRef } from 'react';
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
  CCol,
  CRow,
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
  CPagination,
  CPaginationItem,
  CModal,
  CModalHeader,
  CModalTitle,
  CModalBody,
  CBadge
} from '@coreui/react';
import CIcon from '@coreui/icons-react';
import { cilCopy, cilPrint, cilDescription, cilSpreadsheet, cilListFilter, cilArrowTop, cilArrowBottom, cilPencil, cilTrash } from '@coreui/icons';
import AddGame from './AddGame';
import EditGame from './EditGame';
import axios from 'axios';
import { exportToExcel, gameListHeaders } from '../excel/excelExport';
import { exportGameToPDF, gameHeaders as pdfHeaders } from '../pdf/gamePdf';

const GameList = () => {
  const [games, setGames] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedGameId, setSelectedGameId] = useState(null);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' });
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const tableRef = useRef(null);

  useEffect(() => {
    fetchGames();
  }, []);

  const fetchGames = async () => {
    try {
      const token = localStorage.getItem('authToken');
      const response = await axios.get('https://api.dmbossbusiness.com/api/v1/games/games', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      
 
      if (response.data && response.data.success === 1 && Array.isArray(response.data.games)) {
        setGames(response.data.games);
        console.log(response.data.games);
        
      } else {
        setGames([]);
      }
    } catch (err) {
      setError('Error fetching games: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handlePDFExport = () => {
  exportGameToPDF(
    filteredGames, 
    pdfHeaders, 
    'games-list', 
    'Games List Report'
  );
};


  const handleCopyToClipboard = () => {
    try {
    
      const headers = Array.from(tableRef.current.querySelectorAll('thead th'))
        .map(header => header.textContent.trim().replace(/\s+/g, ' '))
        .filter(text => text !== '#')
        .join('\t');

     
      const rows = Array.from(tableRef.current.querySelectorAll('tbody tr'))
        .map(row => {
          const cells = Array.from(row.querySelectorAll('td'));
        
          return cells.slice(1).map(cell => cell.textContent.trim()).join('\t');
        })
        .join('\n');

      // Combine headers and rows
      const tableData = `${headers}\n${rows}`;
      
      // Copy to clipboard
      navigator.clipboard.writeText(tableData).then(() => {
        alert('Table data copied to clipboard!');
      }).catch(err => {
        console.error('Failed to copy: ', err);
        alert('Failed to copy table data.');
      });
    } catch (err) {
      console.error('Error copying table data: ', err);
      alert('Error copying table data.');
    }
  };

  // Handle Excel export
  const handleExportExcel = () => {
    const success = exportToExcel(
      filteredGames, 
      gameListHeaders, 
      'games-list'
    );
    
    if (success) {
      console.log('Excel export successful');
    }
  };

  const handleSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });

    const sortedGames = [...games].sort((a, b) => {
      if (a[key] < b[key]) {
        return direction === 'ascending' ? -1 : 1;
      }
      if (a[key] > b[key]) {
        return direction === 'ascending' ? 1 : -1;
      }
      return 0;
    });

    setGames(sortedGames);
  };

  const getSortIcon = (key) => {
    if (sortConfig.key !== key) {
      return null;
    }
    return sortConfig.direction === 'ascending'
      ? <CIcon icon={cilArrowTop} className="ms-1" />
      : <CIcon icon={cilArrowBottom} className="ms-1" />;
  };

  const filteredGames = useMemo(() => {
    return games.filter(game =>
      Object.values(game).some(value =>
        value && value.toString().toLowerCase().includes(searchTerm.toLowerCase())
      )
    );
  }, [games, searchTerm]);

  // Get current games for pagination
  const currentGames = useMemo(() => {
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    return filteredGames.slice(indexOfFirstItem, indexOfLastItem);
  }, [currentPage, filteredGames]);

  // Calculate total pages
  const totalPages = Math.ceil(filteredGames.length / itemsPerPage);

  // Change page
  const paginate = (pageNumber) => {
    if (pageNumber > 0 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
    }
  };

  const handleEditGame = (gameId) => {
    setSelectedGameId(gameId);
    setShowEditModal(true);
  };

  const handleDeleteGame = async (gameId) => {
    if (window.confirm('Are you sure you want to delete this game?')) {
      try {
        const token = localStorage.getItem('authToken');
        await axios.delete(`https://api.dmbossbusiness.com/api/v1/games/games/${gameId}`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        
        setGames(games.filter(game => game._id !== gameId));
        alert('Game deleted successfully');
      } catch (err) {
        alert('Error deleting game: ' + err.message);
      }
    }
  };

  const toggleStatus = async (gameId) => {
    try {
      const token = localStorage.getItem('authToken');
      const game = games.find(g => g._id === gameId);
      const newStatus = !game.active;
      
      const response = await axios.put(
        `https://api.dmbossbusiness.com/api/v1/games/games/${gameId}`,
        {
          game: game.game,
          bazar: game.bazar,
          open: game.open,
          close: game.close,
          days: game.days,
          active: newStatus
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      
      if (response.data.message === 'Game updated successfully') {
        const updatedGames = games.map(g => 
          g._id === gameId ? { ...g, active: newStatus } : g
        );
        setGames(updatedGames);
        alert('Status updated successfully');
      } else {
        alert('Failed to update status: ' + response.data.message);
      }
    } catch (err) {
      console.error('Error updating status:', err.response?.data || err.message);
      alert('Error updating status: ' + (err.response?.data?.message || err.message));
    }
  };

  const handleAddGame = (newGame) => {
    setGames([...games, newGame]);
    setShowAddModal(false);
  };

  const handleUpdateGame = (updatedGame) => {
    setGames(games.map(game => game._id === updatedGame._id ? updatedGame : game));
    setShowEditModal(false);
  };

  // Format days to be more compact
  const formatDays = (daysString) => {
    if (!daysString || daysString === 'null') return 'No special timing';
    
    // If it's already abbreviated, return as is
    if (daysString.length <= 15) return daysString;
    
    // Convert full day names to abbreviations
    const dayMap = {
      'Monday': 'Mon',
      'Tuesday': 'Tue',
      'Wednesday': 'Wed',
      'Thursday': 'Thu',
      'Friday': 'Fri',
      'Saturday': 'Sat',
      'Sunday': 'Sun'
    };
    
    return daysString.split(',').map(day => dayMap[day.trim()] || day.trim()).join(', ');
  };

  // Generate page numbers for pagination
  const getPageNumbers = () => {
    const pageNumbers = [];
    const maxVisiblePages = 5;
    
    if (totalPages <= maxVisiblePages) {
      // Show all pages if total pages is less than max visible
      for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i);
      }
    } else {
      // Always include first page
      pageNumbers.push(1);
      
      let startPage = Math.max(2, currentPage - 1);
      let endPage = Math.min(totalPages - 1, currentPage + 1);
      
      // Adjust if we're at the beginning
      if (currentPage <= 2) {
        endPage = 3;
      }
      
      // Adjust if we're at the end
      if (currentPage >= totalPages - 1) {
        startPage = totalPages - 2;
      }
      
      // Add ellipsis after first page if needed
      if (startPage > 2) {
        pageNumbers.push('...');
      }
      
      // Add middle pages
      for (let i = startPage; i <= endPage; i++) {
        pageNumbers.push(i);
      }
      
      // Add ellipsis before last page if needed
      if (endPage < totalPages - 1) {
        pageNumbers.push('...');
      }
      
      // Always include last page
      pageNumbers.push(totalPages);
    }
    
    return pageNumbers;
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h4>Games</h4>
      <CCard className='table-container'>
        <CCardHeader className='card-header'>
          <CRow className="align-items-center">
            <CCol md={6} className="d-flex align-items-center">
              <CButton color='info' className='text-white' onClick={() => setShowAddModal(true)}>
                Add Game
              </CButton>
            </CCol>
            <CCol md={6} className="text-end">
              <CFormInput
                type="text"
                placeholder="Search games"
                style={{maxWidth: '250px'}}
                className="d-inline-block"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </CCol>
          </CRow>
        </CCardHeader>
        
        <CCardBody>
          <div className="d-flex justify-content-between mb-3">
            <div>
              <CButton 
                color="secondary" 
                size="sm" 
                className="me-1"
                onClick={handleCopyToClipboard}
              >
                <CIcon icon={cilCopy} /> Copy
              </CButton>
              <CButton 
                color="secondary" 
                size="sm" 
                className="me-1"
                onClick={handleExportExcel}
              >
                <CIcon icon={cilSpreadsheet}/> Excel
              </CButton>
              <CButton 
  color="secondary" 
  size="sm" 
  className="me-1"
  onClick={handlePDFExport}
>
  <CIcon icon={cilDescription}/> PDF
</CButton>
              
              <CDropdown variant="btn-group">
                
                <CDropdownMenu>
                  <CDropdownItem>#</CDropdownItem>
                  <CDropdownItem>Game Name</CDropdownItem>
                  <CDropdownItem>Bazar Name</CDropdownItem>
                  <CDropdownItem>Open Time</CDropdownItem>
                  <CDropdownItem>Close Time</CDropdownItem>
                  <CDropdownItem>Days</CDropdownItem>
                  <CDropdownItem>Status</CDropdownItem>
                  <CDropdownItem>Action</CDropdownItem>
                </CDropdownMenu>
              </CDropdown>
            </div>
          </div>
          
          <div className="table-responsive">
            <CTable 
              striped 
              bordered 
              hover 
              responsive 
              className='responsive-table'
              ref={tableRef}
            >
              <CTableHead>
                <CTableRow>
                  <CTableHeaderCell scope="col" width="5%">#</CTableHeaderCell>
                  <CTableHeaderCell scope="col" width="15%" onClick={() => handleSort('game')} className="sortable-header">
                    Market Name {getSortIcon('game')}
                  </CTableHeaderCell>
                  <CTableHeaderCell scope="col" width="15%" onClick={() => handleSort('bazar')} className="sortable-header">
                    Bazar Name {getSortIcon('bazar')}
                  </CTableHeaderCell>
                  <CTableHeaderCell scope="col" width="10%" onClick={() => handleSort('open')} className="sortable-header">
                    Open Time {getSortIcon('open')}
                  </CTableHeaderCell>
                  <CTableHeaderCell scope="col" width="10%" onClick={() => handleSort('close')} className="sortable-header">
                    Close Time {getSortIcon('close')}
                  </CTableHeaderCell>
                  <CTableHeaderCell scope="col" width="20%">Days</CTableHeaderCell>
                  <CTableHeaderCell scope="col" width="10%">Status</CTableHeaderCell>
                  <CTableHeaderCell scope="col" width="15%">Action</CTableHeaderCell>
                </CTableRow>
              </CTableHead>
              <CTableBody>
                {currentGames.map((game, index) => (
                  <CTableRow key={game._id}>
                    <CTableHeaderCell scope="row" width="5%">
                      {(currentPage - 1) * itemsPerPage + index + 1}
                    </CTableHeaderCell>
                    <CTableDataCell width="15%">{game.game}</CTableDataCell>
                    <CTableDataCell width="15%">{game.bazar}</CTableDataCell>
                    <CTableDataCell width="10%">{game.open}</CTableDataCell>
                    <CTableDataCell width="10%">{game.close}</CTableDataCell>
                    <CTableDataCell width="20%">
                      <span title={game.days === 'null' ? 'No special timing' : game.days}>
                        {formatDays(game.days)}
                      </span>
                    </CTableDataCell>
                    <CTableDataCell width="10%">
                      <CBadge 
                        color={game.active ? 'success' : 'secondary'}
                        className="cursor-pointer"
                        onClick={() => toggleStatus(game._id)}
                      >
                        {game.active ? 'Active' : 'Inactive'}
                      </CBadge>
                    </CTableDataCell>
                    <CTableDataCell width="15%">
                      <div className="d-flex">
                        <CButton 
                          color="primary" 
                          size="sm" 
                          className="me-2"
                          onClick={() => handleEditGame(game._id)}
                        >
                          <CIcon icon={cilPencil} />
                        </CButton>
                        <CButton 
                          color="danger" 
                          size="sm"
                          onClick={() => handleDeleteGame(game._id)}
                        >
                          <CIcon icon={cilTrash} />
                        </CButton>
                      </div>
                    </CTableDataCell>
                  </CTableRow>
                ))}
              </CTableBody>
            </CTable>
          </div>
          
          {/* Pagination */}
          {totalPages > 1 && (
            <CPagination align="end" className="mt-2">
              <CPaginationItem 
                onClick={() => paginate(currentPage - 1)}
                disabled={currentPage === 1}
              >
                Previous
              </CPaginationItem>
              
              {getPageNumbers().map((pageNumber, index) => (
                <CPaginationItem
                  key={index}
                  active={pageNumber === currentPage}
                  onClick={() => typeof pageNumber === 'number' && paginate(pageNumber)}
                  disabled={pageNumber === '...'}
                >
                  {pageNumber}
                </CPaginationItem>
              ))}
              
              <CPaginationItem 
                onClick={() => paginate(currentPage + 1)}
                disabled={currentPage === totalPages}
              >
                Next
              </CPaginationItem>
            </CPagination>
          )}
        </CCardBody>
      </CCard>

      {/* Add Game Modal */}
      <CModal 
        visible={showAddModal} 
        onClose={() => setShowAddModal(false)} 
        size="lg"
      >
        <CModalHeader closeButton>
          <CModalTitle>Add New Game</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <AddGame 
            onClose={() => setShowAddModal(false)} 
            onAddGame={handleAddGame}
          />
        </CModalBody>
      </CModal>

      {/* Edit Game Modal */}
      <EditGame 
        gameId={selectedGameId}
        visible={showEditModal}
        onClose={() => setShowEditModal(false)}
        onUpdateGame={handleUpdateGame}
      />
    </div>
  );
};

export default GameList;