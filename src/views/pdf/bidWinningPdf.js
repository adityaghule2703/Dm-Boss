// bidWinningPdf.js
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

// Function to export bid winning summary data to PDF
export const exportBidWinningToPDF = (data, headers, filename, title) => {
  try {
    // Create new PDF document with landscape orientation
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
        item.marketName || '',
        item.bazar || '',
        formatCurrency(item.openSession.bidAmount),
        formatCurrency(item.openSession.winAmount),
        formatProfitLoss(item.openSession.profitLoss),
        formatCurrency(item.closeSession.bidAmount),
        formatCurrency(item.closeSession.winAmount),
        formatProfitLoss(item.closeSession.profitLoss),
        formatProfitLoss(item.totalProfitLoss)
      ];
    });
    
    // Prepare headers for the table
    const tableHeaders = [
      'SR No',
      'Market Name',
      'Bazar',
      'Open Bid',
      'Open Win',
      'Open P&L',
      'Close Bid',
      'Close Win',
      'Close P&L',
      'Total P&L'
    ];
    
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
        halign: 'left'
      },
      headStyles: {
        fillColor: [41, 128, 185],
        textColor: 255,
        fontStyle: 'bold',
        halign: 'left'
      },
      alternateRowStyles: {
        fillColor: [240, 240, 240]
      },
      // Column widths
      columnStyles: {
        0: { cellWidth: 15, halign: 'center' }, // SR No
        1: { cellWidth: 35, halign: 'left' },   // Market Name
        2: { cellWidth: 25, halign: 'left' },   // Bazar
        3: { cellWidth: 25, halign: 'left' },  // Open Bid
        4: { cellWidth: 25, halign: 'left' },  // Open Win
        5: { cellWidth: 25, halign: 'left' },  // Open P&L
        6: { cellWidth: 25, halign: 'left' },  // Close Bid
        7: { cellWidth: 25, halign: 'left' },  // Close Win
        8: { cellWidth: 25, halign: 'leftt' },  // Close P&L
        9: { cellWidth: 25, halign: 'left' }   // Total P&L
      },
      margin: { left: 14, right: 14 },
      tableWidth: 'auto',
      // Add custom cell rendering for profit/loss coloring
      willDrawCell: (data) => {
        // Apply color to P&L columns (5, 8, 9)
        if (data.section === 'body' && 
            (data.column.index === 5 || data.column.index === 8 || data.column.index === 9)) {
          const cellValue = data.cell.raw;
          // Color coding for profit/loss
          if (cellValue.includes('+')) {
            doc.setTextColor(0, 128, 0); // Green for profit
          } else if (cellValue.includes('-')) {
            doc.setTextColor(255, 0, 0); // Red for loss
          } else {
            doc.setTextColor(0, 0, 0); // Black for zero
          }
        }
      },
      didDrawCell: (data) => {
        // Reset text color after drawing each cell
        if (data.section === 'body') {
          doc.setTextColor(0, 0, 0);
        }
      }
    });
    
    // Add summary statistics
    const summaryY = doc.lastAutoTable.finalY + 10;
    if (summaryY < 280) {
      doc.setFontSize(10);
      doc.setTextColor(100, 100, 100);
      
      const totalOpenBid = data.reduce((sum, item) => sum + (item.openSession.bidAmount || 0), 0);
      const totalOpenWin = data.reduce((sum, item) => sum + (item.openSession.winAmount || 0), 0);
      const totalOpenPL = data.reduce((sum, item) => sum + (item.openSession.profitLoss || 0), 0);
      
      const totalCloseBid = data.reduce((sum, item) => sum + (item.closeSession.bidAmount || 0), 0);
      const totalCloseWin = data.reduce((sum, item) => sum + (item.closeSession.winAmount || 0), 0);
      const totalClosePL = data.reduce((sum, item) => sum + (item.closeSession.profitLoss || 0), 0);
      
      const totalBid = totalOpenBid + totalCloseBid;
      const totalWin = totalOpenWin + totalCloseWin;
      const totalProfitLoss = totalOpenPL + totalClosePL;
      
      doc.text(`Total Open Bid: ${formatCurrency(totalOpenBid)}`, 14, summaryY);
      doc.text(`Total Open Win: ${formatCurrency(totalOpenWin)}`, 14, summaryY + 5);
      
      // Color for Open P&L
      doc.setTextColor(totalOpenPL >= 0 ? 0 : 255, totalOpenPL >= 0 ? 128 : 0, 0);
      doc.text(`Total Open P&L: ${formatProfitLoss(totalOpenPL)}`, 14, summaryY + 10);
      
      doc.setTextColor(100, 100, 100);
      doc.text(`Total Close Bid: ${formatCurrency(totalCloseBid)}`, 100, summaryY);
      doc.text(`Total Close Win: ${formatCurrency(totalCloseWin)}`, 100, summaryY + 5);
      
      // Color for Close P&L
      doc.setTextColor(totalClosePL >= 0 ? 0 : 255, totalClosePL >= 0 ? 128 : 0, 0);
      doc.text(`Total Close P&L: ${formatProfitLoss(totalClosePL)}`, 100, summaryY + 10);
      
      doc.setTextColor(100, 100, 100);
      doc.text(`Overall Bid: ${formatCurrency(totalBid)}`, 186, summaryY);
      doc.text(`Overall Win: ${formatCurrency(totalWin)}`, 186, summaryY + 5);
      
      // Color for Overall P&L
      doc.setTextColor(totalProfitLoss >= 0 ? 0 : 255, totalProfitLoss >= 0 ? 128 : 0, 0);
      doc.text(`Overall P&L: ${formatProfitLoss(totalProfitLoss)}`, 186, summaryY + 10);
    }
    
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

// Helper function to format currency
const formatCurrency = (amount) => {
  return `₹${Math.abs(amount || 0).toLocaleString()}`;
};

// Helper function to format profit/loss with sign
const formatProfitLoss = (amount) => {
  const sign = amount >= 0 ? '+' : '-';
  return `${sign}₹${Math.abs(amount || 0).toLocaleString()}`;
};

// Define headers for bid winning summary
export const bidWinningHeaders = [
  'SR No',
  'Market Name',
  'Bazar',
  'Open Bid Amount',
  'Open Win Amount',
  'Open P&L',
  'Close Bid Amount',
  'Close Win Amount',
  'Close P&L',
  'Total P&L'
];