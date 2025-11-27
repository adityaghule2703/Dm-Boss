// bidPdf.js
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

// Function to export bid data to PDF
export const exportBidToPDF = (data, headers, filename, title) => {
  try {
    // Create new PDF document with landscape orientation
    const doc = new jsPDF('landscape');
    
    // Add title
    doc.setFontSize(16);
    doc.text(title, 14, 15);
    
    // Add current date
    const currentDate = new Date().toLocaleDateString();
    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.text(`Generated on: ${currentDate}`, 14, 22);
    
    // Prepare data for the table
    const tableData = data.map((item, index) => {
      return [
        index + 1,
        item.userName || '',
        item.userMobile || '',
        item.market || '',
        formatGameType(item.gameType) || '',
        item.number || '',
        item.amount || 0,
        item.date || '',
        item.session || '',
        formatDateTime(item.createdAt) || ''
      ];
    });
    
    // Prepare headers for the table
    const tableHeaders = headers.map(header => header.label);
    
    // Calculate total page width (landscape is wider)
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 14;
    const availableWidth = pageWidth - (margin * 2);
    
    // Add table to PDF using autoTable
    autoTable(doc, {
      head: [tableHeaders],
      body: tableData,
      startY: 30,
      theme: 'grid',
      styles: {
        fontSize: 8,
        cellPadding: 2,
        overflow: 'linebreak'
      },
      headStyles: {
        fillColor: [41, 128, 185],
        textColor: 255,
        fontStyle: 'bold'
      },
      alternateRowStyles: {
        fillColor: [240, 240, 240]
      },
      // Adjust column widths to fit landscape page
      columnStyles: {
        0: { cellWidth: 15 }, // SR No
        1: { cellWidth: 25 }, // Username
        2: { cellWidth: 30 }, // Mobile No (increased)
        3: { cellWidth: 20 }, // Market
        4: { cellWidth: 35 }, // Game Type (increased)
        5: { cellWidth: 20 }, // Number
        6: { cellWidth: 25, halign: 'right' }, // Amount (increased)
        7: { cellWidth: 30 }, // Date (increased)
        8: { cellWidth: 25 }, // Session (increased)
        9: { cellWidth: 40 }  // Created At (increased)
      },
      // Ensure table fits within page width
      tableWidth: 'wrap',
      margin: { left: margin, right: margin }
    });
    
    // Add page numbers
    const pageCount = doc.internal.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      doc.setFontSize(10);
      doc.setTextColor(100, 100, 100);
      doc.text(`Page ${i} of ${pageCount}`, doc.internal.pageSize.width / 2, 
               doc.internal.pageSize.height - 10, { align: 'center' });
    }
    
    // Save the PDF
    doc.save(`${filename}.pdf`);
  } catch (error) {
    console.error('Error generating PDF:', error);
    alert('Error generating PDF. Please try again.');
  }
};

