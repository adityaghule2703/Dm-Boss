// import React, { useState, useEffect } from 'react';
// import {
//   CForm,
//   CRow,
//   CCol,
//   CFormInput,
//   CButton,
//   CCard,
//   CCardBody,
//   CCardHeader,
//   CContainer,
//   CFormSelect,
//   CAlert,
//   CSpinner,
//   CTable,
//   CTableRow,
//   CTableHeaderCell,
//   CTableBody,
//   CTableDataCell,
// } from '@coreui/react';
// import CIcon from '@coreui/icons-react';
// import { cilX, cilWindowMaximize, cilWindowMinimize } from '@coreui/icons';

// // Utility: split into chunks
// const chunkArray = (arr, size) => {
//   const result = [];
//   for (let i = 0; i < arr.length; i += size) {
//     result.push(arr.slice(i, i + size));
//   }
//   return result;
// };


// // Helper to check if a row is empty
// const isRowEmpty = (rows, field) => {
//   return rows.every(r => !r || !r[field]);
// };


// const LoadReport = () => {
//   const getTodayDate = () => {
//     const today = new Date();
//     return today.toISOString().split('T')[0];
//   };

//   const [formData, setFormData] = useState({
//     date: getTodayDate(),
//     marketId: '',
//     session: 'OPEN',
//     lossOnly: false
//   });

  
//   const [marketOptions, setMarketOptions] = useState([]);
//   const [isMinimized, setIsMinimized] = useState(false);
//   const [isVisible, setIsVisible] = useState(true);
//   const [apiData, setApiData] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');

//   const authToken = localStorage.getItem('authToken') || 'your-auth-token-here';

//   useEffect(() => {
//     fetchMarketOptions();
//   }, []);

//   const fetchMarketOptions = async () => {
//     try {
//       const response = await fetch(
//         'https://api.dmbossbusiness.com/api/v1/games/games',
//         {
//           method: 'GET',
//           headers: {
//             'Authorization': `Bearer ${authToken}`,
//             'Content-Type': 'application/json',
//           }
//         }
//       );

//       if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

//       const data = await response.json();
//       if (data.success === 1) {
//         setMarketOptions(data.games);
//       } else {
//         throw new Error(data.msg || 'Failed to fetch market options');
//       }
//     } catch (err) {
//       console.error('Error fetching market options:', err);
//       setError('Failed to load market options: ' + err.message);
//     }
//   };

//   const handleInputChange = (field, value) => {
//     setFormData(prev => ({ ...prev, [field]: value }));
//   };

//   const fetchLoadReportData = async () => {
//     setLoading(true);
//     setError('');

//     try {
//       let apiUrl = 'https://api.dmbossbusiness.com/api/v1/admin/load-report';
//       const params = new URLSearchParams();

//       if (formData.date) params.append('date', formData.date);
//       if (formData.session) params.append('session', formData.session);
//       if (formData.marketId) params.append('marketId', formData.marketId);
//       if (formData.lossOnly) params.append('lossOnly', formData.lossOnly);

//       apiUrl += `?${params.toString()}`;

//       const response = await fetch(apiUrl, {
//         method: 'GET',
//         headers: {
//           'Authorization': `Bearer ${authToken}`,
//           'Content-Type': 'application/json',
//         }
//       });

//       if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

//       const data = await response.json();
//       if (data.success === 1) {
//         setApiData(data);
//       } else {
//         throw new Error(data.msg || 'Failed to fetch data');
//       }
//     } catch (err) {
//       setError(err.message || 'An error occurred while fetching data');
//       console.error('API Error:', err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     fetchLoadReportData();
//   };

//   const handleClear = () => {
//     setFormData({
//       date: getTodayDate(),
//       marketId: '',
//       session: 'OPEN',
//       lossOnly: false
//     });
//     setApiData(null);
//     setError('');
//   };

//   const toggleMinimize = () => setIsMinimized(!isMinimized);
//   const handleClose = () => setIsVisible(false);

