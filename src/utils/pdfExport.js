import jsPDF from 'jspdf';
import 'jspdf-autotable';

export const exportToPDF = (data, headers, filename, title) => {
  // Create new PDF document
  const doc = new jsPDF();
  
  // Add title
  doc.setFontSize(16);
  doc.text(title, 14, 15);
  
  // Prepare data for the table
  const tableData = data.map((item, index) => [
    index + 1,
    item.username || '',
    item.mobile || '',
    item.type || '',
    `₹${item.amount?.toLocaleString() || 0}`,
    item.date || '',
    item.remark || ''
  ]);
  
  // Prepare headers for the table
  const tableHeaders = headers.map(header => header.label);
  
  // Add the table
  doc.autoTable({
    head: [tableHeaders],
    body: tableData,
    startY: 25,
    styles: { fontSize: 8 },
    headStyles: { fillColor: [66, 139, 202] }
  });
  
  // Save the PDF
  doc.save(`${filename}.pdf`);
};