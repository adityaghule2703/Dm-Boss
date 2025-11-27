// activityPdf.js
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

// Function to export activity logs data to PDF
export const exportActivityToPDF = (data, headers, filename, title) => {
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
        item.mobile || '',
        item.ipAddress || '',
        formatDateTime(item.createdAt) || '',
        truncateText(item.userAgent || '', 50), // Truncate long user agent strings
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
        cellPadding: 2,
        overflow: 'linebreak',
        lineWidth: 0.1
      },
      headStyles: {
        fillColor: [41, 128, 185],
        textColor: 255,
        fontStyle: 'bold',
        lineWidth: 0.1
      },
      alternateRowStyles: {
        fillColor: [240, 240, 240]
      },
      margin: { top: 30 },
      columnStyles: {
        0: { cellWidth: 15 }, // SR No
        1: { cellWidth: 25 }, // Mobile
        2: { cellWidth: 30 }, // IP Address
        3: { cellWidth: 35 }, // Timestamp
        4: { cellWidth: 60 }, // User Agent (wider column)
        5: { cellWidth: 30 }  // Remark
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
export const exportActivityToPDFManual = (data, headers, filename, title) => {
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
    const colWidths = [15, 25, 30, 35, 60, 30]; // Column widths
    
    // Draw table headers
    doc.setFillColor(41, 128, 185);
    doc.setTextColor(255, 255, 255);
    doc.setFont(undefined, 'bold');
    
    let xPosition = margin;
    headers.forEach((header, index) => {
      const width = colWidths[index];
      
      doc.rect(xPosition, yPosition, width, lineHeight * 2, 'F');
      // Split long header text into two lines if needed
      if (header.label.length > 15) {
        const words = header.label.split(' ');
        const mid = Math.ceil(words.length / 2);
        const line1 = words.slice(0, mid).join(' ');
        const line2 = words.slice(mid).join(' ');
        doc.text(line1, xPosition + 2, yPosition + lineHeight - 2);
        doc.text(line2, xPosition + 2, yPosition + lineHeight + 2);
      } else {
        doc.text(header.label, xPosition + 2, yPosition + lineHeight);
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
      
      // Mobile
      doc.text(item.mobile || '', xPosition + 2, yPosition + lineHeight);
      xPosition += colWidths[1];
      
      // IP Address
      doc.text(item.ipAddress || '', xPosition + 2, yPosition + lineHeight);
      xPosition += colWidths[2];
      
      // Timestamp
      doc.text(formatDateTime(item.createdAt) || '', xPosition + 2, yPosition + lineHeight);
      xPosition += colWidths[3];
      
      // User Agent (truncated)
      const userAgent = truncateText(item.userAgent || '', 50);
      doc.text(userAgent, xPosition + 2, yPosition + lineHeight);
      xPosition += colWidths[4];
      
      // Remark
      doc.text(item.remark || '', xPosition + 2, yPosition + lineHeight);
      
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

// Helper function to format date and time
const formatDateTime = (dateString) => {
  if (!dateString) return '';
  return new Date(dateString).toLocaleString();
};

// Helper function to truncate long text
const truncateText = (text, maxLength) => {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

// Define headers for activity logs
export const activityHeaders = [
  { key: 'id', label: 'SR No' },
  { key: 'mobile', label: 'Mobile' },
  { key: 'ipAddress', label: 'IP Address' },
  { key: 'createdAt', label: 'Timestamp' },
  { key: 'userAgent', label: 'User Agent' },
  { key: 'remark', label: 'Remark' }
];

export default exportActivityToPDF;