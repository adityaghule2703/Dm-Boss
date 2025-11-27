// sliderPdf.js - Fixed Implementation
import jsPDF from 'jspdf';

// Function to fetch and convert image to data URL
const getImageDataURL = async (url) => {
  try {
    const response = await fetch(url);
    const blob = await response.blob();
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result);
      reader.readAsDataURL(blob);
    });
  } catch (error) {
    console.error('Error loading image:', error);
    return null;
  }
};

// Function to export data to PDF with images
export const exportToPDF = async (data, headers, filename, title, games = [], baseURL) => {
  try {
    // Create new PDF document in landscape mode for better image display
    const doc = new jsPDF('landscape', 'mm', 'a4');
    
    // Set initial positions and dimensions
    const margin = 10;
    const pageWidth = doc.internal.pageSize.width;
    const pageHeight = doc.internal.pageSize.height;
    let yPosition = margin;
    const lineHeight = 7;
    const rowHeight = 25; // Height for each row with image
    
    // Add title
    doc.setFontSize(16);
    doc.text(title, pageWidth / 2, yPosition, { align: 'center' });
    yPosition += 10;
    
    // Add current date
    const currentDate = new Date().toLocaleDateString();
    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.text(`Generated on: ${currentDate}`, pageWidth / 2, yPosition, { align: 'center' });
    yPosition += 15;
    
    // Define column widths
    const colWidths = [15, 40, 25, 25, pageWidth - 155]; // Last column uses remaining space
    
    // Draw table headers with proper labels
    doc.setFillColor(41, 128, 185);
    doc.setTextColor(255, 255, 255); // White text on blue background
    doc.setFont(undefined, 'bold');
    
    // Draw header cells with proper labels
    let xPosition = margin;
    
    // SR No header
    doc.rect(xPosition, yPosition, colWidths[0], lineHeight * 2, 'F');
    doc.text('SR No', xPosition + colWidths[0]/2, yPosition + lineHeight, { align: 'center' });
    xPosition += colWidths[0];
    
    // Image header
    doc.rect(xPosition, yPosition, colWidths[1], lineHeight * 2, 'F');
    doc.text('Image', xPosition + colWidths[1]/2, yPosition + lineHeight, { align: 'center' });
    xPosition += colWidths[1];
    
    // Verified header
    doc.rect(xPosition, yPosition, colWidths[2], lineHeight * 2, 'F');
    doc.text('Verified', xPosition + colWidths[2]/2, yPosition + lineHeight, { align: 'center' });
    xPosition += colWidths[2];
    
    // Redirect header
    doc.rect(xPosition, yPosition, colWidths[3], lineHeight * 2, 'F');
    doc.text('Redirect', xPosition + colWidths[3]/2, yPosition + lineHeight, { align: 'center' });
    xPosition += colWidths[3];
    
    // Redirect To header
    doc.rect(xPosition, yPosition, colWidths[4], lineHeight * 2, 'F');
    doc.text('Redirect To', xPosition + colWidths[4]/2, yPosition + lineHeight, { align: 'center' });
    
    yPosition += lineHeight * 2;
    
    // Process each slider item
    for (let i = 0; i < data.length; i++) {
      const item = data[i];
      
      // Check if we need a new page
      if (yPosition + rowHeight > pageHeight - margin) {
        doc.addPage('landscape');
        yPosition = margin;
        
        // Redraw headers on new page
        xPosition = margin;
        doc.setFillColor(41, 128, 185);
        doc.setTextColor(255, 255, 255);
        doc.setFont(undefined, 'bold');
        
        // SR No header
        doc.rect(xPosition, yPosition, colWidths[0], lineHeight * 2, 'F');
        doc.text('SR No', xPosition + colWidths[0]/2, yPosition + lineHeight, { align: 'center' });
        xPosition += colWidths[0];
        
        // Image header
        doc.rect(xPosition, yPosition, colWidths[1], lineHeight * 2, 'F');
        doc.text('Image', xPosition + colWidths[1]/2, yPosition + lineHeight, { align: 'center' });
        xPosition += colWidths[1];
        
        // Verified header
        doc.rect(xPosition, yPosition, colWidths[2], lineHeight * 2, 'F');
        doc.text('Verified', xPosition + colWidths[2]/2, yPosition + lineHeight, { align: 'center' });
        xPosition += colWidths[2];
        
        // Redirect header
        doc.rect(xPosition, yPosition, colWidths[3], lineHeight * 2, 'F');
        doc.text('Redirect', xPosition + colWidths[3]/2, yPosition + lineHeight, { align: 'center' });
        xPosition += colWidths[3];
        
        // Redirect To header
        doc.rect(xPosition, yPosition, colWidths[4], lineHeight * 2, 'F');
        doc.text('Redirect To', xPosition + colWidths[4]/2, yPosition + lineHeight, { align: 'center' });
        
        yPosition += lineHeight * 2;
      }
      
      // Alternate row colors
      if (i % 2 === 0) {
        doc.setFillColor(240, 240, 240);
        doc.rect(margin, yPosition, pageWidth - margin * 2, rowHeight, 'F');
      }
      
      // Reset text color for data rows
      doc.setTextColor(0, 0, 0);
      doc.setFont(undefined, 'normal');
      
      xPosition = margin;
      
      // Row number
      doc.text((i + 1).toString(), xPosition + colWidths[0] / 2, yPosition + rowHeight / 2 + 3, { align: 'center' });
      xPosition += colWidths[0];
      
      // Image
      try {
        const imgData = await getImageDataURL(`${baseURL}${item.image}`);
        if (imgData) {
          // Add image with proper aspect ratio
          const imgProps = doc.getImageProperties(imgData);
          const imgWidth = colWidths[1] - 4;
          const imgHeight = (imgProps.height * imgWidth) / imgProps.width;
          
          // Center image vertically in cell
          const imgY = yPosition + (rowHeight - imgHeight) / 2;
          doc.addImage(
            imgData,
            'JPEG',
            xPosition + 2,
            imgY,
            imgWidth,
            imgHeight
          );
        } else {
          doc.text('Image not available', xPosition + 2, yPosition + rowHeight / 2 + 3);
        }
      } catch (error) {
        doc.text('Error loading image', xPosition + 2, yPosition + rowHeight / 2 + 3);
      }
      xPosition += colWidths[1];
      
      // Verified status
      doc.text(item.verify === 1 ? 'Yes' : 'No', xPosition + colWidths[2] / 2, yPosition + rowHeight / 2 + 3, { align: 'center' });
      xPosition += colWidths[2];
      
      // Redirect type
      doc.text(item.refer || 'None', xPosition + colWidths[3] / 2, yPosition + rowHeight / 2 + 3, { align: 'center' });
      xPosition += colWidths[3];
      
      // Redirect target
      const redirectText = getRedirectToText(item, games) || '-';
      doc.text(redirectText, xPosition + 2, yPosition + rowHeight / 2 + 3, { maxWidth: colWidths[4] - 4 });
      
      // Draw horizontal line between rows
      doc.setDrawColor(200, 200, 200);
      doc.line(margin, yPosition + rowHeight, pageWidth - margin, yPosition + rowHeight);
      
      yPosition += rowHeight;
    }
    
    // Add page numbers
    const pageCount = doc.internal.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      doc.setFontSize(10);
      doc.setTextColor(100, 100, 100);
      doc.text(
        `Page ${i} of ${pageCount}`, 
        pageWidth / 2, 
        pageHeight - 5, 
        { align: 'center' }
      );
    }
    
    // Save the PDF
    doc.save(`${filename}.pdf`);
    
    return true;
  } catch (error) {
    console.error('Error generating PDF:', error);
    alert('Error generating PDF. Please try again.');
    return false;
  }
};

// Helper function to get redirect text
const getRedirectToText = (item, games) => {
  if (item.refer === 'market' && item.data) {
    const game = games.find(game => game._id === item.data);
    return game ? `${game.game} - ${game.bazar}` : `Game ID: ${item.data}`;
  } else if (item.refer === 'url' && item.data) {
    return `URL: ${item.data}`;
  }
  return '-';
};

// Define headers for image sliders
export const imageSliderHeaders = [
  { key: 'id', label: 'SR No' },
  { key: 'image', label: 'Image' },
  { key: 'verify', label: 'Verified' },
  { key: 'refer', label: 'Redirect' },
  { key: 'data', label: 'Redirect To' }
];

export default exportToPDF;