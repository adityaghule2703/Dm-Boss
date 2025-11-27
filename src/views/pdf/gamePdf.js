// gamePdf.js
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

// Function to export game data to PDF
export const exportGameToPDF = (data, headers, filename, title) => {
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
      return [
        index + 1,
        item.game || '',
        item.bazar || '',
        item.open || '',
        item.close || '',
        formatDays(item.days) || '',
        item.active ? 'Active' : 'Inactive'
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
        1: { cellWidth: 30 }, // Market Name
        2: { cellWidth: 25 }, // Bazar Name
        3: { cellWidth: 20 }, // Open Time
        4: { cellWidth: 20 }, // Close Time
        5: { cellWidth: 40 }, // Days
        6: { cellWidth: 20 }  // Status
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
export const exportGameToPDFManual = (data, headers, filename, title) => {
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
    const colWidths = [15, 30, 25, 20, 20, 40, 20]; // Column widths
    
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
      
      // Market Name
      doc.text(item.game || '', xPosition + 2, yPosition + lineHeight);
      xPosition += colWidths[1];
      
      // Bazar Name
      doc.text(item.bazar || '', xPosition + 2, yPosition + lineHeight);
      xPosition += colWidths[2];
      
      // Open Time
      doc.text(item.open || '', xPosition + 2, yPosition + lineHeight);
      xPosition += colWidths[3];
      
      // Close Time
      doc.text(item.close || '', xPosition + 2, yPosition + lineHeight);
      xPosition += colWidths[4];
      
      // Days
      doc.text(formatDays(item.days) || '', xPosition + 2, yPosition + lineHeight);
      xPosition += colWidths[5];
      
      // Status
      doc.text(item.active ? 'Active' : 'Inactive', xPosition + 2, yPosition + lineHeight);
      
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

// Helper function to format days to be more compact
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

// Define headers for game list
export const gameHeaders = [
  { key: 'id', label: 'SR No' },
  { key: 'game', label: 'Market Name' },
  { key: 'bazar', label: 'Bazar Name' },
  { key: 'open', label: 'Open Time' },
  { key: 'close', label: 'Close Time' },
  { key: 'days', label: 'Days' },
  { key: 'status', label: 'Status' }
];

export default exportGameToPDF;