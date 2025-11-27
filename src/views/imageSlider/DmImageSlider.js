import React, { useState, useEffect, useRef, useMemo } from 'react';
import { exportToPDF, imageSliderHeaders as pdfHeaders } from '../pdf/sliderPdf';
import '../../css/table.css';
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
  CImage,
  CBadge,
  CModal,
  CModalHeader,
  CModalTitle,
  CModalBody,
  CModalFooter,
  CForm,
  CFormSelect,
  CFormLabel,
  CInputGroup,
  CInputGroupText
} from '@coreui/react';
import CIcon from '@coreui/icons-react';
import {
  cilCopy,
  cilPrint,
  cilDescription,
  cilSpreadsheet,
  cilListFilter,
  cilArrowTop,
  cilArrowBottom,
  cilPencil,
  cilTrash,
  cilPlus
} from '@coreui/icons';
import axios from 'axios';
import config from '../../config';
import { exportToExcel, imageSliderHeaders } from '../excel/excelExport';

const DmImageSlider = () => {
  const [sliders, setSliders] = useState([]);
  const [games, setGames] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' });
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [newSlider, setNewSlider] = useState({
    fileToUpload: null,
    verify: "0",
    refer: "",
    data: ""
  });
  const tableRef = useRef(null);
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);

  // Fetch existing sliders
  const fetchSliders = async () => {
    try {
      const token = localStorage.getItem('authToken');
      const response = await axios.get('https://api.dmbossbusiness.com/api/v1/admin/slider', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      
      if (response.data.success) {
        setSliders(response.data.items || []);
      } else {
        setError('Failed to fetch sliders');
      }
    } catch (err) {
      setError('Error fetching sliders: ' + err.message);
      setLoading(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSliders();
  }, []);

  // Handle PDF export
const handlePDFExport = async () => {
    setIsGeneratingPDF(true);
    try {
      await exportToPDF(
        filteredSliders, 
        pdfHeaders, 
        'image-sliders', 
        'Image Sliders Report',
        games,
        config.baseURL
      );
    } catch (error) {
      console.error('Error exporting PDF:', error);
      alert('Error exporting PDF. Please try again.');
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  // Fetch games for dropdown and mapping - UPDATED API ENDPOINT
  useEffect(() => {
    const fetchGames = async () => {
      try {
        const token = localStorage.getItem('authToken');
        const response = await axios.get('https://api.dmbossbusiness.com/api/v1/games/games', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        
        // The response structure has changed - it's now an object with a games property
        if (response.data && response.data.success && Array.isArray(response.data.games)) {
          setGames(response.data.games || []);
        } else {
          console.error('Unexpected response format for games:', response.data);
          setGames([]);
        }
      } catch (err) {
        console.error('Error fetching games: ' + err.message);
        setGames([]);
      }
    };

    fetchGames();
  }, []);

  // Get game name by ID - UPDATED TO USE NEW FIELD NAMES
  const getGameNameById = (id) => {
    const game = games.find(game => game._id === id);
    return game ? `${game.game} - ${game.bazar}` : `Game ID: ${id}`;
  };

  // Handle sorting
  const handleSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });

    const sortedSliders = [...sliders].sort((a, b) => {
      if (a[key] < b[key]) {
        return direction === 'ascending' ? -1 : 1;
      }
      if (a[key] > b[key]) {
        return direction === 'ascending' ? 1 : -1;
      }
      return 0;
    });

    setSliders(sortedSliders);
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

  // Filter sliders based on search term
  const filteredSliders = useMemo(() => {
    return sliders.filter(slider =>
      Object.values(slider).some(value =>
        value && value.toString().toLowerCase().includes(searchTerm.toLowerCase())
      )
    );
  }, [sliders, searchTerm]);

  // Calculate pagination data
  const totalPages = Math.ceil(filteredSliders.length / itemsPerPage);
  const currentItems = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredSliders.slice(startIndex, startIndex + itemsPerPage);
  }, [currentPage, filteredSliders]);

  // Handle page change
  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  // Generate page numbers for pagination
  const getPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;
    
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
    
    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }
    
    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
    
    return pages;
  };

  // Handle delete action
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this slider?')) {
      try {
        const token = localStorage.getItem('authToken');
        await axios.delete(`https://api.dmbossbusiness.com/api/v1/admin/slider/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        
        setSliders(sliders.filter(slider => slider._id !== id));
        // Reset to first page if current page becomes empty
        if (currentItems.length === 1 && currentPage > 1) {
          setCurrentPage(currentPage - 1);
        }
      } catch (err) {
        alert('Error deleting slider: ' + err.message);
      }
    }
  };

  // Handle file input change
  const handleFileChange = (e) => {
    setNewSlider({
      ...newSlider,
      fileToUpload: e.target.files[0]
    });
  };

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewSlider({
      ...newSlider,
      [name]: value
    });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const token = localStorage.getItem('authToken');
      const formData = new FormData();
      
      // Append the image file
      if (newSlider.fileToUpload) {
        formData.append('fileToUpload', newSlider.fileToUpload);
      }
      
      // Append other fields
      formData.append('verify', newSlider.verify);
      formData.append('refer', newSlider.refer);
      
      // Append data based on refer value
      if (newSlider.refer === 'market') {
        formData.append('data', newSlider.data);
      } else if (newSlider.refer === 'url') {
        formData.append('data', newSlider.data);
      } else {
        formData.append('data', '');
      }
      
      const response = await axios.post('https://api.dmbossbusiness.com/api/v1/admin/slider', formData, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      });
      
      if (response.data.success) {
        // Refresh the slider list instead of directly adding to state
        await fetchSliders();
        setShowAddModal(false);
        // Reset form
        setNewSlider({
          fileToUpload: null,
          verify: "0",
          refer: "",
          data: ""
        });
        // Reset to first page to see the new item
        setCurrentPage(1);
      } else {
        alert('Failed to create slider: ' + response.data.message);
      }
    } catch (err) {
      alert('Error creating slider: ' + err.message);
    }
  };

  // Function to copy table data to clipboard
  const handleCopyTableData = () => {
    try {
      // Get all table rows (excluding the header)
      const rows = Array.from(tableRef.current.querySelectorAll('tbody tr'));
      
      // Extract text from each cell
      const tableData = rows.map(row => {
        const cells = Array.from(row.querySelectorAll('td, th'));
        return cells.map(cell => {
          // Skip image cells
          if (cell.querySelector('img')) {
            return 'Image';
          }
          return cell.textContent.trim();
        }).join('\t');
      }).join('\n');
      
      // Add headers
      const headerCells = Array.from(tableRef.current.querySelectorAll('thead th'));
      const headerRow = headerCells.map(cell => {
        // Skip sort icons if present
        const text = cell.textContent.trim();
        return text.includes('{') ? text.split('{')[0].trim() : text;
      }).join('\t');
      
      // Combine header and data
      const fullTableData = `${headerRow}\n${tableData}`;
      
      // Copy to clipboard
      navigator.clipboard.writeText(fullTableData)
        .then(() => {
          alert('Table data copied to clipboard!');
        })
        .catch(err => {
          console.error('Failed to copy: ', err);
          alert('Failed to copy table data');
        });
    } catch (error) {
      console.error('Error copying table data: ', error);
      alert('Error copying table data');
    }
  };

  // Handle Excel export
  const handleExportExcel = () => {
    const success = exportToExcel(
      filteredSliders, 
      imageSliderHeaders, 
      'image-sliders'
    );
    
    if (success) {
      console.log('Excel export successful');
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <CRow className="mb-3">
        <CCol md={6}>
          <h4>Image Slider</h4>
        </CCol>
      </CRow>
     
      <CCard className='table-container'>
        <CCardHeader className='card-header'>
          <CRow className="align-items-center">
            <CCol md={6} className="d-flex align-items-center">
              <CButton className='bg-info text-white' onClick={() => setShowAddModal(true)}>
                Add Image
              </CButton>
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
                onClick={handleCopyTableData}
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
        disabled={isGeneratingPDF}
      >
        <CIcon icon={cilDescription}/> 
        {isGeneratingPDF ? 'Generating...' : 'PDF'}
      </CButton>
              
              {/* <CDropdown variant="btn-group">
                <CDropdownToggle color="secondary" size="sm">
                  <CIcon icon={cilListFilter} /> Column Visibility
                </CDropdownToggle>
                <CDropdownMenu>
                  <CDropdownItem>#</CDropdownItem>
                  <CDropdownItem>Image</CDropdownItem>
                  <CDropdownItem>Type</CDropdownItem>
                  <CDropdownItem>Redirect</CDropdownItem>
                  <CDropdownItem>Redirect To</CDropdownItem>
                  <CDropdownItem>Action</CDropdownItem>
                </CDropdownMenu>
              </CDropdown> */}
            </div>
            <div>
              <CFormInput
                type="text"
                placeholder="Search"
                style={{maxWidth: '350px'}}
                className="d-inline-block"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
         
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
                <CTableHeaderCell scope="col" className="sortable-header">
                  #
                </CTableHeaderCell>
                <CTableHeaderCell scope="col" className="sortable-header">
                  Image
                </CTableHeaderCell>
                <CTableHeaderCell scope="col" onClick={() => handleSort('verify')} className="sortable-header">
                  Verified {getSortIcon('verify')}
                </CTableHeaderCell>
                <CTableHeaderCell scope="col" onClick={() => handleSort('refer')} className="sortable-header">
                  Redirect {getSortIcon('refer')}
                </CTableHeaderCell>
                <CTableHeaderCell scope="col" onClick={() => handleSort('data')} className="sortable-header">
                  Redirect To {getSortIcon('data')}
                </CTableHeaderCell>
                <CTableHeaderCell scope="col" className="sortable-header">
                  Action
                </CTableHeaderCell>
              </CTableRow>
            </CTableHead>
            <CTableBody>
              {currentItems.length > 0 ? (
                currentItems.map((slider, index) => (
                  <CTableRow key={slider._id}>
                    <CTableHeaderCell scope="row">
                      {(currentPage - 1) * itemsPerPage + index + 1}
                    </CTableHeaderCell>
                    <CTableDataCell>
                      <CImage
                        src={`${config.baseURL}${slider.image}`}
                        alt={`Slider ${slider._id}`}
                        width={150}
                        height={80}
                        className="border rounded"
                      />
                    </CTableDataCell>
                    <CTableDataCell>
                      <CBadge color={slider.verify === 1 ? 'success' : 'secondary'}>
                        {slider.verify === 1 ? 'Yes' : 'No'}
                      </CBadge>
                    </CTableDataCell>
                    <CTableDataCell>
                      <CBadge color={slider.refer ? 'success' : 'secondary'}>
                        {slider.refer || 'None'}
                      </CBadge>
                    </CTableDataCell>
                    <CTableDataCell>
                      {slider.refer === 'market' && slider.data ? 
                        getGameNameById(slider.data) : 
                        slider.refer === 'url' && slider.data ? 
                        `URL: ${slider.data}` : 
                        '-'}
                    </CTableDataCell>
                    <CTableDataCell>
                      <CButton
                        color="danger"
                        size="sm"
                        onClick={() => handleDelete(slider._id)}
                        className='text-white'
                      >
                        Delete
                      </CButton>
                    </CTableDataCell>
                  </CTableRow>
                ))
              ) : (
                <CTableRow>
                  <CTableDataCell colSpan={6} className="text-center">
                    No sliders found
                  </CTableDataCell>
                </CTableRow>
              )}
            </CTableBody>
          </CTable>
          
          {/* Pagination */}
          {filteredSliders.length > itemsPerPage && (
            <CPagination align="end" className="mt-3">
              <CPaginationItem 
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
              >
                Previous
              </CPaginationItem>
              
              {getPageNumbers().map(page => (
                <CPaginationItem
                  key={page}
                  active={page === currentPage}
                  onClick={() => handlePageChange(page)}
                >
                  {page}
                </CPaginationItem>
              ))}
              
              <CPaginationItem 
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
              >
                Next
              </CPaginationItem>
            </CPagination>
          )}
        </CCardBody>
      </CCard>

      {/* Add Slider Modal */}
      <CModal visible={showAddModal} onClose={() => setShowAddModal(false)}>
        <CModalHeader>
          <CModalTitle>Add New Slider</CModalTitle>
        </CModalHeader>
        <CForm onSubmit={handleSubmit}>
          <CModalBody>
            <div className="mb-3">
              <CFormLabel htmlFor="fileToUpload">Image</CFormLabel>
              <CFormInput
                type="file"
                id="fileToUpload"
                name="fileToUpload"
                accept="image/jpeg,image/png,image/gif"
                onChange={handleFileChange}
                required
              />
            </div>
            
            <div className="mb-3">
              <CFormLabel htmlFor="verify">Verified Users</CFormLabel>
              <CFormSelect
                id="verify"
                name="verify"
                value={newSlider.verify}
                onChange={handleInputChange}
              >
                <option value="0">Unverified Users</option>
                <option value="1">Verified Users</option>
              </CFormSelect>
            </div>
            
            <div className="mb-3">
              <CFormLabel htmlFor="refer">Redirect Type</CFormLabel>
              <CFormSelect
                id="refer"
                name="refer"
                value={newSlider.refer}
                onChange={handleInputChange}
              >
                <option value="">No Redirect</option>
              </CFormSelect>
            </div>
            
            {newSlider.refer === 'market' && (
              <div className="mb-3">
                <CFormLabel htmlFor="data">Select Game</CFormLabel>
                <CFormSelect
                  id="data"
                  name="data"
                  value={newSlider.data}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select a game</option>
                  {games.map(game => (
                    <option key={game._id} value={game._id}>
                      {game.game} - {game.bazar}
                    </option>
                  ))}
                </CFormSelect>
              </div>
            )}
            
            {newSlider.refer === 'url' && (
              <div className="mb-3">
                <CFormLabel htmlFor="data">URL</CFormLabel>
                <CFormInput
                  type="url"
                  id="data"
                  name="data"
                  placeholder="Enter URL"
                  value={newSlider.data}
                  onChange={handleInputChange}
                  required
                />
              </div>
            )}
          </CModalBody>
          <CModalFooter>
            <CButton color="secondary" onClick={() => setShowAddModal(false)}>
              Cancel
            </CButton>
            <CButton color="primary" type="submit">
              Add Slider
            </CButton>
          </CModalFooter>
        </CForm>
      </CModal>
    </div>
  );
};

export default DmImageSlider;