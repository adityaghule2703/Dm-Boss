// pdfExport.js
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

// Function to export data to PDF
export const exportToPDF = (data, headers, filename, title) => {
  try {
    // Create new PDF document with increased width
    const doc = new jsPDF({
      orientation: 'landscape',
      unit: 'mm',
      format: 'a4'
    });
    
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
        item.username || '',
        item.mobile || '',
        item.type || '',
        formatCurrency(item.amount),
        item.date || '',
        item.time || '', // Added time column
        item.remark || ''
      ];
    });
    
    // Prepare headers for the table
    const tableHeaders = headers.map(header => header.label);
    
    // Add table to PDF using autoTable
    autoTable(doc, {
      head: [tableHeaders],
      body: tableData,
      startY: 30,
      theme: 'grid',
      styles: {
        fontSize: 8,
        cellPadding: 3,
        overflow: 'linebreak',
        cellWidth: 'wrap',
        halign: 'left' // Default alignment for all cells
      },
      headStyles: {
        fillColor: [41, 128, 185],
        textColor: 255,
        fontStyle: 'bold',
        halign: 'left' // Left align header too
      },
      alternateRowStyles: {
        fillColor: [240, 240, 240]
      },
      // Adjusted column widths with left alignment for amount column
      columnStyles: {
        0: { cellWidth: 20 }, // SR No
        1: { cellWidth: 30 }, // Username
        2: { cellWidth: 35 }, // User Mobile
        3: { cellWidth: 25 }, // Type
        4: { cellWidth: 35, halign: 'left' }, // Amount - now left aligned with good width
        5: { cellWidth: 30 }, // Date
        6: { cellWidth: 30 }, // Time - new column
        7: { cellWidth: 'auto' } // Remark
      },
      margin: { left: 14, right: 14 },
      tableWidth: 'auto'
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
export const exportToPDFManual = (data, headers, filename, title) => {
  try {
    // Create new PDF document with landscape orientation for more width
    const doc = new jsPDF({
      orientation: 'landscape',
      unit: 'mm',
      format: 'a4'
    });
    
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
    
    // Column widths with more space for amount
    const colWidths = [20, 30, 35, 25, 35, 30, 30, 0]; // Added time column (30mm)
    
    // Calculate total width of fixed columns
    const fixedWidth = colWidths.slice(0, -1).reduce((sum, width) => sum + width, 0);
    
    // Draw table headers
    doc.setFillColor(41, 128, 185);
    doc.setTextColor(255, 255, 255);
    doc.setFont(undefined, 'bold');
    
    let xPosition = margin;
    headers.forEach((header, index) => {
      const width = index === headers.length - 1 
        ? pageWidth - fixedWidth - margin * 2
        : colWidths[index];
      
      doc.rect(xPosition, yPosition, width, lineHeight * 2, 'F');
      doc.text(header.label, xPosition + 2, yPosition + lineHeight);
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
        doc.addPage();
        yPosition = margin;
      }
      
      // Alternate row colors
      if (rowIndex % 2 === 0) {
        doc.setFillColor(240, 240, 240);
        doc.rect(margin, yPosition, pageWidth - margin * 2, lineHeight * 2, 'F');
      }
      
      xPosition = margin;
      
      // Row number
      doc.text((rowIndex + 1).toString(), xPosition + 2, yPosition + lineHeight);
      xPosition += colWidths[0];
      
      // Username
      doc.text(item.username || '', xPosition + 2, yPosition + lineHeight);
      xPosition += colWidths[1];
      
      // Mobile
      doc.text(item.mobile || '', xPosition + 2, yPosition + lineHeight);
      xPosition += colWidths[2];
      
      // Type
      doc.text(item.type || '', xPosition + 2, yPosition + lineHeight);
      xPosition += colWidths[3];
      
      // Amount - NOW LEFT ALIGNED like other columns
      const amountText = formatCurrency(item.amount);
      doc.text(amountText, xPosition + 2, yPosition + lineHeight); // Left aligned
      xPosition += colWidths[4];
      
      // Date
      doc.text(item.date || '', xPosition + 2, yPosition + lineHeight);
      xPosition += colWidths[5];
      
      // Time - new column
      doc.text(item.time || '', xPosition + 2, yPosition + lineHeight);
      xPosition += colWidths[6];
      
      // Remark (uses remaining space)
      const remarkWidth = pageWidth - xPosition - margin;
      const remarkText = doc.splitTextToSize(item.remark || '', remarkWidth - 4);
      doc.text(remarkText, xPosition + 2, yPosition + lineHeight);
      
      yPosition += lineHeight * 2;
    });
    
    // Save the PDF
    doc.save(`${filename}.pdf`);
  } catch (error) {
    console.error('Error generating PDF:', error);
    alert('Error generating PDF. Please try again.');
  }
};

// Helper function to format currency
const formatCurrency = (amount) => {
  const isPositive = amount >= 0;
  const sign = isPositive ? '+' : '';
  return `${sign}₹${Math.abs(amount).toLocaleString()}`;
};

// // Define headers for profit/loss transactions
// export const profitLossHeaders = [
//   { key: 'id', label: 'SR No' },
//   { key: 'username', label: 'Username' },
//   { key: 'mobile', label: 'User Mobile' },
//   { key: 'type', label: 'Type' },
//   { key: 'amount', label: 'Amount' },
//   { key: 'date', label: 'Date' },
//   { key: 'time', label: 'Time' }, // Added time column
//   { key: 'remark', label: 'Remark' }
// ];


// Add the new header for balance_after
export const profitLossHeaders = [
  { key: 'username', label: 'Username' },
  { key: 'mobile', label: 'User Mobile' },
  { key: 'type', label: 'Type' },
  { key: 'amount', label: 'Amount' },
  { key: 'balance_after', label: 'Balance After' }, // Add this line
  { key: 'date', label: 'Date' },
  { key: 'time', label: 'Time' },
  { key: 'remark', label: 'Remark' }
];



// In pdf/pdfExport.js
export const bidWinningHeaders = [
  'SR No',
  'Username',
  'User Mobile',
  'Type',
  'Game Type',
  'Number',
  'Amount',
  'Market',
  'Date',
  'Time',
  'Winning Number',
  'Bid Points'
];