//   if (!isVisible) {
//     return (
//       <CContainer>
//         <h4>Load Report</h4>
//         <CButton
//           color="secondary"
//           variant="outline"
//           onClick={() => setIsVisible(true)}
//           className="mb-3"
//         >
//           Show Filters
//         </CButton>
//         {loading && <CSpinner className="mb-3" />}
//         {error && <CAlert color="danger">{error}</CAlert>}
//         {apiData && <LoadReportTable data={apiData} marketOptions={marketOptions} />}
//       </CContainer>
//     );
//   }

//   return (
//     <CContainer>
//       <h4>Load Report</h4>
//       <CCard>
//         <CCardHeader className="d-flex justify-content-between align-items-center">
//           <h6 className="mb-0">Filters</h6>
//           <div>
//             <CButton
//               color="link"
//               size="sm"
//               className="text-dark p-1 me-1"
//               onClick={toggleMinimize}
//               title={isMinimized ? "Maximize" : "Minimize"}
//             >
//               <CIcon icon={isMinimized ? cilWindowMaximize : cilWindowMinimize} />
//             </CButton>
//             <CButton
//               color="link"
//               size="sm"
//               className="text-dark p-1"
//               onClick={handleClose}
//               title="Close"
//             >
//               <CIcon icon={cilX} />
//             </CButton>
//           </div>
//         </CCardHeader>

//         {!isMinimized && (
//           <CCardBody>
//             {error && <CAlert color="danger" className="mb-3">{error}</CAlert>}
//             <CForm onSubmit={handleSubmit}>
//               <CRow className="g-3 align-items-end">
//                 <CCol md={3}>
//                   <CFormSelect
//                     id="marketId"
//                     label="Market Name"
//                     value={formData.marketId}
//                     onChange={(e) => handleInputChange('marketId', e.target.value)}
//                     required
//                   >
//                     <option value="">Select Market</option>
//                     {marketOptions.map((market) => (
//                       <option key={market._id} value={market._id}>
//                         {market.bazar || market.game}
//                       </option>
//                     ))}
//                   </CFormSelect>
//                 </CCol>

//                 <CCol md={2}>
//                   <CFormInput
//                     type="date"
//                     id="date"
//                     label="Date"
//                     value={formData.date}
//                     onChange={(e) => handleInputChange('date', e.target.value)}
//                     required
//                   />
//                 </CCol>

//                 <CCol md={2}>
//                   <CFormSelect
//                     id="session"
//                     label="Session"
//                     value={formData.session}
//                     onChange={(e) => handleInputChange('session', e.target.value)}
//                   >
//                     <option value="OPEN">OPEN</option>
//                     <option value="CLOSE">CLOSE</option>
//                   </CFormSelect>
//                 </CCol>

//                 <CCol md={2}>
//                   <CFormSelect
//                     id="lossOnly"
//                     label="Show Only Loss"
//                     value={formData.lossOnly}
//                     onChange={(e) => handleInputChange('lossOnly', e.target.value === 'true')}
//                   >
//                     <option value={false}>All</option>
//                     <option value={true}>Loss Only</option>
//                   </CFormSelect>
//                 </CCol>

//                 <CCol md={3} className="d-flex align-items-end">
//                   <div className="d-flex gap-2 w-100">
//                     <CButton
//                       type="submit"
//                       color="success"
//                       className='text-white flex-grow-1'
//                       disabled={loading}
//                     >
//                       {loading ? <CSpinner size="sm" /> : 'Search'}
//                     </CButton>
//                     <CButton
//                       type="button"
//                       color="warning"
//                       onClick={handleClear}
//                       className="flex-grow-1"
//                       disabled={loading}
//                     >
//                       Clear
//                     </CButton>
//                   </div>
//                 </CCol>
//               </CRow>
//             </CForm>
//           </CCardBody>
//         )}
//         {loading && <div className="text-center p-3"><CSpinner /></div>}
//         {apiData && <LoadReportTable data={apiData} marketOptions={marketOptions} />}
//       </CCard>
//     </CContainer>
//   );
// };

// const LoadReportTable = ({ data, marketOptions }) => {
//   if (!data || !data.context || !data.games) {
//     return (
//       <CCardBody>
//         <p className="text-center">No data available. Please select filters and search.</p>
//       </CCardBody>
//     );
//   }

