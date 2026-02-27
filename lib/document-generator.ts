import jsPDF from 'jspdf';
import QRCode from 'qrcode';
import { Document as DocxDocument, Packer, Paragraph, TextRun, Table, TableCell, TableRow, AlignmentType, WidthType } from 'docx';

interface LineItem {
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

interface DocumentData {
  documentNumber: string;
  type: 'QUOTE' | 'INVOICE' | 'CERTIFICATE';
  template: 'CLASSIC' | 'MINIMAL' | 'PREMIUM_GOLD';
  date: Date;
  client: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    address?: string;
  };
  device?: {
    brand: string;
    model: string;
    imei?: string;
    serialNumber?: string;
  };
  lineItems: LineItem[];
  subtotal: number;
  vatRate: number;
  vatAmount: number;
  total: number;
  notes?: string;
  verifyUrl: string;
}

const COMPANY_INFO = {
  name: 'Fixbourg',
  address: 'Impasse de la Colline 3',
  city: '1754 Avry-sur-Matran, Switzerland',
  phone: '+41 79 190 19 78',
  email: 'fixbourg@gmail.com',
  website: 'https://fixbourg.ch',
};

export async function generatePDF(data: DocumentData): Promise<Buffer> {
  const doc = new jsPDF();
  const qrCodeDataUrl = await QRCode.toDataURL(data.verifyUrl);

  let yPos = 20;

  if (data.template === 'PREMIUM_GOLD') {
    doc.setFillColor(255, 215, 0);
    doc.rect(0, 0, 210, 30, 'F');
    doc.setTextColor(0, 0, 0);
  } else if (data.template === 'MINIMAL') {
    doc.setDrawColor(200, 200, 200);
  } else {
    doc.setFillColor(59, 130, 246);
    doc.rect(0, 0, 210, 30, 'F');
    doc.setTextColor(255, 255, 255);
  }

  doc.setFontSize(24);
  doc.setFont('helvetica', 'bold');
  doc.text(COMPANY_INFO.name, 20, yPos);

  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(COMPANY_INFO.address, 20, yPos + 7);
  doc.text(COMPANY_INFO.city, 20, yPos + 12);
  doc.text(`Tel: ${COMPANY_INFO.phone}`, 20, yPos + 17);
  doc.text(`Email: ${COMPANY_INFO.email}`, 20, yPos + 22);

  doc.addImage(qrCodeDataUrl, 'PNG', 160, 10, 30, 30);

  doc.setTextColor(0, 0, 0);
  yPos = 50;

  doc.setFontSize(18);
  doc.setFont('helvetica', 'bold');
  const docTitle = data.type === 'QUOTE' ? 'DEVIS' : data.type === 'INVOICE' ? 'FACTURE' : 'CERTIFICAT DE DOMMAGE TOTAL';
  doc.text(docTitle, 20, yPos);

  yPos += 10;
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(`N°: ${data.documentNumber}`, 20, yPos);
  doc.text(`Date: ${data.date.toLocaleDateString('fr-CH')}`, 20, yPos + 5);

  yPos += 15;
  doc.setFont('helvetica', 'bold');
  doc.text('CLIENT:', 20, yPos);
  doc.setFont('helvetica', 'normal');
  doc.text(`${data.client.firstName} ${data.client.lastName}`, 20, yPos + 5);
  doc.text(data.client.email, 20, yPos + 10);
  doc.text(data.client.phone, 20, yPos + 15);
  if (data.client.address) {
    doc.text(data.client.address, 20, yPos + 20);
    yPos += 5;
  }

  if (data.device) {
    yPos += 25;
    doc.setFont('helvetica', 'bold');
    doc.text('APPAREIL:', 20, yPos);
    doc.setFont('helvetica', 'normal');
    doc.text(`${data.device.brand} ${data.device.model}`, 20, yPos + 5);
    if (data.device.imei) {
      doc.text(`IMEI: ${data.device.imei}`, 20, yPos + 10);
      yPos += 5;
    }
    if (data.device.serialNumber) {
      doc.text(`S/N: ${data.device.serialNumber}`, 20, yPos + 10);
      yPos += 5;
    }
  }

  yPos += 20;
  doc.setFont('helvetica', 'bold');
  doc.text('Description', 20, yPos);
  doc.text('Qté', 120, yPos);
  doc.text('Prix unit.', 140, yPos);
  doc.text('Total', 170, yPos);
  
  doc.setDrawColor(0, 0, 0);
  doc.line(20, yPos + 2, 190, yPos + 2);

  yPos += 8;
  doc.setFont('helvetica', 'normal');
  
  data.lineItems.forEach((item) => {
    doc.text(item.description, 20, yPos);
    doc.text(item.quantity.toString(), 120, yPos);
    doc.text(`CHF ${item.unitPrice.toFixed(2)}`, 140, yPos);
    doc.text(`CHF ${item.total.toFixed(2)}`, 170, yPos);
    yPos += 6;
  });

  yPos += 5;
  doc.line(20, yPos, 190, yPos);
  yPos += 8;

  doc.text('Sous-total:', 140, yPos);
  doc.text(`CHF ${data.subtotal.toFixed(2)}`, 170, yPos);
  yPos += 6;

  doc.text(`TVA (${data.vatRate}%):`, 140, yPos);
  doc.text(`CHF ${data.vatAmount.toFixed(2)}`, 170, yPos);
  yPos += 6;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text('TOTAL:', 140, yPos);
  doc.text(`CHF ${data.total.toFixed(2)}`, 170, yPos);

  if (data.notes) {
    yPos += 15;
    doc.setFontSize(10);
    doc.setFont('helvetica', 'italic');
    doc.text('Notes:', 20, yPos);
    doc.setFont('helvetica', 'normal');
    const splitNotes = doc.splitTextToSize(data.notes, 170);
    doc.text(splitNotes, 20, yPos + 5);
  }

  yPos = 270;
  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(100, 100, 100);
  doc.text(`${COMPANY_INFO.name} - ${COMPANY_INFO.address}, ${COMPANY_INFO.city}`, 105, yPos, { align: 'center' });
  doc.text(`Tel: ${COMPANY_INFO.phone} - Email: ${COMPANY_INFO.email} - Web: ${COMPANY_INFO.website}`, 105, yPos + 4, { align: 'center' });
  doc.text(`Vérifiez ce document sur: ${data.verifyUrl}`, 105, yPos + 8, { align: 'center' });

  return Buffer.from(doc.output('arraybuffer'));
}

