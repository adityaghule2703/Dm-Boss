// resultPdf.js
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

// Function to export data to PDF
export const exportToPDF = (data, headers, filename, title) => {
  try {
    // Create new PDF document in landscape orientation for better fit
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
        item.market || '',
        formatDate(item.date) || '',
        item.open_panna || '-',
        item.open || '-',
        item.close_panna || '-',
        item.close || '-',
        item.openWinners || 0,
        item.closeWinners || 0
      ];
    });
    
    // Prepare headers for the table
    const tableHeaders = headers.map(header => header.label);
    
    // Calculate available width for table (landscape A4 minus margins)
    const pageWidth = doc.internal.pageSize.width;
    const margin = 14;
    const availableWidth = pageWidth - (margin * 2);
    
    // Define proportional column widths based on content importance
    const columnStyles = {
      0: { cellWidth: 15 },  // SR No
      1: { cellWidth: 25 },  // Market
      2: { cellWidth: 25 },  // Date
      3: { cellWidth: 30 },  // Open Panna
      4: { cellWidth: 25 },  // Open Digit
      5: { cellWidth: 30 },  // Close Panna
      6: { cellWidth: 25 },  // Close Digit
      7: { cellWidth: 25, halign: 'center' }, // Open Winners
      8: { cellWidth: 25, halign: 'center' }  // Close Winners
    };
    
    // Add table to PDF using autoTable
    autoTable(doc, {
      head: [tableHeaders],
      body: tableData,
      startY: 30,
      theme: 'grid',
      margin: { left: margin, right: margin },
      styles: {
        fontSize: 8,
        cellPadding: 2,
        overflow: 'linebreak',
        minCellHeight: 6
      },
      headStyles: {
        fillColor: [41, 128, 185],
        textColor: 255,
        fontStyle: 'bold',
        fontSize: 9
      },
      alternateRowStyles: {
        fillColor: [240, 240, 240]
      },
      columnStyles: columnStyles,
      // Enable horizontal page break for wide tables
      horizontalPageBreak: true,
      // Adjust table width to fit page
      tableWidth: 'wrap'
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
    // Create new PDF document in landscape orientation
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
    
    // Calculate column widths to fit page
    const totalColWidths = 15 + 25 + 25 + 30 + 25 + 30 + 25 + 25 + 25; // Sum of individual widths
    const scaleFactor = (pageWidth - (margin * 2)) / totalColWidths;
    
    // Scale column widths to fit page
    const colWidths = [
      15 * scaleFactor,  // SR No
      25 * scaleFactor,  // Market
      25 * scaleFactor,  // Date
      30 * scaleFactor,  // Open Panna
      25 * scaleFactor,  // Open Digit
      30 * scaleFactor,  // Close Panna
      25 * scaleFactor,  // Close Digit
      25 * scaleFactor,  // Open Winners
      25 * scaleFactor   // Close Winners
    ];
    
    // Draw table headers
    doc.setFillColor(41, 128, 185);
    doc.setTextColor(255, 255, 255);
    doc.setFont(undefined, 'bold');
    doc.setFontSize(9);
    
    let xPosition = margin;
    headers.forEach((header, index) => {
      const width = colWidths[index];
      
      doc.rect(xPosition, yPosition, width, lineHeight * 2, 'F');
      
      // Center text in header
      const textX = xPosition + (width / 2);
      doc.text(header.label, textX, yPosition + lineHeight, { align: 'center' });
      
      xPosition += width;
    });
    
    // Reset text color and font
    doc.setTextColor(0, 0, 0);
    doc.setFont(undefined, 'normal');
    doc.setFontSize(8);
    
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
        doc.setFontSize(9);
        
        xPosition = margin;
        headers.forEach((header, index) => {
          const width = colWidths[index];
          doc.rect(xPosition, yPosition, width, lineHeight * 2, 'F');
          const textX = xPosition + (width / 2);
          doc.text(header.label, textX, yPosition + lineHeight, { align: 'center' });
          xPosition += width;
        });
        
        doc.setTextColor(0, 0, 0);
        doc.setFont(undefined, 'normal');
        doc.setFontSize(8);
        yPosition += lineHeight * 2;
      }
      
      // Alternate row colors
      if (rowIndex % 2 === 0) {
        doc.setFillColor(240, 240, 240);
        doc.rect(margin, yPosition, pageWidth - (margin * 2), lineHeight * 2, 'F');
      }
      
      xPosition = margin;
      
      // Row number (centered)
      doc.text(
        (rowIndex + 1).toString(), 
        xPosition + (colWidths[0] / 2), 
        yPosition + lineHeight, 
        { align: 'center' }
      );
      xPosition += colWidths[0];
      
      // Market (centered)
      doc.text(
        item.market || '', 
        xPosition + (colWidths[1] / 2), 
        yPosition + lineHeight, 
        { align: 'center' }
      );
      xPosition += colWidths[1];
      
      // Date (centered)
      doc.text(
        formatDate(item.date) || '', 
        xPosition + (colWidths[2] / 2), 
        yPosition + lineHeight, 
        { align: 'center' }
      );
      xPosition += colWidths[2];
      
      // Open Panna (centered)
      doc.text(
        item.open_panna || '-', 
        xPosition + (colWidths[3] / 2), 
        yPosition + lineHeight, 
        { align: 'center' }
      );
      xPosition += colWidths[3];
      
      // Open Digit (centered)
      doc.text(
        item.open || '-', 
        xPosition + (colWidths[4] / 2), 
        yPosition + lineHeight, 
        { align: 'center' }
      );
      xPosition += colWidths[4];
      
      // Close Panna (centered)
      doc.text(
        item.close_panna || '-', 
        xPosition + (colWidths[5] / 2), 
        yPosition + lineHeight, 
        { align: 'center' }
      );
      xPosition += colWidths[5];
      
      // Close Digit (centered)
      doc.text(
        item.close || '-', 
        xPosition + (colWidths[6] / 2), 
        yPosition + lineHeight, 
        { align: 'center' }
      );
      xPosition += colWidths[6];
      
      // Open Winners (centered)
      doc.text(
        item.openWinners?.toString() || '0', 
        xPosition + (colWidths[7] / 2), 
        yPosition + lineHeight, 
        { align: 'center' }
      );
      xPosition += colWidths[7];
      
      // Close Winners (centered)
      doc.text(
        item.closeWinners?.toString() || '0', 
        xPosition + (colWidths[8] / 2), 
        yPosition + lineHeight, 
        { align: 'center' }
      );
      
      yPosition += lineHeight * 2;
    });
    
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

// Define headers for declare results
export const declareResultHeaders = [
  { key: 'id', label: 'SR No' },
  { key: 'market', label: 'Market' },
  { key: 'date', label: 'Date' },
  { key: 'open_panna', label: 'Open Panna' },
  { key: 'open', label: 'Open Digit' },
  { key: 'close_panna', label: 'Close Panna' },
  { key: 'close', label: 'Close Digit' },
  { key: 'openWinners', label: 'Open Winners' },
  { key: 'closeWinners', label: 'Close Winners' }
];

export default exportToPDF;