//   const totalBidAmount = data.games.reduce((total, game) => total + (game.pool || 0), 0);

//   const getMarketName = () => {
//     if (!data.context.marketIds?.length) return 'Unknown Market';
//     const marketId = data.context.marketIds[0];
//     const market = marketOptions.find(m => m._id === marketId);
//     return market ? (market.bazar || market.game) : `Market ID: ${marketId}`;
//   };

//   const formatGameType = (gameType) => {
//     const map = {
//       'SINGLE_ANK': 'Single Ank',
//       'BULK_JODI': 'Bulk Jodi',
//       'JODI': 'Jodi',
//       'SINGLE_PATTI': 'Single Patti',
//       'DOUBLE_PATTI': 'Double Patti',
//       'PANEL_GROUP': 'Panel Group',
//       'TRIPLE_PATTI': 'Triple Patti',
//       'HALF_SANGAM': 'Half Sangam',
//       'FULL_SANGAM': 'Full Sangam'
//     };
//     return map[gameType] || gameType;
//   };

//   const sortGamesByDigitLength = (games) =>
//     [...games].sort((a, b) => {
//       const aLen = a.rows?.[0]?.number?.length || 0;
//       const bLen = b.rows?.[0]?.number?.length || 0;
//       return bLen - aLen || a.gameType.localeCompare(b.gameType);
//     });

//   const sortRowsByDigit = (rows) =>
//     [...rows].sort((a, b) => Number(a.number) - Number(b.number));

//   const sortedGames = sortGamesByDigitLength(data.games);
  
//   return (
//     <CCardBody>
//       <div className="mb-3">
//         <h5>{getMarketName()} - {data.context.date} ({data.context.session})</h5>
//       </div>

//       <div className="table-responsive">
//         {sortedGames.map((game, gi) => {
//           const sortedRows = sortRowsByDigit(game.rows);
//           const rowChunks = chunkArray(sortedRows, 10);

//           return (
//             <div key={gi} className="mb-4">
//               {/* Updated game type heading with center alignment and background strip */}
//               <div className="mb-3 p-2 bg-light rounded">
//                 <h5 className="mb-0 fw-bold text-center">{formatGameType(game.gameType)}</h5>
//               </div>

//               {rowChunks.map((chunk, ci) => {
//                 // Create an array with exactly 10 items, filling with null for empty cells
//                 const displayChunk = Array(10).fill().map((_, i) => chunk[i] || null);
                
//                 // Check if each row has any data
//                 const hasDigitData = displayChunk.some(cell => cell && cell.number);
//                 const hasAmountData = displayChunk.some(cell => cell && cell.stake);
//                 const hasWinningData = displayChunk.some(cell => cell && cell.winLiability);
//                 const hasProfitLossData = displayChunk.some(cell => cell && cell.profitLoss !== undefined);

//                 return (
//                   <CTable bordered size="sm" className="mb-4 text-center align-middle fixed-table" key={ci}>
//                     <CTableBody>
//                       {/* Digit Row */}
//                       <CTableRow className={hasDigitData ? 'data-row' : 'no-data-row'}>
//                         <CTableHeaderCell className="fw-bold">Digit</CTableHeaderCell>
//                         {displayChunk.map((row, i) => (
//                           <CTableDataCell 
//                             key={i} 
//                             className={row && row.number ? 'data-cell' : 'no-data-cell'}
//                           >
//                             {row && row.number ? row.number : '\u00A0'}
//                           </CTableDataCell>
//                         ))}
//                       </CTableRow>
                      
//                       {/* Amount Row */}
//                       <CTableRow className={hasAmountData ? 'data-row' : 'no-data-row'}>
//                         <CTableHeaderCell className="fw-bold">Amount</CTableHeaderCell>
//                         {displayChunk.map((row, i) => (
//                           <CTableDataCell 
//                             key={i} 
//                             className={row && row.stake ? 'data-cell' : 'no-data-cell'}
//                           >
//                             {row && row.stake ? `₹${row.stake}` : '\u00A0'}
//                           </CTableDataCell>
//                         ))}
//                       </CTableRow>
                      
