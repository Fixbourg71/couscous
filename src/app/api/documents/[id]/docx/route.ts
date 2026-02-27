import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db";
import { COMPANY_INFO, formatCurrency, formatDate } from "@/lib/utils";
import {
  Document as DocxDocument,
  Packer,
  Paragraph,
  TextRun,
  Table,
  TableRow,
  TableCell,
  WidthType,
  AlignmentType,
  BorderStyle,
} from "docx";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const document = await prisma.document.findUnique({
      where: { id },
      include: {
        client: true,
        lineItems: { orderBy: { sortOrder: "asc" } },
      },
    });

    if (!document) {
      return NextResponse.json({ error: "Document not found" }, { status: 404 });
    }

    const typeLabels: Record<string, string> = {
      QUOTE: "Devis",
      INVOICE: "Facture",
      TOTAL_LOSS_CERTIFICATE: "Certificat de dommage total",
      REPAIR_CERTIFICATE: "Attestation de réparation",
      DATA_RECOVERY_CERTIFICATE: "Attestation de récupération de données",
      DEVICE_CONDITION_REPORT: "Rapport d'état de l'appareil",
    };

    const noBorder = {
      top: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
      bottom: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
      left: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
      right: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
    };

    const docx = new DocxDocument({
      sections: [
        {
          properties: {
            page: {
              margin: { top: 1000, right: 1000, bottom: 1000, left: 1000 },
            },
          },
          children: [
            // Company Header
            new Paragraph({
              alignment: AlignmentType.LEFT,
              children: [
                new TextRun({ text: COMPANY_INFO.name, bold: true, size: 32, font: "Helvetica" }),
              ],
            }),
            new Paragraph({
              children: [
                new TextRun({ text: COMPANY_INFO.fullAddress, size: 18, color: "666666" }),
              ],
            }),
            new Paragraph({
              children: [
                new TextRun({
                  text: `${COMPANY_INFO.phone} | ${COMPANY_INFO.email} | ${COMPANY_INFO.website}`,
                  size: 18,
                  color: "666666",
                }),
              ],
            }),
            new Paragraph({ children: [] }),

            // Document Title
            new Paragraph({
              alignment: AlignmentType.LEFT,
              children: [
                new TextRun({
                  text: `${typeLabels[document.type] || document.type} ${document.documentNumber}`,
                  bold: true,
                  size: 28,
                }),
              ],
            }),
            new Paragraph({
              children: [
                new TextRun({ text: `Date: ${formatDate(document.issueDate)}`, size: 20 }),
              ],
            }),
            new Paragraph({ children: [] }),

            // Client Info
            new Paragraph({
              children: [
                new TextRun({ text: "Client:", bold: true, size: 22 }),
              ],
            }),
            new Paragraph({
              children: [
                new TextRun({
                  text: `${document.client.firstName} ${document.client.lastName}`,
                  size: 20,
                }),
              ],
            }),
            new Paragraph({
              children: [
                new TextRun({ text: document.client.email, size: 20, color: "666666" }),
              ],
            }),
            new Paragraph({ children: [] }),

            // Device Info
            ...(document.deviceModel
              ? [
                  new Paragraph({
                    children: [
                      new TextRun({ text: "Appareil:", bold: true, size: 22 }),
                    ],
                  }),
                  new Paragraph({
                    children: [
                      new TextRun({ text: `Modèle: ${document.deviceModel}`, size: 20 }),
                    ],
                  }),
                  ...(document.deviceImei
                    ? [
                        new Paragraph({
                          children: [
                            new TextRun({ text: `IMEI: ${document.deviceImei}`, size: 20 }),
                          ],
                        }),
                      ]
                    : []),
                  ...(document.deviceSerial
                    ? [
                        new Paragraph({
                          children: [
                            new TextRun({ text: `S/N: ${document.deviceSerial}`, size: 20 }),
                          ],
                        }),
                      ]
                    : []),
                  new Paragraph({ children: [] }),
                ]
              : []),

            // Line Items Table
            ...(document.lineItems.length > 0
              ? [
                  new Table({
                    width: { size: 100, type: WidthType.PERCENTAGE },
                    rows: [
                      new TableRow({
                        children: [
                          new TableCell({
                            borders: noBorder,
                            width: { size: 50, type: WidthType.PERCENTAGE },
                            children: [
                              new Paragraph({
                                children: [
                                  new TextRun({ text: "Description", bold: true, size: 20 }),
                                ],
                              }),
                            ],
                          }),
                          new TableCell({
                            borders: noBorder,
                            children: [
                              new Paragraph({
                                alignment: AlignmentType.RIGHT,
                                children: [
                                  new TextRun({ text: "Qté", bold: true, size: 20 }),
                                ],
                              }),
                            ],
                          }),
                          new TableCell({
                            borders: noBorder,
                            children: [
                              new Paragraph({
                                alignment: AlignmentType.RIGHT,
                                children: [
                                  new TextRun({ text: "Prix unit.", bold: true, size: 20 }),
                                ],
                              }),
                            ],
                          }),
                          new TableCell({
                            borders: noBorder,
                            children: [
                              new Paragraph({
                                alignment: AlignmentType.RIGHT,
                                children: [
                                  new TextRun({ text: "Total", bold: true, size: 20 }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                      ...document.lineItems.map(
                        (item) =>
                          new TableRow({
                            children: [
                              new TableCell({
                                borders: noBorder,
                                children: [
                                  new Paragraph({
                                    children: [
                                      new TextRun({ text: item.description, size: 20 }),
                                    ],
                                  }),
                                ],
                              }),
                              new TableCell({
                                borders: noBorder,
                                children: [
                                  new Paragraph({
                                    alignment: AlignmentType.RIGHT,
                                    children: [
                                      new TextRun({ text: String(item.quantity), size: 20 }),
                                    ],
                                  }),
                                ],
                              }),
                              new TableCell({
                                borders: noBorder,
                                children: [
                                  new Paragraph({
                                    alignment: AlignmentType.RIGHT,
                                    children: [
                                      new TextRun({
                                        text: formatCurrency(item.unitPrice),
                                        size: 20,
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              new TableCell({
                                borders: noBorder,
                                children: [
                                  new Paragraph({
                                    alignment: AlignmentType.RIGHT,
                                    children: [
                                      new TextRun({
                                        text: formatCurrency(item.total),
                                        size: 20,
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          })
                      ),
                    ],
                  }),
                ]
              : []),

            new Paragraph({ children: [] }),

            // Totals
            new Paragraph({
              alignment: AlignmentType.RIGHT,
              children: [
                new TextRun({
                  text: `Sous-total: ${formatCurrency(document.subtotal)}`,
                  size: 20,
                }),
              ],
            }),
            new Paragraph({
              alignment: AlignmentType.RIGHT,
              children: [
                new TextRun({
                  text: `TVA (${document.vatRate}%): ${formatCurrency(document.vatAmount)}`,
                  size: 20,
                }),
              ],
            }),
            new Paragraph({
              alignment: AlignmentType.RIGHT,
              children: [
                new TextRun({
                  text: `Total: ${formatCurrency(document.total)}`,
                  bold: true,
                  size: 24,
                }),
              ],
            }),
            new Paragraph({ children: [] }),
            new Paragraph({ children: [] }),

            // Signature
            new Paragraph({
              children: [
                new TextRun({ text: "Signature:", size: 20 }),
              ],
            }),
            new Paragraph({ children: [] }),
            new Paragraph({
              children: [
                new TextRun({ text: "____________________________", size: 20, color: "999999" }),
              ],
            }),
            new Paragraph({ children: [] }),

            // Footer
            new Paragraph({
              alignment: AlignmentType.CENTER,
              children: [
                new TextRun({
                  text: `${COMPANY_INFO.name} — ${COMPANY_INFO.fullAddress} — ${COMPANY_INFO.phone} — ${COMPANY_INFO.email}`,
                  size: 16,
                  color: "999999",
                }),
              ],
            }),
          ],
        },
      ],
    });

    const buffer = await Packer.toBuffer(docx);

    return new NextResponse(buffer, {
      headers: {
        "Content-Type":
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "Content-Disposition": `attachment; filename="${document.documentNumber}.docx"`,
      },
    });
  } catch (error) {
    console.error("DOCX generation error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
