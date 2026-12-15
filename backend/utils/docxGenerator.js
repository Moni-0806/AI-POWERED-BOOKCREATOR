const { Document, HeadingLevel, Packer, Paragraph, TextRun } = require('docx');

/**
 * Build a DOCX Buffer from a Book document.
 */
const buildBookDocxBuffer = async (book) => {
  const children = [
    new Paragraph({
      text: book.title || 'Untitled Book',
      heading: HeadingLevel.TITLE,
      spacing: { after: 200 },
    }),
  ];

  if (book.subtitle) {
    children.push(
      new Paragraph({
        children: [new TextRun({ text: book.subtitle, italics: true })],
        spacing: { after: 200 },
      })
    );
  }

  children.push(
    new Paragraph({
      text: `By ${book.author || 'Unknown Author'}`,
      spacing: { after: 400 },
    })
  );

  const chapters = Array.isArray(book.chapters) ? book.chapters : [];
  for (const chapter of chapters) {
    children.push(
      new Paragraph({
        text: chapter.title || 'Untitled Chapter',
        heading: HeadingLevel.HEADING_1,
        pageBreakBefore: true,
        spacing: { after: 200 },
      })
    );

    const lines = (chapter.content || chapter.description || '').split(/\r?\n/);
    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line) continue;

      if (line.startsWith('### ')) {
        children.push(
          new Paragraph({
            text: line.replace(/^###\s+/, ''),
            heading: HeadingLevel.HEADING_3,
            spacing: { before: 180, after: 100 },
          })
        );
      } else if (line.startsWith('## ') || line.startsWith('# ')) {
        children.push(
          new Paragraph({
            text: line.replace(/^#+\s+/, ''),
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 220, after: 120 },
          })
        );
      } else {
        const plain = line
          .replace(/\*\*(.*?)\*\*/g, '$1')
          .replace(/\*(.*?)\*/g, '$1')
          .replace(/`(.*?)`/g, '$1');
        children.push(
          new Paragraph({
            children: [new TextRun(plain)],
            spacing: { after: 140 },
          })
        );
      }
    }
  }

  const doc = new Document({
    sections: [{ children }],
  });

  return Packer.toBuffer(doc);
};

module.exports = { buildBookDocxBuffer };
