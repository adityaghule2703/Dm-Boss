// depositePdf.js
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

// Function to export deposit data to PDF
export const exportDepositToPDF = (data, headers, filename, title) => {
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
        item.username || '',
        item.mobileNo || '',
        item.amount || 0,
        item.method || '',
        item.transactionId || '',
        formatDateTime(item.createdAt) || '',
        item.status || '',
        item.rejectionNote || '-'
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
      // Adjusted column widths for landscape orientation
      columnStyles: {
        0: { cellWidth: 15 }, // SR No
        1: { cellWidth: 30 }, // Username (increased)
        2: { cellWidth: 30 }, // Mobile No (increased)
        3: { cellWidth: 25, halign: 'right' }, // Amount (increased)
        4: { cellWidth: 25 }, // Method (increased)
        5: { cellWidth: 40 }, // Transaction ID (increased)
        6: { cellWidth: 40 }, // Created At (increased)
        7: { cellWidth: 25 }, // Status (increased)
        8: { cellWidth: 40 }  // Rejection Note (increased)
      },
      // Ensure table fits within page width
      tableWidth: 'wrap',
      margin: { left: 14, right: 14 }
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
export const exportDepositToPDFManual = (data, headers, filename, title) => {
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
    const colWidths = [15, 30, 30, 25, 25, 40, 40, 25, 40];
    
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
      let text = item.username || '';
      if (doc.getStringUnitWidth(text) * 6 > colWidths[1] - 4) {
        text = doc.splitTextToSize(text, colWidths[1] - 4)[0] + '...';
      }
      doc.text(text, xPosition + 2, yPosition + lineHeight);
      xPosition += colWidths[1];
      
      // Mobile No
      doc.text(item.mobileNo || '', xPosition + 2, yPosition + lineHeight);
      xPosition += colWidths[2];
      
      // Amount
      doc.text(item.amount?.toString() || '0', xPosition + colWidths[3] - 4, yPosition + lineHeight, { align: 'right' });
      xPosition += colWidths[3];
      
      // Method
      text = item.method || '';
      if (doc.getStringUnitWidth(text) * 6 > colWidths[4] - 4) {
        text = doc.splitTextToSize(text, colWidths[4] - 4)[0] + '...';
      }
      doc.text(text, xPosition + 2, yPosition + lineHeight);
      xPosition += colWidths[4];
      
      // Transaction ID
      text = item.transactionId || '';
      if (doc.getStringUnitWidth(text) * 6 > colWidths[5] - 4) {
        text = doc.splitTextToSize(text, colWidths[5] - 4)[0] + '...';
      }
      doc.text(text, xPosition + 2, yPosition + lineHeight);
      xPosition += colWidths[5];
      
      // Created At
      text = formatDateTime(item.createdAt) || '';
      if (doc.getStringUnitWidth(text) * 6 > colWidths[6] - 4) {
        text = doc.splitTextToSize(text, colWidths[6] - 4)[0] + '...';
      }
      doc.text(text, xPosition + 2, yPosition + lineHeight);
      xPosition += colWidths[6];
      
      // Status
      text = item.status || '';
      if (doc.getStringUnitWidth(text) * 6 > colWidths[7] - 4) {
        text = doc.splitTextToSize(text, colWidths[7] - 4)[0] + '...';
      }
      doc.text(text, xPosition + 2, yPosition + lineHeight);
      xPosition += colWidths[7];
      
      // Rejection Note
      text = item.rejectionNote || '-';
      if (doc.getStringUnitWidth(text) * 6 > colWidths[8] - 4) {
        text = doc.splitTextToSize(text, colWidths[8] - 4)[0] + '...';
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

// Helper function to format date and time
const formatDateTime = (dateString) => {
  if (!dateString) return '';
  return new Date(dateString).toLocaleString();
};

// Define headers for deposit report
export const depositHeaders = [
  { key: 'id', label: 'SR No' },
  { key: 'username', label: 'Username' },
  { key: 'mobileNo', label: 'Mobile No' },
  { key: 'amount', label: 'Amount' },
  { key: 'method', label: 'Method' },
  { key: 'transactionId', label: 'Transaction ID' },
  { key: 'createdAt', label: 'Created At' },
  { key: 'status', label: 'Status' },
  { key: 'rejectionNote', label: 'Rejection Note' }
];

export default exportDepositToPDF;