// Alternative manual table creation without autoTable
export const exportBidToPDFManual = (data, headers, filename, title) => {
  try {
    // Create new PDF document with landscape orientation
    const doc = new jsPDF('landscape');
    
    // Add title
    doc.setFontSize(16);
    doc.text(title, 14, 15);
    
    // Add current date
    const currentDate = new Date().toLocaleDateString();
    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.text(`Generated on: ${currentDate}`, 14, 22);
    
    // Set initial position
    let yPosition = 40;
    const lineHeight = 7;
    const pageHeight = doc.internal.pageSize.height;
    const pageWidth = doc.internal.pageSize.width;
    const margin = 14;
    
    // Adjusted column widths for landscape orientation
    const colWidths = [15, 25, 30, 20, 35, 20, 25, 30, 25, 40];
    
    // Calculate total table width
    const totalTableWidth = colWidths.reduce((sum, width) => sum + width, 0);
    
    // Draw table headers
    doc.setFillColor(41, 128, 185);
    doc.setTextColor(255, 255, 255);
    doc.setFont(undefined, 'bold');
    
    let xPosition = margin;
    headers.forEach((header, index) => {
      const width = colWidths[index];
      
      doc.rect(xPosition, yPosition, width, lineHeight * 2, 'F');
      
      // Truncate text if too long
      let text = header.label;
      if (doc.getStringUnitWidth(text) * 6 > width - 4) {
        text = doc.splitTextToSize(text, width - 4)[0] + '...';
      }
      
      doc.text(text, xPosition + 2, yPosition + lineHeight);
      xPosition += width;
    });
    
    // Reset text color and font
    doc.setTextColor(0, 0, 0);
    doc.setFont(undefined, 'normal');
    
    yPosition += lineHeight * 2;
    
    // Draw table rows
    data.forEach((item, rowIndex) => {
      // Check if we need a new page
      if (yPosition > pageHeight - 20) {
        doc.addPage('landscape');
        yPosition = margin;
      }
      
      // Alternate row colors
      if (rowIndex % 2 === 0) {
        doc.setFillColor(240, 240, 240);
        doc.rect(margin, yPosition, totalTableWidth, lineHeight * 2, 'F');
      }
      
      xPosition = margin;
      
      // Row number
      doc.text((rowIndex + 1).toString(), xPosition + 2, yPosition + lineHeight);
      xPosition += colWidths[0];
      
      // Username
      let text = item.userName || '';
      if (doc.getStringUnitWidth(text) * 6 > colWidths[1] - 4) {
        text = doc.splitTextToSize(text, colWidths[1] - 4)[0] + '...';
      }
      doc.text(text, xPosition + 2, yPosition + lineHeight);
      xPosition += colWidths[1];
      
      // Mobile No
      doc.text(item.userMobile || '', xPosition + 2, yPosition + lineHeight);
      xPosition += colWidths[2];
      
      // Market
      doc.text(item.market || '', xPosition + 2, yPosition + lineHeight);
      xPosition += colWidths[3];
      
      // Game Type
      text = formatGameType(item.gameType) || '';
      if (doc.getStringUnitWidth(text) * 6 > colWidths[4] - 4) {
        text = doc.splitTextToSize(text, colWidths[4] - 4)[0] + '...';
      }
      doc.text(text, xPosition + 2, yPosition + lineHeight);
      xPosition += colWidths[4];
      
      // Number
      doc.text(item.number || '', xPosition + 2, yPosition + lineHeight);
      xPosition += colWidths[5];
      
      // Amount
      doc.text(item.amount?.toString() || '0', xPosition + colWidths[6] - 4, yPosition + lineHeight, { align: 'right' });
      xPosition += colWidths[6];
      
      // Date
      doc.text(item.date || '', xPosition + 2, yPosition + lineHeight);
      xPosition += colWidths[7];
      
      // Session
      doc.text(item.session || '', xPosition + 2, yPosition + lineHeight);
      xPosition += colWidths[8];
      
      // Created At
      text = formatDateTime(item.createdAt) || '';
      if (doc.getStringUnitWidth(text) * 6 > colWidths[9] - 4) {
        text = doc.splitTextToSize(text, colWidths[9] - 4)[0] + '...';
      }
      doc.text(text, xPosition + 2, yPosition + lineHeight);
      
      yPosition += lineHeight * 2;
    });
    
    // Save the PDF
    doc.save(`${filename}.pdf`);
  } catch (error) {
    console.error('Error generating PDF:', error);
    alert('Error generating PDF. Please try again.');
  }
};

// Helper function to format game type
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
};

// Helper function to format date and time
const formatDateTime = (dateString) => {
  if (!dateString) return '';
  return new Date(dateString).toLocaleString();
};

// Define headers for bid history
export const bidHeaders = [
  { key: 'id', label: 'SR No' },
  { key: 'userName', label: 'Username' },
  { key: 'userMobile', label: 'Mobile No' },
  { key: 'market', label: 'Market' },
  { key: 'gameType', label: 'Game Type' },
  { key: 'number', label: 'Number' },
  { key: 'amount', label: 'Amount' },
  { key: 'date', label: 'Date' },
  { key: 'session', label: 'Session' },
  { key: 'createdAt', label: 'Created At' }
];

export default exportBidToPDF;