import PDFDocument from 'pdfkit';
import * as fs from 'fs'; // Explicit import of fs for compatibility
import * as path from 'path';

export const generatePDF = async (data: any[], type: string) => {
  // Initialize a new PDFDocument
  const doc = new PDFDocument();

  const directoryPath = path.resolve(process.cwd(), 'public', 'reports');
    if (!fs.existsSync(directoryPath)) {
      fs.mkdirSync(directoryPath, { recursive: true });
    }

    path.join(directoryPath, `${type}-report.csv`)
  // Specify the output file path
  const filePath = path.join(directoryPath, `${type}-report.pdf`);
  
 
  // Create a write stream to save the PDF
  const writeStream = fs.createWriteStream(filePath);
  doc.pipe(writeStream);

  // Add header to the PDF
  doc
    .fontSize(20)
    .text(`${type.charAt(0).toUpperCase() + type.slice(1)} Report`, {
      align: 'center',
    });

  // Loop through data and add it to the PDF
  data.forEach((item) => {
    doc.moveDown();
    Object.keys(item).forEach((key) => {
      doc.fontSize(12).text(`${key}: ${item[key]}`);
    });
    doc.moveDown();
  });

  // End and save the document
  doc.end();

  // Wait for the file to finish writing before returning
  await new Promise((resolve) => writeStream.on('finish', resolve));
  //var reports={ name: type, url: `http://localhost:3000/reports/${type}-report.pdf` };
  return { name: type, url: `http://localhost:3000/reports/${type}-report.pdf` };
};