//                       {/* Winning Row */}
//                       <CTableRow className={hasWinningData ? 'data-row' : 'no-data-row'}>
//                         <CTableHeaderCell className="fw-bold">Winning</CTableHeaderCell>
//                         {displayChunk.map((row, i) => (
//                           <CTableDataCell 
//                             key={i} 
//                             className={row && row.winLiability ? 'data-cell' : 'no-data-cell'}
//                           >
//                             {row && row.winLiability ? `₹${row.winLiability}` : '\u00A0'}
//                           </CTableDataCell>
//                         ))}
//                       </CTableRow>
                      
//                       {/* Profit/Loss Row */}
//                       <CTableRow className={hasProfitLossData ? 'data-row' : 'no-data-row'}>
//                         <CTableHeaderCell className="fw-bold">Profit/Loss</CTableHeaderCell>
//                         {displayChunk.map((row, i) => (
//                           <CTableDataCell
//                             key={i}
//                             className={`${row && row.profitLoss !== undefined ? 'data-cell' : 'no-data-cell'} ${
//                               row && row.profitLoss > 0 ? 'text-success' : 
//                               row && row.profitLoss < 0 ? 'text-danger' : ''
//                             }`}
//                           >
//                             {row && row.profitLoss !== undefined
//                               ? row.profitLoss > 0
//                                 ? <span className="badge bg-success rounded-pill">+₹{row.profitLoss}</span>
//                                 : row.profitLoss < 0
//                                   ? <span className="badge bg-danger rounded-pill">-₹{Math.abs(row.profitLoss)}</span>
//                                   : '\u00A0'
//                               : '\u00A0'}
//                           </CTableDataCell>
//                         ))}
//                       </CTableRow>
//                     </CTableBody>
//                   </CTable>
//                 );
//               })}
//             </div>
//           );
//         })}
//       </div>

//       <div className="mt-4 p-3 bg-light rounded">
//         <h5 className="text-center mb-0">Total Bid Amount: ₹{totalBidAmount}</h5>
//       </div>

//     <style>{`
//   .fixed-table td, .fixed-table th {
//     min-width: 80px;
//     max-width: 80px;
//     width: 80px;
//   }
//   .fixed-table td:first-child, .fixed-table th:first-child {
//     min-width: 100px;
//     max-width: 100px;
//     width: 100px;
//   }
  
//   /* Remove borders for empty cells and rows */
//   .no-data-cell, .no-data-row td, .no-data-row th {
//     border: 1px solid white !important;
//     background: white !important;
//   }
  
//   /* Striped pattern for rows with data */
//   .data-row:nth-of-type(odd) .data-cell {
//     background-color: rgba(0, 0, 0, 0.05) !important;
//   }
  
//   /* Ensure header cells in data rows maintain styling */
//   .data-row th {
//     background-color: rgba(0, 0, 0, 0.05) !important;
//     border: 1px solid #dee2e6 !important;
//   }
  
//   .data-row:nth-of-type(odd) th {
//     background-color: rgba(0, 0, 0, 0.03) !important;
//   }
// `}</style>
//     </CCardBody>
//   );
// };

// export default LoadReport;





import React, { useState, useEffect } from 'react';
import {
  CForm,
  CRow,
  CCol,
  CFormInput,
  CButton,
  CCard,
  CCardBody,
  CCardHeader,
  CContainer,
  CFormSelect,
  CAlert,
  CSpinner,
  CTable,
  CTableRow,
  CTableHeaderCell,
  CTableBody,
  CTableDataCell,
} from '@coreui/react';
import CIcon from '@coreui/icons-react';
import { cilX, cilWindowMaximize, cilWindowMinimize } from '@coreui/icons';

// Utility: split into chunks
const chunkArray = (arr, size) => {
  const result = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
};

// Helper to check if a row is empty
const isRowEmpty = (rows, field) => {
  return rows.every(r => !r || !r[field]);
};

