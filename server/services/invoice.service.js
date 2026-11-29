import PDFDocument from 'pdfkit';

export function generateInvoicePDF({ invoiceNumber, studentName, studentEmail, courseTitle, amount, taxAmount, totalAmount, mode, issuedAt }) {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ size: 'A4', margin: 50 });
    const chunks = [];
    doc.on('data', (c) => chunks.push(c));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);

    doc.fontSize(20).fillColor('#1D4ED8').text('MSR LEARNING PORTAL', { align: 'left' });
    doc.fontSize(10).fillColor('#64748B').text('Official Payment Receipt / Tax Invoice');
    doc.moveDown(1.5);

    doc.fontSize(12).fillColor('#0F172A').text(`Invoice #: ${invoiceNumber}`);
    doc.text(`Issued Date: ${new Date(issuedAt).toLocaleDateString('en-IN')}`);
    doc.text(`Payment Mode: ${String(mode).toUpperCase()}`);
    doc.moveDown(1);

    doc.fontSize(11).fillColor('#334155').text(`Billed To: ${studentName} (${studentEmail})`);
    doc.moveDown(1);

    doc.rect(50, doc.y, 495, 28).fill('#EFF6FF');
    doc.fillColor('#1E40AF').fontSize(11).text('Course / Program', 60, doc.y - 20);
    doc.text('Amount (INR)', 430, doc.y - 12);
    doc.moveDown(1.2);

    doc.fillColor('#0F172A').fontSize(11).text(courseTitle, 60);
    doc.text(`₹${Number(amount).toLocaleString('en-IN')}`, 430, doc.y - 14);
    doc.moveDown(1.5);

    doc.fontSize(10).fillColor('#64748B').text(`GST / Tax: ₹${Number(taxAmount).toLocaleString('en-IN')}`, 350);
    doc.fontSize(13).fillColor('#1D4ED8').text(`Total Paid: ₹${Number(totalAmount).toLocaleString('en-IN')}`, 350);

    doc.moveDown(3);
    doc.fontSize(9).fillColor('#94A3B8').text('Thank you for learning with MSR Learning Portal.', { align: 'center' });
    doc.end();
  });
}
