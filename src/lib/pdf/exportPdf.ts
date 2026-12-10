import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';

function wrapTextLine(text: string, maxChars: number): string[] {
  if (text.length <= maxChars) return [text];
  const words = text.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current = `${current} ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

/**
 * Generates a clean A4 PDF client-side using pdf-lib.
 * Nothing is transmitted to any server.
 */
export async function generatePlainTextPdf(
  title: string,
  body: string,
): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const boldFont = await doc.embedFont(StandardFonts.HelveticaBold);

  const pageWidth = 595.28;
  const pageHeight = 841.89;
  const margin = 50;
  const lineHeight = 15;

  let page = doc.addPage([pageWidth, pageHeight]);
  let y = pageHeight - margin;

  page.drawText(title, {
    x: margin,
    y,
    size: 16,
    font: boldFont,
    color: rgb(0.06, 0.09, 0.16),
  });
  y -= 28;

  const rawLines = body.split(/\r?\n/);
  for (const raw of rawLines) {
    const wrapped = raw === '' ? [''] : wrapTextLine(raw, 82);
    for (const line of wrapped) {
      if (y < margin + 20) {
        page = doc.addPage([pageWidth, pageHeight]);
        y = pageHeight - margin;
      }
      if (line !== '') {
        page.drawText(line, {
          x: margin,
          y,
          size: 11,
          font,
          color: rgb(0.12, 0.16, 0.23),
        });
      }
      y -= lineHeight;
    }
  }

  return doc.save();
}
