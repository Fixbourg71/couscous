import { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, AlignmentType, BorderStyle } from 'docx';
import { formatCurrency, formatDate } from '@/lib/utils';

const COMPANY = {
  name: 'Fixbourg',
  address: 'Impasse de la Colline 3',
  city: '1754 Avry-sur-Matran',
  country: 'Switzerland',
  phone: '+41 79 190 19 78',
  email: 'fixbourg@gmail.com',
  website: 'https://fixbourg.ch',
};

interface DocumentData {
  documentNumber: string;
  type: string;
  issueDate: Date;
  client: {
    firstName: string;
    lastName: string;
    email: string;
    phone?: string;
    address?: string;
    city?: string;
    postalCode?: string;
  };
  device?: {
    category: string;
    brand: string;
    model: string;
    imeiSerial?: string;
  };
  lineItems: Array<{
    description: string;
    quantity: number;
    unitPrice: number;
    total: number;
  }>;
  subtotal: number;
  vatRate: number;
  vatAmount: number;
  total: number;
  notes?: string;
  terms?: string;
}

export async function generateDOCXDocument(data: DocumentData): Promise<Buffer> {
  const doc = new Document({
    sections: [
      {
        properties: {},
        children: [
          // Company Header
          new Paragraph({
            children: [
              new TextRun({
                text: COMPANY.name,
                bold: true,
                size: 32,
              }),
            ],
            spacing: { after: 200 },
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: `${COMPANY.address} • ${COMPANY.city} • ${COMPANY.country}`,
                size: 20,
              }),
            ],
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: `Tel: ${COMPANY.phone} • Email: ${COMPANY.email} • ${COMPANY.website}`,
                size: 20,
              }),
            ],
            spacing: { after: 400 },
            border: {
              bottom: {
                color: '000000',
                space: 1,
                style: BorderStyle.SINGLE,
                size: 6,
              },
            },
          }),

          // Document Title
          new Paragraph({
            children: [
              new TextRun({
                text: getDocumentTitle(data.type),
                bold: true,
                size: 28,
              }),
            ],
            spacing: { before: 400, after: 300 },
          }),

          // Document Number and Date
          new Paragraph({
            children: [
              new TextRun({
                text: `Document: ${data.documentNumber}`,
                bold: true,
              }),
            ],
            spacing: { after: 100 },
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: `Date: ${formatDate(data.issueDate)}`,
              }),
            ],
            spacing: { after: 300 },
          }),

          // Client Info
          new Paragraph({
            children: [
              new TextRun({
                text: 'CLIENT',
                bold: true,
                size: 22,
              }),
            ],
            spacing: { after: 100 },
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: `${data.client.firstName} ${data.client.lastName}`,
              }),
            ],
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: data.client.email,
              }),
            ],
          }),
          ...(data.client.phone
            ? [
                new Paragraph({
                  children: [
                    new TextRun({
                      text: data.client.phone,
                    }),
                  ],
                }),
              ]
            : []),
          ...(data.client.address
            ? [
                new Paragraph({
                  children: [
                    new TextRun({
                      text: `${data.client.address}, ${data.client.postalCode} ${data.client.city}`,
                    }),
                  ],
                  spacing: { after: 300 },
                }),
              ]
            : []),

          // Device Info
          ...(data.device
            ? [
                new Paragraph({
                  children: [
                    new TextRun({
                      text: 'APPAREIL / DEVICE',
                      bold: true,
                      size: 22,
                    }),
                  ],
                  spacing: { before: 300, after: 100 },
                }),
                new Paragraph({
                  children: [
                    new TextRun({
                      text: `${data.device.brand} ${data.device.model} (${data.device.category})`,
                    }),
                  ],
                }),
                ...(data.device.imeiSerial
                  ? [
                      new Paragraph({
                        children: [
                          new TextRun({
                            text: `IMEI/Serial: ${data.device.imeiSerial}`,
                          }),
                        ],
                        spacing: { after: 300 },
                      }),
                    ]
                  : []),
              ]
            : []),

          // Line Items Table
          new Paragraph({
            children: [
              new TextRun({
                text: 'DÉTAILS',
                bold: true,
                size: 22,
              }),
            ],
            spacing: { before: 300, after: 200 },
          }),
          new Table({
            width: {
              size: 100,
              type: WidthType.PERCENTAGE,
            },
            rows: [
              // Header Row
              new TableRow({
                children: [
                  new TableCell({
                    children: [
                      new Paragraph({
                        children: [new TextRun({ text: 'Description', bold: true })],
                      }),
                    ],
                    width: { size: 50, type: WidthType.PERCENTAGE },
                  }),
                  new TableCell({
                    children: [
                      new Paragraph({
                        children: [new TextRun({ text: 'Qté', bold: true })],
                        alignment: AlignmentType.RIGHT,
                      }),
                    ],
                    width: { size: 15, type: WidthType.PERCENTAGE },
                  }),
                  new TableCell({
                    children: [
                      new Paragraph({
                        children: [new TextRun({ text: 'Prix unit.', bold: true })],
                        alignment: AlignmentType.RIGHT,
                      }),
                    ],
                    width: { size: 15, type: WidthType.PERCENTAGE },
                  }),
                  new TableCell({
                    children: [
                      new Paragraph({
                        children: [new TextRun({ text: 'Total', bold: true })],
                        alignment: AlignmentType.RIGHT,
                      }),
                    ],
                    width: { size: 20, type: WidthType.PERCENTAGE },
                  }),
                ],
              }),
              // Data Rows
              ...data.lineItems.map(
                (item) =>
                  new TableRow({
                    children: [
                      new TableCell({
                        children: [new Paragraph({ text: item.description })],
                      }),
                      new TableCell({
                        children: [
                          new Paragraph({
                            text: item.quantity.toString(),
                            alignment: AlignmentType.RIGHT,
                          }),
                        ],
                      }),
                      new TableCell({
                        children: [
                          new Paragraph({
                            text: formatCurrency(item.unitPrice),
                            alignment: AlignmentType.RIGHT,
                          }),
                        ],
                      }),
                      new TableCell({
                        children: [
                          new Paragraph({
                            text: formatCurrency(item.total),
                            alignment: AlignmentType.RIGHT,
                          }),
                        ],
                      }),
                    ],
                  })
              ),
            ],
          }),

          // Totals
          new Paragraph({
            children: [
              new TextRun({
                text: `Sous-total: ${formatCurrency(data.subtotal)}`,
              }),
            ],
            alignment: AlignmentType.RIGHT,
            spacing: { before: 300, after: 100 },
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: `TVA (${data.vatRate}%): ${formatCurrency(data.vatAmount)}`,
              }),
            ],
            alignment: AlignmentType.RIGHT,
            spacing: { after: 100 },
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: `TOTAL: ${formatCurrency(data.total)}`,
                bold: true,
                size: 28,
              }),
            ],
            alignment: AlignmentType.RIGHT,
            spacing: { after: 400 },
          }),

          // Notes
          ...(data.notes
            ? [
                new Paragraph({
                  children: [
                    new TextRun({
                      text: 'NOTES',
                      bold: true,
                    }),
                  ],
                  spacing: { before: 300, after: 100 },
                }),
                new Paragraph({
                  children: [
                    new TextRun({
                      text: data.notes,
                    }),
                  ],
                  spacing: { after: 300 },
                }),
              ]
            : []),

          // Terms
          ...(data.terms
            ? [
                new Paragraph({
                  children: [
                    new TextRun({
                      text: 'CONDITIONS',
                      bold: true,
                    }),
                  ],
                  spacing: { before: 300, after: 100 },
                }),
                new Paragraph({
                  children: [
                    new TextRun({
                      text: data.terms,
                    }),
                  ],
                }),
              ]
            : []),
        ],
      },
    ],
  });

  return await Packer.toBuffer(doc);
}

function getDocumentTitle(type: string): string {
  switch (type) {
    case 'QUOTE':
      return 'DEVIS / QUOTE';
    case 'INVOICE':
      return 'FACTURE / INVOICE';
    case 'TOTAL_LOSS_CERTIFICATE':
      return 'CERTIFICAT DE DOMMAGE TOTAL';
    case 'REPAIR_CERTIFICATE':
      return 'ATTESTATION DE RÉPARATION';
    case 'DATA_RECOVERY_CERTIFICATE':
      return 'ATTESTATION DE RÉCUPÉRATION DE DONNÉES';
    default:
      return 'DOCUMENT';
  }
}