const LoadReport = () => {
  const getTodayDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  const [formData, setFormData] = useState({
    date: getTodayDate(),
    marketId: '',
    session: 'OPEN',
    lossOnly: false
  });

  const [marketOptions, setMarketOptions] = useState([]);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [apiData, setApiData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const authToken = localStorage.getItem('authToken') || 'your-auth-token-here';

  useEffect(() => {
    fetchMarketOptions();
  }, []);

  const fetchMarketOptions = async () => {
    try {
      const response = await fetch(
        'https://api.dmbossbusiness.com/api/v1/games/games',
        {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${authToken}`,
            'Content-Type': 'application/json',
          }
        }
      );

      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

      const data = await response.json();
      if (data.success === 1) {
        setMarketOptions(data.games);
      } else {
        throw new Error(data.msg || 'Failed to fetch market options');
      }
    } catch (err) {
      console.error('Error fetching market options:', err);
      setError('Failed to load market options: ' + err.message);
    }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const fetchLoadReportData = async () => {
    setLoading(true);
    setError('');

    try {
      let apiUrl = 'https://api.dmbossbusiness.com/api/v1/admin/load-report';
      const params = new URLSearchParams();

      if (formData.date) params.append('date', formData.date);
      if (formData.session) params.append('session', formData.session);
      if (formData.marketId) params.append('marketId', formData.marketId);
      if (formData.lossOnly) params.append('lossOnly', formData.lossOnly);

      apiUrl += `?${params.toString()}`;

      const response = await fetch(apiUrl, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${authToken}`,
          'Content-Type': 'application/json',
        }
      });

      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

      const data = await response.json();
      if (data.success === 1) {
        setApiData(data);
      } else {
        throw new Error(data.msg || 'Failed to fetch data');
      }
    } catch (err) {
      setError(err.message || 'An error occurred while fetching data');
      console.error('API Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchLoadReportData();
  };

  const handleClear = () => {
    setFormData({
      date: getTodayDate(),
      marketId: '',
      session: 'OPEN',
      lossOnly: false
    });
    setApiData(null);
    setError('');
  };

  const toggleMinimize = () => setIsMinimized(!isMinimized);
  const handleClose = () => setIsVisible(false);

  if (!isVisible) {
    return (
      <CContainer>
        <h4>Load Report</h4>
        <CButton
          color="secondary"
          variant="outline"
          onClick={() => setIsVisible(true)}
          className="mb-3"
        >
          Show Filters
        </CButton>
        {loading && <CSpinner className="mb-3" />}
        {error && <CAlert color="danger">{error}</CAlert>}
        {apiData && <LoadReportTable data={apiData} marketOptions={marketOptions} />}
      </CContainer>
    );
  }

  return (
    <CContainer>
      <h4>Load Report</h4>
      <CCard>
        <CCardHeader className="d-flex justify-content-between align-items-center">
          <h6 className="mb-0">Filters</h6>
          <div>
            <CButton
              color="link"
              size="sm"
              className="text-dark p-1 me-1"
              onClick={toggleMinimize}
              title={isMinimized ? "Maximize" : "Minimize"}
            >
              <CIcon icon={isMinimized ? cilWindowMaximize : cilWindowMinimize} />
            </CButton>
            <CButton
              color="link"
              size="sm"
              className="text-dark p-1"
              onClick={handleClose}
              title="Close"
            >
              <CIcon icon={cilX} />
            </CButton>
          </div>
        </CCardHeader>

        {!isMinimized && (
          <CCardBody>
            {error && <CAlert color="danger" className="mb-3">{error}</CAlert>}
            <CForm onSubmit={handleSubmit}>
              <CRow className="g-3 align-items-end">
                <CCol md={3}>
                  <CFormSelect
                    id="marketId"
                    label="Market Name"
                    value={formData.marketId}
                    onChange={(e) => handleInputChange('marketId', e.target.value)}
                    required
                  >
                    <option value="">Select Market</option>
                    {marketOptions.map((market) => (
                      <option key={market._id} value={market._id}>
                        {market.bazar || market.game}
                      </option>
                    ))}
                  </CFormSelect>
                </CCol>

                <CCol md={2}>
                  <CFormInput
                    type="date"
                    id="date"
                    label="Date"
                    value={formData.date}
                    onChange={(e) => handleInputChange('date', e.target.value)}
                    required
                  />
                </CCol>

                <CCol md={2}>
                  <CFormSelect
                    id="session"
                    label="Session"
                    value={formData.session}
                    onChange={(e) => handleInputChange('session', e.target.value)}
                  >
                    <option value="OPEN">OPEN</option>
                    <option value="CLOSE">CLOSE</option>
                  </CFormSelect>
                </CCol>

                <CCol md={2}>
                  <CFormSelect
                    id="lossOnly"
                    label="Show Only Loss"
                    value={formData.lossOnly}
                    onChange={(e) => handleInputChange('lossOnly', e.target.value === 'true')}
                  >
                    <option value={false}>All</option>
                    <option value={true}>Loss Only</option>
                  </CFormSelect>
                </CCol>

                <CCol md={3} className="d-flex align-items-end">
                  <div className="d-flex gap-2 w-100">
                    <CButton
                      type="submit"
                      color="success"
                      className='text-white flex-grow-1'
                      disabled={loading}
                    >
                      {loading ? <CSpinner size="sm" /> : 'Search'}
                    </CButton>
                    <CButton
                      type="button"
                      color="warning"
                      onClick={handleClear}
                      className="flex-grow-1"
                      disabled={loading}
                    >
                      Clear
                    </CButton>
                  </div>
                </CCol>
              </CRow>
            </CForm>
          </CCardBody>
        )}
        {loading && <div className="text-center p-3"><CSpinner /></div>}
        {apiData && <LoadReportTable data={apiData} marketOptions={marketOptions} />}
      </CCard>
    </CContainer>
  );
};

const LoadReportTable = ({ data, marketOptions }) => {
  if (!data || !data.context || !data.games) {
    return (
      <CCardBody>
        <p className="text-center">No data available. Please select filters and search.</p>
      </CCardBody>
    );
  }

  const totalBidAmount = data.games.reduce((total, game) => total + (game.pool || 0), 0);

  const getMarketName = () => {
    if (!data.context.marketIds?.length) return 'Unknown Market';
    const marketId = data.context.marketIds[0];
    const market = marketOptions.find(m => m._id === marketId);
    return market ? (market.bazar || market.game) : `Market ID: ${marketId}`;
  };

  const formatGameType = (gameType) => {
    const map = {
      'SINGLE_ANK': 'Single Ank',
      'BULK_JODI': 'Bulk Jodi',
      'JODI': 'Jodi',
      'SINGLE_PATTI': 'Single Patti',
      'DOUBLE_PATTI': 'Double Patti',
      'PANEL_GROUP': 'Panel Group',
      'TRIPLE_PATTI': 'Triple Patti',
      'HALF_SANGAM': 'Half Sangam',
      'FULL_SANGAM': 'Full Sangam'
    };
    return map[gameType] || gameType;
  };

  const sortGamesByDigitLength = (games) =>
    [...games].sort((a, b) => {
      const aLen = a.rows?.[0]?.number?.length || 0;
      const bLen = b.rows?.[0]?.number?.length || 0;
      return bLen - aLen || a.gameType.localeCompare(b.gameType);
    });

  const sortRowsByDigit = (rows) =>
    [...rows].sort((a, b) => Number(a.number) - Number(b.number));

  const sortedGames = sortGamesByDigitLength(data.games);
  
  return (
    <CCardBody>
      <div className="mb-3">
        <h5>{getMarketName()} - {data.context.date} ({data.context.session})</h5>
      </div>

      <div className="table-responsive">
        {sortedGames.map((game, gi) => {
          const sortedRows = sortRowsByDigit(game.rows);
          const rowChunks = chunkArray(sortedRows, 10);

          return (
            <div key={gi} className="mb-4">
              {/* Updated game type heading with center alignment and background strip */}
              <div className="mb-3 p-2 bg-light rounded">
                <h5 className="mb-0 fw-bold text-center">{formatGameType(game.gameType)}</h5>
              </div>

              {rowChunks.map((chunk, ci) => {
                // Create an array with exactly 10 items, filling with null for empty cells
                const displayChunk = Array(10).fill().map((_, i) => chunk[i] || null);
                
                // Check if each row has any data
                const hasDigitData = displayChunk.some(cell => cell && cell.number);
                const hasAmountData = displayChunk.some(cell => cell && cell.stake);
                const hasWinningData = displayChunk.some(cell => cell && cell.winLiability);
                const hasProfitLossData = displayChunk.some(cell => cell && cell.profitLoss !== undefined);

                return (
                  <CTable bordered size="sm" className="mb-4 text-center align-middle fixed-table mobile-optimized-table" key={ci}>
                    <CTableBody>
                      {/* Digit Row */}
                      <CTableRow className={hasDigitData ? 'data-row' : 'no-data-row'}>
                        <CTableHeaderCell className="fw-bold table-header-cell">Digit</CTableHeaderCell>
                        {displayChunk.map((row, i) => (
                          <CTableDataCell 
                            key={i} 
                            className={row && row.number ? 'data-cell table-data-cell' : 'no-data-cell'}
                          >
                            {row && row.number ? row.number : '\u00A0'}
                          </CTableDataCell>
                        ))}
                      </CTableRow>
                      
                      {/* Amount Row */}
                      <CTableRow className={hasAmountData ? 'data-row' : 'no-data-row'}>
                        <CTableHeaderCell className="fw-bold table-header-cell">Amt</CTableHeaderCell>
                        {displayChunk.map((row, i) => (
                          <CTableDataCell 
                            key={i} 
                            className={row && row.stake ? 'data-cell table-data-cell' : 'no-data-cell'}
                          >
                            {row && row.stake ? `₹${row.stake}` : '\u00A0'}
                          </CTableDataCell>
                        ))}
                      </CTableRow>
                      
                      {/* Winning Row */}
                      <CTableRow className={hasWinningData ? 'data-row' : 'no-data-row'}>
                        <CTableHeaderCell className="fw-bold table-header-cell">Win</CTableHeaderCell>
                        {displayChunk.map((row, i) => (
                          <CTableDataCell 
                            key={i} 
                            className={row && row.winLiability ? 'data-cell table-data-cell' : 'no-data-cell'}
                          >
                            {row && row.winLiability ? `₹${row.winLiability}` : '\u00A0'}
                          </CTableDataCell>
                        ))}
                      </CTableRow>
                      
                      {/* Profit/Loss Row */}
                      <CTableRow className={hasProfitLossData ? 'data-row' : 'no-data-row'}>
                        <CTableHeaderCell className="fw-bold table-header-cell">P/L</CTableHeaderCell>
                        {displayChunk.map((row, i) => (
                          <CTableDataCell
                            key={i}
                            className={`${row && row.profitLoss !== undefined ? 'data-cell table-data-cell' : 'no-data-cell'} ${
                              row && row.profitLoss > 0 ? 'text-success' : 
                              row && row.profitLoss < 0 ? 'text-danger' : ''
                            }`}
                          >
                            {row && row.profitLoss !== undefined
                              ? row.profitLoss > 0
                                ? <span className="profit-loss-text profit-positive">+{row.profitLoss}</span>
                                : row.profitLoss < 0
                                  ? <span className="profit-loss-text profit-negative">-{Math.abs(row.profitLoss)}</span>
                                  : '\u00A0'
                              : '\u00A0'}
                          </CTableDataCell>
                        ))}
                      </CTableRow>
                    </CTableBody>
                  </CTable>
                );
              })}
            </div>
          );
        })}
      </div>

      <div className="mt-4 p-3 bg-light rounded">
        <h5 className="text-center mb-0">Total Bid Amount: ₹{totalBidAmount}</h5>
      </div>

      <style>{`
        /* Default desktop styling - Reduced sizes */
        .fixed-table td, .fixed-table th {
          min-width: 60px;
          max-width: 60px;
          width: 60px;
          padding: 4px 2px;
          font-size: 0.8rem;
        }
        .fixed-table td:first-child, .fixed-table th:first-child {
          min-width: 70px;
          max-width: 70px;
          width: 70px;
          font-size: 0.75rem;
        }
        
        /* Tablet optimized styling */
        @media (max-width: 1024px) {
          .fixed-table td, .fixed-table th {
            min-width: 50px;
            max-width: 50px;
            width: 50px;
            padding: 3px 1px;
            font-size: 0.75rem;
          }
          .fixed-table td:first-child, .fixed-table th:first-child {
            min-width: 60px;
            max-width: 60px;
            width: 60px;
            font-size: 0.7rem;
          }
        }
        
        /* Mobile-optimized table styling */
        @media (max-width: 768px) {
          .mobile-optimized-table {
            font-size: 0.6rem !important;
          }
          
          .mobile-optimized-table td, 
          .mobile-optimized-table th {
            min-width: 35px !important;
            max-width: 35px !important;
            width: 35px !important;
            padding: 3px 1px !important;
            line-height: 1.1 !important;
          }
          
          .mobile-optimized-table td:first-child, 
          .mobile-optimized-table th:first-child {
            min-width: 45px !important;
            max-width: 45px !important;
            width: 45px !important;
            font-size: 0.55rem !important;
            padding: 3px 1px !important;
          }
          
          .profit-loss-text {
            font-weight: bold;
            font-size: 0.55rem !important;
          }
          
          .table-responsive {
            overflow-x: auto;
            -webkit-overflow-scrolling: touch;
          }
        }
        
        /* Extra small mobile devices */
        @media (max-width: 480px) {
          .mobile-optimized-table {
            font-size: 0.55rem !important;
          }
          
          .mobile-optimized-table td, 
          .mobile-optimized-table th {
            min-width: 30px !important;
            max-width: 30px !important;
            width: 30px !important;
            padding: 2px 0px !important;
          }
          
          .mobile-optimized-table td:first-child, 
          .mobile-optimized-table th:first-child {
            min-width: 40px !important;
            max-width: 40px !important;
            width: 40px !important;
            font-size: 0.5rem !important;
          }
          
          .profit-loss-text {
            font-size: 0.5rem !important;
          }
        }
        
        /* Super small devices */
        @media (max-width: 360px) {
          .mobile-optimized-table {
            font-size: 0.5rem !important;
          }
          
          .mobile-optimized-table td, 
          .mobile-optimized-table th {
            min-width: 28px !important;
            max-width: 28px !important;
            width: 28px !important;
            padding: 1px 0px !important;
          }
          
          .mobile-optimized-table td:first-child, 
          .mobile-optimized-table th:first-child {
            min-width: 35px !important;
            max-width: 35px !important;
            width: 35px !important;
            font-size: 0.45rem !important;
          }
          
          .profit-loss-text {
            font-size: 0.45rem !important;
          }
        }
        
        /* Remove borders for empty cells and rows */
        .no-data-cell, .no-data-row td, .no-data-row th {
          border: 1px solid white !important;
          background: white !important;
        }
        
        /* Striped pattern for rows with data */
        .data-row:nth-of-type(odd) .data-cell {
          background-color: rgba(0, 0, 0, 0.05) !important;
        }
        
        /* Ensure header cells in data rows maintain styling */
        .data-row th {
          background-color: rgba(0, 0, 0, 0.05) !important;
          border: 1px solid #dee2e6 !important;
        }
        
        .data-row:nth-of-type(odd) th {
          background-color: rgba(0, 0, 0, 0.03) !important;
        }
        
        /* Profit/Loss text styling */
        .profit-positive {
          color: #198754 !important;
        }
        
        .profit-negative {
          color: #dc3545 !important;
        }
        
        /* Compact table styling */
        .table-responsive {
          border: 1px solid #dee2e6;
          border-radius: 0.375rem;
        }
        
        /* Reduce spacing between tables */
        .mb-4 {
          margin-bottom: 1rem !important;
        }
      `}</style>
    </CCardBody>
  );
};

export default LoadReport;