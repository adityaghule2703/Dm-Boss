// winningPdf.js
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

// Function to export data to PDF
export const exportToPDF = (data, headers, filename, title) => {
  try {
    // Create new PDF document in landscape mode for better width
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
        item.mobile || '',
        formatNumber(item.bidPoints) || '0',
        formatNumber(item.winningPoints) || '0',
        item.marketName || '',
        item.gameName || '',
        item.session || '',
        item.bidNumber || '',
        formatDate(item.date) || ''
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
        overflow: 'linebreak',
        minCellHeight: 8
      },
      headStyles: {
        fillColor: [41, 128, 185],
        textColor: 255,
        fontStyle: 'bold',
        cellPadding: 3
      },
      alternateRowStyles: {
        fillColor: [240, 240, 240]
      },
      columnStyles: {
        0: { cellWidth: 15 }, // SR No
        1: { cellWidth: 25 }, // User Name
        2: { cellWidth: 25 }, // Mobile No
        3: { cellWidth: 30, halign: 'right' }, // Bid Points (increased width)
        4: { cellWidth: 30, halign: 'right' }, // Winning Points (increased width)
        5: { cellWidth: 25 }, // Market Name
        6: { cellWidth: 25 }, // Game Type
        7: { cellWidth: 20 }, // Session
        8: { cellWidth: 25 }, // Bid Number
        9: { cellWidth: 25 }  // Date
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
export const exportToPDFManual = (data, headers, filename, title) => {
  try {
    // Create new PDF document in landscape mode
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
    const margin = 14;
    const colWidths = [15, 25, 25, 30, 30, 25, 25, 20, 25, 25]; // Column widths (increased for points)
    
    // Draw table headers
    doc.setFillColor(41, 128, 185);
    doc.setTextColor(255, 255, 255);
    doc.setFont(undefined, 'bold');
    
    let xPosition = margin;
    headers.forEach((header, index) => {
      const width = colWidths[index];
      
      doc.rect(xPosition, yPosition, width, lineHeight * 2, 'F');
      // Split long headers into two lines if needed
      if (header.label.length > 10) {
        const words = header.label.split(' ');
        if (words.length > 1) {
          const firstLine = words.slice(0, Math.ceil(words.length/2)).join(' ');
          const secondLine = words.slice(Math.ceil(words.length/2)).join(' ');
          doc.text(firstLine, xPosition + width/2, yPosition + lineHeight - 2, { align: 'center' });
          doc.text(secondLine, xPosition + width/2, yPosition + lineHeight + 2, { align: 'center' });
        } else {
          doc.text(header.label, xPosition + width/2, yPosition + lineHeight, { align: 'center' });
        }
      } else {
        doc.text(header.label, xPosition + width/2, yPosition + lineHeight, { align: 'center' });
      }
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
        
        // Redraw headers on new page
        doc.setFillColor(41, 128, 185);
        doc.setTextColor(255, 255, 255);
        doc.setFont(undefined, 'bold');
        
        xPosition = margin;
        headers.forEach((header, index) => {
          const width = colWidths[index];
          doc.rect(xPosition, yPosition, width, lineHeight * 2, 'F');
          doc.text(header.label, xPosition + width/2, yPosition + lineHeight, { align: 'center' });
          xPosition += width;
        });
        
        doc.setTextColor(0, 0, 0);
        doc.setFont(undefined, 'normal');
        yPosition += lineHeight * 2;
      }
      
      // Alternate row colors
      if (rowIndex % 2 === 0) {
        doc.setFillColor(240, 240, 240);
        doc.rect(margin, yPosition, doc.internal.pageSize.width - margin * 2, lineHeight * 2, 'F');
      }
      
      xPosition = margin;
      
      // Row number
      doc.text((rowIndex + 1).toString(), xPosition + colWidths[0]/2, yPosition + lineHeight, { align: 'center' });
      xPosition += colWidths[0];
      
      // User Name
      doc.text(item.userName || '', xPosition + 2, yPosition + lineHeight);
      xPosition += colWidths[1];
      
      // Mobile
      doc.text(item.mobile || '', xPosition + 2, yPosition + lineHeight);
      xPosition += colWidths[2];
      
      // Bid Points (right aligned)
      doc.text(formatNumber(item.bidPoints) || '0', xPosition + colWidths[3] - 2, yPosition + lineHeight, { align: 'right' });
      xPosition += colWidths[3];
      
      // Winning Points (right aligned)
      doc.text(formatNumber(item.winningPoints) || '0', xPosition + colWidths[4] - 2, yPosition + lineHeight, { align: 'right' });
      xPosition += colWidths[4];
      
      // Market Name
      doc.text(item.marketName || '', xPosition + 2, yPosition + lineHeight);
      xPosition += colWidths[5];
      
      // Game Type
      doc.text(item.gameName || '', xPosition + 2, yPosition + lineHeight);
      xPosition += colWidths[6];
      
      // Session
      doc.text(item.session || '', xPosition + 2, yPosition + lineHeight);
      xPosition += colWidths[7];
      
      // Bid Number
      doc.text(item.bidNumber || '', xPosition + 2, yPosition + lineHeight);
      xPosition += colWidths[8];
      
      // Date
      doc.text(formatDate(item.date) || '', xPosition + 2, yPosition + lineHeight);
      
      yPosition += lineHeight * 2;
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

// Helper function to format date
const formatDate = (dateString) => {
  if (!dateString) return '';
  return dateString;
};

// Helper function to format numbers with commas
const formatNumber = (number) => {
  if (!number && number !== 0) return '';
  return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};

// Define headers for winning history
export const winningHeaders = [
  { key: 'id', label: 'SR No' },
  { key: 'userName', label: 'User Name' },
  { key: 'mobile', label: 'Mobile No' },
  { key: 'bidPoints', label: 'Bid Points' },
  { key: 'winningPoints', label: 'Winning Points' },
  { key: 'marketName', label: 'Market Name' },
  { key: 'gameName', label: 'Game Type' },
  { key: 'session', label: 'Session' },
  { key: 'bidNumber', label: 'Bid Number' },
  { key: 'date', label: 'Date' }
];

export default exportToPDF;