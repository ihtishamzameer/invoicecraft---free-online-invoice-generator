import { jsPDF } from 'jspdf';
import type { PreviewDocumentData } from '../components/invoice/DocumentPreview';
import { calculateDocumentTotals, calculateLineTotal } from './calculations';
import { formatDisplayDate, formatMoney } from './formatters';
import { normalizeTemplate } from './templates';

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return [37, 99, 235];
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  if ([r, g, b].some((n) => Number.isNaN(n))) return [37, 99, 235];
  return [r, g, b];
}

function pdfSafeMoney(amount: number, currency: string): string {
  // Standard PDF Type1 Helvetica lacks ₹ (U+20B9) and some non-Latin glyphs
  return formatMoney(amount, currency).replace(/₹/g, 'INR ');
}

async function resolvePngDataUrl(src: string): Promise<{ dataUrl: string; width: number; height: number } | null> {
  if (!src) return null;
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth || 200;
        canvas.height = img.naturalHeight || 200;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(null);
          return;
        }
        ctx.drawImage(img, 0, 0);
        resolve({
          dataUrl: canvas.toDataURL('image/png'),
          width: canvas.width,
          height: canvas.height,
        });
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export async function downloadDocumentPdf(data: PreviewDocumentData): Promise<string> {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = 210;
  const pageHeight = 297;
  const margin = 14;
  const contentWidth = pageWidth - margin * 2;

  const variant = normalizeTemplate(data.template);
  const accentHex = data.accentColor || '#2563EB';
  const [ar, ag, ab] = hexToRgb(accentHex);

  const headingTitle =
    data.kind === 'quotation' ? 'QUOTATION' : data.kind === 'receipt' ? 'RECEIPT' : 'INVOICE';
  const billLabel =
    data.kind === 'quotation'
      ? 'PREPARED FOR'
      : data.kind === 'receipt'
      ? 'RECEIVED FROM'
      : 'BILL TO';

  const businessName = data.business.name.trim() || 'Your Business Name';
  const clientName = data.client.name.trim() || data.client.company.trim() || 'Client Name';

  let y = margin;

  // Template Top Chrome
  if (variant === 'modern') {
    doc.setFillColor(ar, ag, ab);
    doc.rect(margin, y, contentWidth, 2.5, 'F');
    y += 8;
  } else if (variant === 'classic') {
    doc.setDrawColor(30, 41, 59);
    doc.setLineWidth(0.5);
    doc.rect(8, 8, pageWidth - 16, pageHeight - 16);
    y = 15;
  } else if (variant === 'executive') {
    doc.setFillColor(ar, ag, ab);
    doc.rect(0, 0, 6, pageHeight, 'F');
    y = 16;
  }

  // Professional dark header banner
  const logoResult = data.business.logo ? await resolvePngDataUrl(data.business.logo) : null;

  if (variant === 'professional') {
    const headerHeight = 36;
    doc.setFillColor(15, 23, 42);
    doc.rect(0, 0, pageWidth, headerHeight, 'F');

    let leftX = margin;
    if (logoResult) {
      const maxH = 14;
      const ratio = logoResult.width / logoResult.height;
      const drawW = Math.min(34, maxH * ratio);
      const drawH = drawW / ratio;
      doc.addImage(logoResult.dataUrl, 'PNG', leftX, 10, drawW, drawH);
      leftX += drawW + 4;
    }

    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    doc.text(businessName, leftX, 16);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(203, 213, 225);
    const subLines = [data.business.email, data.business.phone, data.business.website].filter(Boolean);
    if (subLines.length > 0) {
      doc.text(subLines.join('  ·  '), leftX, 22);
    }
    if (data.business.taxId) {
      doc.text(`Tax ID: ${data.business.taxId}`, leftX, 27);
    }

    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(20);
    doc.text(headingTitle, pageWidth - margin, 17, { align: 'right' });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(203, 213, 225);
    doc.text(data.documentNumber || '—', pageWidth - margin, 24, { align: 'right' });

    y = headerHeight + 10;
    if (data.business.address) {
      doc.setTextColor(71, 85, 105);
      doc.setFontSize(8.5);
      const addrLines = doc.splitTextToSize(data.business.address, 85);
      doc.text(addrLines, margin, y);
      y += addrLines.length * 4 + 4;
    }
  } else {
    // Standard Header (Simple, Modern, Classic, Executive)
    const startY = y;
    let leftX = margin;

    if (logoResult) {
      const maxH = 15;
      const ratio = logoResult.width / logoResult.height;
      const drawW = Math.min(36, maxH * ratio);
      const drawH = drawW / ratio;
      doc.addImage(logoResult.dataUrl, 'PNG', leftX, y, drawW, drawH);
      leftX += drawW + 4;
    }

    doc.setTextColor(15, 23, 42);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    doc.text(businessName, leftX, y + 5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(71, 85, 105);

    let leftY = y + 10;
    const bizMeta = [
      ...(data.business.address ? doc.splitTextToSize(data.business.address, 80) : []),
      data.business.email,
      data.business.phone,
      data.business.website,
      data.business.taxId ? `Tax ID: ${data.business.taxId}` : '',
    ].filter(Boolean);

    bizMeta.forEach((line: string) => {
      doc.text(line, leftX, leftY);
      leftY += 4;
    });

    // Right side Title & Number
    if (variant === 'modern' || variant === 'executive') {
      doc.setTextColor(ar, ag, ab);
    } else {
      doc.setTextColor(15, 23, 42);
    }
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(20);
    doc.text(headingTitle, pageWidth - margin, startY + 6, { align: 'right' });

    doc.setTextColor(30, 41, 59);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.text(data.documentNumber || '—', pageWidth - margin, startY + 12, { align: 'right' });

    let rightY = startY + 17;
    if (data.statusLabel) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(100, 116, 139);
      doc.text(`STATUS: ${data.statusLabel.toUpperCase()}`, pageWidth - margin, rightY, {
        align: 'right',
      });
      rightY += 5;
    }

    y = Math.max(leftY, rightY, startY + 18) + 4;
    if (variant === 'simple' || variant === 'classic') {
      doc.setDrawColor(226, 232, 240);
      doc.setLineWidth(0.4);
      doc.line(margin, y, pageWidth - margin, y);
      y += 7;
    } else {
      y += 3;
    }
  }

  // Client & Dates Block
  const blockStartY = y;
  if (variant === 'modern') {
    doc.setFillColor(248, 250, 252);
    doc.roundedRect(margin, y - 3, contentWidth, 32, 2, 2, 'F');
  }

  const innerPad = variant === 'modern' ? 4 : 0;
  let clientY = y + 2;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(148, 163, 184);
  doc.text(billLabel, margin + innerPad, clientY);
  clientY += 4.5;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(15, 23, 42);
  doc.text(clientName, margin + innerPad, clientY);
  clientY += 4.5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(71, 85, 105);

  if (data.client.company && data.client.name) {
    doc.text(data.client.company, margin + innerPad, clientY);
    clientY += 4;
  }
  const clientMeta = [
    ...(data.client.address ? doc.splitTextToSize(data.client.address, 82) : []),
    data.client.email,
    data.client.phone,
  ].filter(Boolean);

  clientMeta.forEach((line: string) => {
    doc.text(line, margin + innerPad, clientY);
    clientY += 4;
  });

  // Right Metadata Dates
  let metaY = blockStartY + 2;
  const metaRows: [string, string][] = [
    [`${data.primaryDateLabel}:`, formatDisplayDate(data.primaryDate)],
    ...(data.secondaryDateLabel && data.secondaryDate
      ? ([[`${data.secondaryDateLabel}:`, formatDisplayDate(data.secondaryDate)]] as [string, string][])
      : []),
    ...(data.paymentMethod ? ([['Payment Method:', data.paymentMethod]] as [string, string][]) : []),
    ...(data.referenceNumber ? ([['Reference:', data.referenceNumber]] as [string, string][]) : []),
    ['Currency:', data.currency],
  ];

  metaRows.forEach(([label, val]) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(100, 116, 139);
    doc.text(label, pageWidth - margin - innerPad - 32, metaY, { align: 'right' });

    doc.setFont('helvetica', 'bold');
    doc.setTextColor(15, 23, 42);
    doc.text(val, pageWidth - margin - innerPad, metaY, { align: 'right' });
    metaY += 5;
  });

  y = Math.max(clientY, metaY, blockStartY + (variant === 'modern' ? 32 : 20)) + 6;

  // Table Header Renderer
  const drawTableHeader = (topY: number) => {
    if (variant === 'modern' || variant === 'executive') {
      doc.setFillColor(ar, ag, ab);
      doc.rect(margin, topY, contentWidth, 8, 'F');
      doc.setTextColor(255, 255, 255);
    } else if (variant === 'professional' || variant === 'classic') {
      doc.setFillColor(15, 23, 42);
      doc.rect(margin, topY, contentWidth, 8, 'F');
      doc.setTextColor(255, 255, 255);
    } else {
      doc.setDrawColor(15, 23, 42);
      doc.setLineWidth(0.5);
      doc.line(margin, topY + 7.5, pageWidth - margin, topY + 7.5);
      doc.setTextColor(15, 23, 42);
    }

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.text('Description', margin + 3, topY + 5.3);
    doc.text('Qty', margin + contentWidth - 62, topY + 5.3, { align: 'right' });
    doc.text('Unit Price', margin + contentWidth - 33, topY + 5.3, { align: 'right' });
    doc.text('Amount', pageWidth - margin - 3, topY + 5.3, { align: 'right' });

    return topY + 9;
  };

  y = drawTableHeader(y);

  const ensureSpace = (needed: number, redrawTableHeader = false) => {
    if (y + needed > pageHeight - 18) {
      doc.addPage();
      if (variant === 'classic') {
        doc.setDrawColor(30, 41, 59);
        doc.setLineWidth(0.5);
        doc.rect(8, 8, pageWidth - 16, pageHeight - 16);
      } else if (variant === 'executive') {
        doc.setFillColor(ar, ag, ab);
        doc.rect(0, 0, 6, pageHeight, 'F');
      }
      y = 16;
      if (redrawTableHeader) {
        y = drawTableHeader(y);
      }
    }
  };

  // Line Items
  if (data.items.length === 0) {
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(9);
    doc.setTextColor(148, 163, 184);
    doc.text('No line items added', pageWidth / 2, y + 6, { align: 'center' });
    y += 12;
  } else {
    data.items.forEach((item, index) => {
      const desc = item.description.trim() || 'Item description';
      const descLines = doc.splitTextToSize(desc, contentWidth - 76);
      const rowHeight = Math.max(8, descLines.length * 4.5 + 4);

      ensureSpace(rowHeight + 2, true);

      if ((variant === 'modern' || variant === 'executive') && index % 2 === 1) {
        doc.setFillColor(248, 250, 252);
        doc.rect(margin, y - 0.5, contentWidth, rowHeight, 'F');
      }

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(30, 41, 59);
      doc.text(descLines, margin + 3, y + 4.5);

      doc.text(String(item.quantity), margin + contentWidth - 62, y + 4.5, { align: 'right' });
      doc.text(pdfSafeMoney(item.unitPrice, data.currency), margin + contentWidth - 33, y + 4.5, {
        align: 'right',
      });

      doc.setFont('helvetica', 'bold');
      doc.setTextColor(15, 23, 42);
      doc.text(
        pdfSafeMoney(calculateLineTotal(item), data.currency),
        pageWidth - margin - 3,
        y + 4.5,
        { align: 'right' }
      );

      doc.setDrawColor(226, 232, 240);
      doc.setLineWidth(0.25);
      doc.line(margin, y + rowHeight - 0.5, pageWidth - margin, y + rowHeight - 0.5);

      y += rowHeight;
    });
  }

  // Totals Section
  const totals = calculateDocumentTotals(
    data.items,
    data.taxRate,
    data.discountType,
    data.discountValue
  );

  ensureSpace(45);
  y += 6;

  const summaryX = pageWidth - margin - 72;
  const drawSummaryRow = (label: string, value: string, bold = false, accent = false) => {
    doc.setFont('helvetica', bold ? 'bold' : 'normal');
    doc.setFontSize(bold ? 10.5 : 9);
    if (accent) {
      doc.setTextColor(ar, ag, ab);
    } else {
      doc.setTextColor(bold ? 15 : 71, bold ? 23 : 85, bold ? 42 : 105);
    }
    doc.text(label, summaryX, y);
    doc.text(value, pageWidth - margin - 2, y, { align: 'right' });
    y += bold ? 7 : 5.5;
  };

  drawSummaryRow('Subtotal', pdfSafeMoney(totals.subtotal, data.currency));

  if (totals.discountAmount > 0) {
    const discLabel =
      data.discountType === 'percentage' ? `Discount (${data.discountValue}%)` : 'Discount (Fixed)';
    drawSummaryRow(discLabel, `-${pdfSafeMoney(totals.discountAmount, data.currency)}`);
  }

  if (data.taxRate > 0) {
    drawSummaryRow(`Tax (${data.taxRate}%)`, pdfSafeMoney(totals.taxAmount, data.currency));
  }

  doc.setDrawColor(variant === 'modern' || variant === 'executive' ? ar : 15, variant === 'modern' || variant === 'executive' ? ag : 23, variant === 'modern' || variant === 'executive' ? ab : 42);
  doc.setLineWidth(0.5);
  doc.line(summaryX, y - 2, pageWidth - margin, y - 2);
  y += 3;

  drawSummaryRow(
    'Total',
    pdfSafeMoney(totals.total, data.currency),
    true,
    variant === 'modern' || variant === 'executive'
  );

  if (data.kind === 'receipt' && typeof data.amountPaid === 'number') {
    const balanceDue = Math.max(0, totals.total - data.amountPaid);
    drawSummaryRow('Amount Paid', pdfSafeMoney(data.amountPaid, data.currency), true);
    drawSummaryRow('Balance Remaining', pdfSafeMoney(balanceDue, data.currency));
  }

  // Footer Notes / Instructions / Terms
  const extraBlocks = [
    data.paymentInstructions ? { title: 'Payment Instructions', body: data.paymentInstructions } : null,
    data.notes ? { title: 'Notes', body: data.notes } : null,
    data.terms ? { title: 'Terms & Conditions', body: data.terms } : null,
  ].filter(Boolean) as { title: string; body: string }[];

  if (extraBlocks.length > 0) {
    y += 6;
    ensureSpace(22);
    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.3);
    doc.line(margin, y, pageWidth - margin, y);
    y += 6;

    extraBlocks.forEach((blk) => {
      const wrapped = doc.splitTextToSize(blk.body, contentWidth);
      ensureSpace(wrapped.length * 4 + 10);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.setTextColor(30, 41, 59);
      doc.text(blk.title, margin, y);
      y += 4.5;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(71, 85, 105);
      doc.text(wrapped, margin, y);
      y += wrapped.length * 4 + 4;
    });
  }

  const baseName = (data.documentNumber || headingTitle).replace(/[^a-zA-Z0-9_-]+/g, '-');
  const filename = `${baseName}.pdf`;
  doc.save(filename);
  return filename;
}
