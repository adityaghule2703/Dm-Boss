import * as XLSX from 'xlsx';

/**
 * Export table data to Excel file
 * @param {Array} data - The data to export
 * @param {Array} headers - Column headers configuration
 * @param {String} filename - The name of the Excel file
 * @param {String} sheetName - The name of the worksheet
 */
export const exportToExcel = (data, headers, filename = 'export', sheetName = 'Sheet1') => {
  try {
    // Prepare worksheet data
    const worksheetData = [
      headers.map(header => header.label),
      ...data.map((item, index) => 
        headers.map(header => {
          // Handle serial number
          if (header.key === 'srNo') {
            return index + 1;
          }
          
          // Handle nested properties (e.g., details.name)
          if (header.key.includes('.')) {
            const keys = header.key.split('.');
            let value = item;
            for (const key of keys) {
              value = value && value[key] !== undefined ? value[key] : '';
            }
            return value;
          }
          
          // Handle special formatting for certain fields
          if (header.key === 'createdAt' && item[header.key]) {
            return new Date(item[header.key]).toLocaleString();
          }
          
          if (header.key === 'updatedAt' && item[header.key]) {
            return new Date(item[header.key]).toLocaleString();
          }
          
          if (header.key === 'verify' || header.key === 'status') {
            if (header.format && typeof header.format === 'function') {
              return header.format(item[header.key]);
            }
            return item[header.key] === 1 ? 'Yes' : 'No';
          }
          
          // Handle balance_after field specifically
          if (header.key === 'balance_after') {
            const balanceValue = item[header.key] || item['balanceAfter'] || item['balance_after_transaction'] || 0;
            return balanceValue;
          }
          
          return item[header.key] || '';
        })
      )
    ];

    console.log('Excel Export Data:', worksheetData);

    // Create worksheet
    const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);
    
    // Create workbook
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
    
    // Generate Excel file and trigger download
    const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
    const blob = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    
    // Create download link and trigger click
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${filename}-${new Date().toISOString().split('T')[0]}.xlsx`;
    document.body.appendChild(a);
    a.click();
    
    // Clean up
    setTimeout(() => {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 100);
    
    return true;
  } catch (error) {
    console.error('Error exporting to Excel:', error);
    alert('Failed to export Excel file');
    return false;
  }
};

/**
 * Headers configuration for withdrawal reports (with serial numbers instead of IDs)
 */
export const withdrawalHeaders = [
  { key: 'srNo', label: 'SR No' },
  { key: 'userMobile', label: 'User Mobile' },
  { key: 'amount', label: 'Amount' },
  { key: 'mode', label: 'Mode' },
  { key: 'createdAt', label: 'Date' },
  { key: 'status', label: 'Status', format: (value) => {
    switch(value) {
      case 1: return 'Approved';
      case 2: return 'Rejected';
      case 0: 
      default: return 'Pending';
    }
  }},
  { key: 'details.name', label: 'Account Name' },
  { key: 'details.acno', label: 'Account Number' },
  { key: 'details.ifsc', label: 'IFSC Code' },
  { key: 'details.bank', label: 'Bank Name' },
  { key: 'details.upi', label: 'UPI ID' },
  { key: 'details.phonepe', label: 'PhonePe' },
  { key: 'details.paytm', label: 'PayTM' },
  { key: 'details.gpay', label: 'Google Pay' }
];

/**
 * Headers configuration for image sliders (with serial numbers instead of IDs)
 */
export const imageSliderHeaders = [
  { key: 'srNo', label: 'SR No' },
  { key: 'image', label: 'Image Path' },
  { key: 'verify', label: 'Verified', format: (value) => value ? 'Yes' : 'No' },
  { key: 'refer', label: 'Redirect Type' },
  { key: 'data', label: 'Redirect To' },
  { key: 'createdAt', label: 'Created Date' }
];

export const declareResultHeaders = [
  { key: 'srNo', label: 'SR No' },
  { key: 'market', label: 'Market' },
  { key: 'date', label: 'Date' },
  { key: 'open_panna', label: 'Open Panna' },
  { key: 'open', label: 'Open Digit' },
  { key: 'close_panna', label: 'Close Panna' },
  { key: 'close', label: 'Close Digit' },
  { key: 'openWinners', label: 'Open Winners' },
  { key: 'closeWinners', label: 'Close Winners' },
  { key: 'createdAt', label: 'Created At' }
];

export const roleListHeaders = [
  { key: 'srNo', label: 'SR No' },
  { key: 'email', label: 'Email' },
  { key: 'role', label: 'Role' },
  { key: 'createdAt', label: 'Created At' }
];

export const gameListHeaders = [
  { key: 'srNo', label: 'SR No' },
  { key: 'game', label: 'Game Name' },
  { key: 'bazar', label: 'Bazar Name' },
  { key: 'open', label: 'Open Time' },
  { key: 'close', label: 'Close Time' },
  { key: 'days', label: 'Days', format: (value) => value === 'null' ? 'No special timing' : value },
  { key: 'active', label: 'Status', format: (value) => value ? 'Active' : 'Inactive' },
  { key: 'createdAt', label: 'Created At' }
];

// Updated winningHeaders to match all columns from the table
export const winningHeaders = [
  { key: 'srNo', label: 'SR No' },
  { key: 'userName', label: 'User Name' },
  { key: 'mobile', label: 'Mobile No' },
  { key: 'bidPoints', label: 'Bid Points' },
  { key: 'winningPoints', label: 'Winning Points' },
  { key: 'walletAfterWin', label: 'Wallet After Win' },
  { key: 'marketName', label: 'Market Name' },
  { key: 'gameName', label: 'Game Type' },
  { key: 'session', label: 'Session' },
  { key: 'bidNumber', label: 'Bid Number' },
  { key: 'date', label: 'Date' }
];

export const activityLogsHeaders = [
  { key: 'srNo', label: 'SR No' },
  { key: 'mobile', label: 'Mobile' },
  { key: 'ipAddress', label: 'IP Address' },
  { key: 'createdAt', label: 'Timestamp' },
  { key: 'userAgent', label: 'User Agent' },
  { key: 'remark', label: 'Remark' }
];

// Corrected profitLossHeaders with srNo and balance_after (only once)
export const profitLossHeaders = [
  { key: 'srNo', label: 'SR No' },
  { key: 'username', label: 'Username' },
  { key: 'mobile', label: 'User Mobile' },
  { key: 'type', label: 'Type' },
  { key: 'amount', label: 'Amount' },
  { key: 'balance_after', label: 'Balance After' },
  { key: 'date', label: 'Date' },
  { key: 'time', label: 'Time' },
  { key: 'remark', label: 'Remark' }
];

/**
 * Headers configuration for bid winning market summary
 */
export const bidWinningHeaders = [
  { key: 'srNo', label: 'SR No' },
  { key: 'marketName', label: 'Market Name' },
  { key: 'openSession.bidAmount', label: 'Open Session Bid Amount' },
  { key: 'openSession.winAmount', label: 'Open Session Win Amount' },
  { key: 'openSession.profitLoss', label: 'Open Session P&L' },
  { key: 'closeSession.bidAmount', label: 'Close Session Bid Amount' },
  { key: 'closeSession.winAmount', label: 'Close Session Win Amount' },
  { key: 'closeSession.profitLoss', label: 'Close Session P&L' },
  { key: 'totalProfitLoss', label: 'Total P&L' }
];

export const bidHistoryHeaders = [
  { key: 'srNo', label: 'SR No' },
  { key: 'userName', label: 'Username' },
  { key: 'userMobile', label: 'Mobile No' },
  { key: 'market', label: 'Market' },
  { key: 'gameType', label: 'Game Type', format: (value) => {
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
    return gameTypeMap[value] || value;
  }},
  { key: 'number', label: 'Number' },
  { key: 'amount', label: 'Amount' },
  { key: 'date', label: 'Date' },
  { key: 'session', label: 'Session' },
  { key: 'createdAt', label: 'Created At', format: (value) => new Date(value).toLocaleString() }
];

/**
 * Generic headers for simple tables (with serial number support)
 */
export const genericTableHeaders = (customHeaders) => {
  // Add serial number as the first column if not already present
  if (!customHeaders.some(header => header.key === 'srNo')) {
    return [{ key: 'srNo', label: 'SR No' }, ...customHeaders];
  }
  return customHeaders;
};

/**
 * Export HTML table to Excel with serial numbers
 * @param {HTMLTableElement} table - The HTML table element to export
 * @param {String} filename - The name of the Excel file
 * @param {String} sheetName - The name of the worksheet
 */
export const exportHtmlTableToExcel = (table, filename = 'export', sheetName = 'Sheet1') => {
  try {
    // Clone the table to avoid modifying the original
    const tableClone = table.cloneNode(true);
    
    // Remove action buttons and images from the clone
    const buttons = tableClone.querySelectorAll('button');
    buttons.forEach(button => button.remove());
    
    const images = tableClone.querySelectorAll('img');
    images.forEach(img => {
      const parent = img.parentNode;
      parent.textContent = 'Image';
    });
    
    // Add serial numbers to the table if not present
    const rows = tableClone.rows;
    if (rows.length > 0) {
      const headerRow = rows[0];
      // Check if first header is not already a serial number
      if (headerRow.cells[0].textContent.trim().toLowerCase() !== 'sr no' && 
          headerRow.cells[0].textContent.trim().toLowerCase() !== 'serial no') {
        // Add SR No header
        const srHeader = document.createElement('th');
        srHeader.textContent = 'SR No';
        headerRow.insertBefore(srHeader, headerRow.firstChild);
        
        // Add serial numbers to each data row
        for (let i = 1; i < rows.length; i++) {
          const srCell = document.createElement('td');
          srCell.textContent = i;
          rows[i].insertBefore(srCell, rows[i].firstChild);
        }
      }
    }
    
    // Convert table to worksheet
    const worksheet = XLSX.utils.table_to_sheet(tableClone);
    
    // Create workbook
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
    
    // Generate Excel file and trigger download
    const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
    const blob = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    
    // Create download link and trigger click
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${filename}-${new Date().toISOString().split('T')[0]}.xlsx`;
    document.body.appendChild(a);
    a.click();
    
    // Clean up
    setTimeout(() => {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 100);
    
    return true;
  } catch (error) {
    console.error('Error exporting HTML table to Excel:', error);
    alert('Failed to export table to Excel');
    return false;
  }
};

