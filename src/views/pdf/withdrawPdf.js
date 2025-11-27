// withdrawPdf.js
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

// Function to export withdrawal data to PDF
export const exportWithdrawToPDF = (data, headers, filename, title) => {
  try {
    // Create new PDF document
    const doc = new jsPDF();
    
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
      const statusInfo = getStatusInfo(item.status);
      
      return [
        index + 1,
        item.userMobile || '',
        item.amount || 0,
        item.mode || '',
        formatDate(item.createdAt) || '',
        statusInfo.text,
        item.rejection_note || '-'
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
      columnStyles: {
        0: { cellWidth: 15 }, // SR No
        1: { cellWidth: 30 }, // User Mobile
        2: { cellWidth: 25, halign: 'right' }, // Amount
        3: { cellWidth: 25 }, // Mode
        4: { cellWidth: 30 }, // Date
        5: { cellWidth: 25 }, // Status
        6: { cellWidth: 40 }  // Rejection Note
      }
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
export const exportWithdrawToPDFManual = (data, headers, filename, title) => {
  try {
    // Create new PDF document
    const doc = new jsPDF();
    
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
    const margin = 14;
    const colWidths = [15, 30, 25, 25, 30, 25, 40]; // Column widths
    
    // Draw table headers
    doc.setFillColor(41, 128, 185);
    doc.setTextColor(255, 255, 255);
    doc.setFont(undefined, 'bold');
    
    let xPosition = margin;
    headers.forEach((header, index) => {
      const width = colWidths[index];
      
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
        doc.rect(margin, yPosition, doc.internal.pageSize.width - margin * 2, lineHeight * 2, 'F');
      }
      
      xPosition = margin;
      
      // Row number
      doc.text((rowIndex + 1).toString(), xPosition + 2, yPosition + lineHeight);
      xPosition += colWidths[0];
      
      // User Mobile
      doc.text(item.userMobile || '', xPosition + 2, yPosition + lineHeight);
      xPosition += colWidths[1];
      
      // Amount
      doc.text(item.amount?.toString() || '0', xPosition + 2, yPosition + lineHeight, { align: 'right' });
      xPosition += colWidths[2];
      
      // Mode
      doc.text(item.mode || '', xPosition + 2, yPosition + lineHeight);
      xPosition += colWidths[3];
      
      // Date
      doc.text(formatDate(item.createdAt) || '', xPosition + 2, yPosition + lineHeight);
      xPosition += colWidths[4];
      
      // Status
      const statusInfo = getStatusInfo(item.status);
      doc.text(statusInfo.text, xPosition + 2, yPosition + lineHeight);
      xPosition += colWidths[5];
      
      // Rejection Note
      doc.text(item.rejection_note || '-', xPosition + 2, yPosition + lineHeight);
      
      yPosition += lineHeight * 2;
    });
    
    // Save the PDF
    doc.save(`${filename}.pdf`);
  } catch (error) {
    console.error('Error generating PDF:', error);
    alert('Error generating PDF. Please try again.');
  }
};

// Helper function to get status text
const getStatusInfo = (status) => {
  switch(status) {
    case 1:
      return { text: 'Approved', color: 'success' };
    case 2:
      return { text: 'Rejected', color: 'danger' };
    case 0:
    default:
      return { text: 'Pending', color: 'warning' };
  }
};

// Helper function to format date
const formatDate = (dateString) => {
  if (!dateString) return '';
  return new Date(dateString).toLocaleDateString();
};

// Define headers for withdrawal report
export const withdrawHeaders = [
  { key: 'id', label: 'SR No' },
  { key: 'userMobile', label: 'User Mobile' },
  { key: 'amount', label: 'Amount' },
  { key: 'mode', label: 'Mode' },
  { key: 'createdAt', label: 'Date' },
  { key: 'status', label: 'Status' },
  { key: 'rejection_note', label: 'Rejection Note' }
];

export default exportWithdrawToPDF;