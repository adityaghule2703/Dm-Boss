export const exportToCSV = (data, headers, filename) => {
  try {
    // Prepare CSV content
    const headerRow = headers.map(header => header.label).join(',');
    
    const dataRows = data.map((item, index) => {
      const rowData = [
        index + 1,
        `"${(item.username || '').replace(/"/g, '""')}"`,
        `"${(item.mobile || '').replace(/"/g, '""')}"`,
        `"${(item.type || '').replace(/"/g, '""')}"`,
        item.amount || 0,
        `"${(item.date || '').replace(/"/g, '""')}"`,
        `"${(item.remark || '').replace(/"/g, '""')}"`
      ];
      return rowData.join(',');
    });
    
    const csvContent = [headerRow, ...dataRows].join('\n');
    
    // Create blob and download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', `${filename}.csv`);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  } catch (error) {
    console.error('Error exporting to CSV:', error);
    alert('Error exporting to CSV');
  }
};