/**
 * Helper function to add serial numbers to existing data arrays
 * @param {Array} data - The data array to process
 * @returns {Array} - Data with serial numbers added
 */
export const addSerialNumbers = (data) => {
  return data.map((item, index) => ({
    srNo: index + 1,
    ...item
  }));
};

/**
 * Specialized export function for profit loss data with balance_after
 */
export const exportProfitLossToExcel = (data, filename = 'profit-loss-transactions', sheetName = 'Transactions') => {
  try {
    // Transform data to ensure balance_after is properly handled
    const excelData = data.map((item, index) => ({
      'SR No': index + 1,
      'Username': item.username || '',
      'User Mobile': item.mobile || '',
      'Type': item.type || '',
      'Amount': item.amount || 0,
      'Balance After': item.balance_after || item.balanceAfter || item.balance_after_transaction || 0,
      'Date': item.date || '',
      'Time': item.time || '',
      'Remark': item.remark || ''
    }));

    console.log('Profit Loss Excel Data:', excelData);

    // Create worksheet
    const worksheet = XLSX.utils.json_to_sheet(excelData);
    
    // Create workbook
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
    
    // Generate Excel file and trigger download
    const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
    const blob = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    
    // Create download link and trigger click
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${filename}-${new Date().toISOString().split('T')[0]}.xlsx`;
    document.body.appendChild(a);
    a.click();
    
    // Clean up
    setTimeout(() => {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 100);
    
    return true;
  } catch (error) {
    console.error('Error exporting profit loss to Excel:', error);
    alert('Failed to export Excel file');
    return false;
  }
};

/**
 * Specialized export function for bid winning summary with proper column structure
 */
export const exportBidWinningSummaryToExcel = (data, filename = 'bid-winning-summary', sheetName = 'Market Summary') => {
  try {
    // Transform data for Excel export with proper column structure
    const excelData = data.map((item, index) => ({
      'SR No': index + 1,
      'Market Name': item.marketName || '',
      'Open Session Bid Amount': item.openSession?.bidAmount || 0,
      'Open Session Win Amount': item.openSession?.winAmount || 0,
      'Open Session P&L': item.openSession?.profitLoss || 0,
      'Close Session Bid Amount': item.closeSession?.bidAmount || 0,
      'Close Session Win Amount': item.closeSession?.winAmount || 0,
      'Close Session P&L': item.closeSession?.profitLoss || 0,
      'Total P&L': item.totalProfitLoss || 0
    }));

    console.log('Bid Winning Excel Data:', excelData);

    // Create worksheet
    const worksheet = XLSX.utils.json_to_sheet(excelData);
    
    // Create workbook
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
    
    // Generate Excel file and trigger download
    const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
    const blob = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    
    // Create download link and trigger click
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${filename}-${new Date().toISOString().split('T')[0]}.xlsx`;
    document.body.appendChild(a);
    a.click();
    
    // Clean up
    setTimeout(() => {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 100);
    
    return true;
  } catch (error) {
    console.error('Error exporting bid winning summary to Excel:', error);
    alert('Failed to export Excel file');
    return false;
  }
};

/**
 * Alternative export function with merged headers for Open/Close Session
 */
export const exportBidWinningSummaryWithMergedHeaders = (data, filename = 'bid-winning-summary', sheetName = 'Market Summary') => {
  try {
    // Create worksheet data with merged headers
    const worksheetData = [
      // First row: Main headers
      [
        'SR No',
        'Market Name', 
        'Open Session', '', '', 
        'Close Session', '', '', 
        'Total P&L'
      ],
      // Second row: Sub-headers
      [
        '', '',
        'Bid Amount', 'Win Amount', 'P&L',
        'Bid Amount', 'Win Amount', 'P&L',
        ''
      ]
    ];

    // Add data rows
    data.forEach((item, index) => {
      worksheetData.push([
        index + 1,
        item.marketName || '',
        item.openSession?.bidAmount || 0,
        item.openSession?.winAmount || 0,
        item.openSession?.profitLoss || 0,
        item.closeSession?.bidAmount || 0,
        item.closeSession?.winAmount || 0,
        item.closeSession?.profitLoss || 0,
        item.totalProfitLoss || 0
      ]);
    });

    console.log('Bid Winning Excel Data with merged headers:', worksheetData);

    // Create worksheet
    const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);
    
    // Merge header cells for Open Session and Close Session
    if (!worksheet['!merges']) worksheet['!merges'] = [];
    
    // Merge Open Session header (C1:E1)
    worksheet['!merges'].push({ s: { r: 0, c: 2 }, e: { r: 0, c: 4 } });
    // Merge Close Session header (F1:H1)
    worksheet['!merges'].push({ s: { r: 0, c: 5 }, e: { r: 0, c: 7 } });
    
    // Create workbook
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
    
    // Generate Excel file and trigger download
    const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
    const blob = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    
    // Create download link and trigger click
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${filename}-${new Date().toISOString().split('T')[0]}.xlsx`;
    document.body.appendChild(a);
    a.click();
    
    // Clean up
    setTimeout(() => {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 100);
    
    return true;
  } catch (error) {
    console.error('Error exporting bid winning summary to Excel:', error);
    alert('Failed to export Excel file');
    return false;
  }
};

/**
 * Specialized export function for declare results with proper data mapping
 */
export const exportDeclareResultsToExcel = (data, filename = 'declare-results', sheetName = 'Declare Results') => {
  try {
    // Transform data for Excel export with proper column structure
    const excelData = data.map((item, index) => ({
      'SR No': index + 1,
      'Market': item.market || '',
      'Date': item.date || '',
      'Open Panna': item.open_panna || '',
      'Open Digit': item.open || '',
      'Close Panna': item.close_panna || '',
      'Close Digit': item.close || '',
      'Open Winners': item.openWinners || 0,
      'Close Winners': item.closeWinners || 0,
      'Created At': item.createdAt ? new Date(item.createdAt).toLocaleString() : ''
    }));

    console.log('Declare Results Excel Data:', excelData);

    // Create worksheet
    const worksheet = XLSX.utils.json_to_sheet(excelData);
    
    // Create workbook
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
    
    // Generate Excel file and trigger download
    const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
    const blob = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    
    // Create download link and trigger click
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${filename}-${new Date().toISOString().split('T')[0]}.xlsx`;
    document.body.appendChild(a);
    a.click();
    
    // Clean up
    setTimeout(() => {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 100);
    
    return true;
  } catch (error) {
    console.error('Error exporting declare results to Excel:', error);
    alert('Failed to export Excel file');
    return false;
  }
};

/**
 * Specialized export function for winning history with proper data mapping
 */
export const exportWinningHistoryToExcel = (data, filename = 'winning-history', sheetName = 'Winning History') => {
  try {
    // Transform data for Excel export with proper column structure
    const excelData = data.map((item, index) => ({
      'SR No': index + 1,
      'User Name': item.userName || '',
      'Mobile No': item.mobile || '',
      'Bid Points': item.bidPoints || 0,
      'Winning Points': item.winningPoints || 0,
      'Wallet After Win': item.walletAfterWin || 0,
      'Market Name': item.marketName || '',
      'Game Type': item.gameName || '',
      'Session': item.session || '',
      'Bid Number': item.bidNumber || '',
      'Date': item.date || ''
    }));

    console.log('Winning History Excel Data:', excelData);

    // Create worksheet
    const worksheet = XLSX.utils.json_to_sheet(excelData);
    
    // Create workbook
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
    
    // Generate Excel file and trigger download
    const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
    const blob = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    
    // Create download link and trigger click
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${filename}-${new Date().toISOString().split('T')[0]}.xlsx`;
    document.body.appendChild(a);
    a.click();
    
    // Clean up
    setTimeout(() => {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 100);
    
    return true;
  } catch (error) {
    console.error('Error exporting winning history to Excel:', error);
    alert('Failed to export Excel file');
    return false;
  }
};