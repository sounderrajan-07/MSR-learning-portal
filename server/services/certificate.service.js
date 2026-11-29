import PDFDocument from 'pdfkit';

/**
 * Generates a clean PDF certificate buffer for a verified Certificate record.
 */
export function generateCertificatePDF({ studentName, courseTitle, verificationId, issuedAt }) {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ size: 'A4', layout: 'landscape', margin: 50 });
    const chunks = [];

    doc.on('data', (chunk) => chunks.push(chunk));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);

    // Border
    doc.rect(25, 25, doc.page.width - 50, doc.page.height - 50).lineWidth(4).stroke('#1D4ED8');
    doc.rect(35, 35, doc.page.width - 70, doc.page.height - 70).lineWidth(1).stroke('#93C5FD');

    doc.moveDown(2);
    doc.fontSize(16).fillColor('#1D4ED8').text('MSR LEARNING PORTAL', { align: 'center' });
    doc.moveDown(0.5);
    doc.fontSize(34).fillColor('#0F172A').text('Certificate of Completion', { align: 'center' });

    doc.moveDown(1.2);
    doc.fontSize(14).fillColor('#475569').text('This is to certify that', { align: 'center' });
    doc.moveDown(0.5);
    doc.fontSize(28).fillColor('#1E40AF').text(studentName, { align: 'center' });

    doc.moveDown(0.8);
    doc.fontSize(14).fillColor('#475569').text('has successfully completed the technical program', { align: 'center' });
    doc.moveDown(0.5);
    doc.fontSize(22).fillColor('#0F172A').text(courseTitle, { align: 'center' });

    doc.moveDown(2);
    const formattedDate = new Date(issuedAt).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
    doc.fontSize(11).fillColor('#64748B').text(`Issued on: ${formattedDate}`, { align: 'center' });
    doc.fontSize(11).fillColor('#64748B').text(`Verification ID: ${verificationId}`, { align: 'center' });

    doc.end();
  });
}