export async function generateDOCX(data: DocumentData): Promise<Buffer> {
  const docTitle = data.type === 'QUOTE' ? 'DEVIS' : data.type === 'INVOICE' ? 'FACTURE' : 'CERTIFICAT DE DOMMAGE TOTAL';

  const lineItemRows = data.lineItems.map(item => 
    new TableRow({
      children: [
        new TableCell({ children: [new Paragraph(item.description)] }),
        new TableCell({ children: [new Paragraph(item.quantity.toString())] }),
        new TableCell({ children: [new Paragraph(`CHF ${item.unitPrice.toFixed(2)}`)] }),
        new TableCell({ children: [new Paragraph(`CHF ${item.total.toFixed(2)}`)] }),
      ],
    })
  );

  const doc = new DocxDocument({
    sections: [{
      properties: {},
      children: [
        new Paragraph({
          text: COMPANY_INFO.name,
          heading: 'Heading1',
          alignment: AlignmentType.CENTER,
        }),
        new Paragraph({
          text: `${COMPANY_INFO.address}, ${COMPANY_INFO.city}`,
          alignment: AlignmentType.CENTER,
        }),
        new Paragraph({
          text: `Tel: ${COMPANY_INFO.phone} - Email: ${COMPANY_INFO.email}`,
          alignment: AlignmentType.CENTER,
        }),
        new Paragraph({ text: '' }),
        new Paragraph({
          text: docTitle,
          heading: 'Heading2',
          alignment: AlignmentType.CENTER,
        }),
        new Paragraph({ text: '' }),
        new Paragraph({
          children: [
            new TextRun({ text: `N°: ${data.documentNumber}`, bold: true }),
          ],
        }),
        new Paragraph({
          text: `Date: ${data.date.toLocaleDateString('fr-CH')}`,
        }),
        new Paragraph({ text: '' }),
        new Paragraph({
          children: [
            new TextRun({ text: 'CLIENT:', bold: true }),
          ],
        }),
        new Paragraph({
          text: `${data.client.firstName} ${data.client.lastName}`,
        }),
        new Paragraph({
          text: data.client.email,
        }),
        new Paragraph({
          text: data.client.phone,
        }),
        ...(data.client.address ? [new Paragraph({ text: data.client.address })] : []),
        new Paragraph({ text: '' }),
        ...(data.device ? [
          new Paragraph({
            children: [
              new TextRun({ text: 'APPAREIL:', bold: true }),
            ],
          }),
          new Paragraph({
            text: `${data.device.brand} ${data.device.model}`,
          }),
          ...(data.device.imei ? [new Paragraph({ text: `IMEI: ${data.device.imei}` })] : []),
          ...(data.device.serialNumber ? [new Paragraph({ text: `S/N: ${data.device.serialNumber}` })] : []),
          new Paragraph({ text: '' }),
        ] : []),
        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          rows: [
            new TableRow({
              children: [
                new TableCell({ children: [new Paragraph({ text: 'Description', bold: true })] }),
                new TableCell({ children: [new Paragraph({ text: 'Qté', bold: true })] }),
                new TableCell({ children: [new Paragraph({ text: 'Prix unit.', bold: true })] }),
                new TableCell({ children: [new Paragraph({ text: 'Total', bold: true })] }),
              ],
            }),
            ...lineItemRows,
          ],
        }),
        new Paragraph({ text: '' }),
        new Paragraph({
          text: `Sous-total: CHF ${data.subtotal.toFixed(2)}`,
          alignment: AlignmentType.RIGHT,
        }),
        new Paragraph({
          text: `TVA (${data.vatRate}%): CHF ${data.vatAmount.toFixed(2)}`,
          alignment: AlignmentType.RIGHT,
        }),
        new Paragraph({
          children: [
            new TextRun({ text: `TOTAL: CHF ${data.total.toFixed(2)}`, bold: true, size: 28 }),
          ],
          alignment: AlignmentType.RIGHT,
        }),
        ...(data.notes ? [
          new Paragraph({ text: '' }),
          new Paragraph({
            children: [
              new TextRun({ text: 'Notes: ', bold: true }),
              new TextRun({ text: data.notes }),
            ],
          }),
        ] : []),
        new Paragraph({ text: '' }),
        new Paragraph({ text: '' }),
        new Paragraph({
          text: `Vérifiez ce document sur: ${data.verifyUrl}`,
          alignment: AlignmentType.CENTER,
        }),
      ],
    }],
  });

  return await Packer.toBuffer(doc);
}
