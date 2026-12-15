const PDFDocument = require('pdfkit');

/**
 * Render a Book document into a PDFKit stream piped to an Express response.
 */
const streamBookPdf = (book, res) => {
  const doc = new PDFDocument({ margin: 56, size: 'A4' });
  doc.pipe(res);

  // Title page
  doc.moveDown(4);
  doc
    .font('Helvetica-Bold')
    .fontSize(26)
    .fillColor('#111827')
    .text(book.title || 'Untitled Book', { align: 'center' });

  if (book.subtitle) {
    doc.moveDown(0.75);
    doc
      .font('Helvetica')
      .fontSize(14)
      .fillColor('#4B5563')
      .text(book.subtitle, { align: 'center' });
  }

  doc.moveDown(1.5);
  doc
    .font('Helvetica')
    .fontSize(12)
    .fillColor('#6B7280')
    .text(`By ${book.author || 'Unknown Author'}`, { align: 'center' });

  const chapters = Array.isArray(book.chapters) ? book.chapters : [];
  for (const chapter of chapters) {
    doc.addPage();
    doc
      .font('Helvetica-Bold')
      .fontSize(18)
      .fillColor('#111827')
      .text(chapter.title || 'Untitled Chapter');

    doc.moveDown(0.75);

    const lines = (chapter.content || chapter.description || '').split(/\r?\n/);
    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line) {
        doc.moveDown(0.5);
        continue;
      }

      if (line.startsWith('### ')) {
        doc.moveDown(0.4);
        doc
          .font('Helvetica-Bold')
          .fontSize(13)
          .fillColor('#1F2937')
          .text(line.replace(/^###\s+/, ''));
        doc.moveDown(0.25);
      } else if (line.startsWith('## ') || line.startsWith('# ')) {
        doc.moveDown(0.5);
        doc
          .font('Helvetica-Bold')
          .fontSize(15)
          .fillColor('#111827')
          .text(line.replace(/^#+\s+/, ''));
        doc.moveDown(0.3);
      } else {
        const plain = line
          .replace(/\*\*(.*?)\*\*/g, '$1')
          .replace(/\*(.*?)\*/g, '$1')
          .replace(/`(.*?)`/g, '$1');
        doc
          .font('Helvetica')
          .fontSize(11)
          .fillColor('#374151')
          .text(plain, { lineGap: 4 });
      }
    }
  }

  doc.end();
};

module.exports = { streamBookPdf };
