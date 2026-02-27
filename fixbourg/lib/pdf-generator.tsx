import React from 'react';
import { Document, Page, Text, View, StyleSheet, Image } from '@react-pdf/renderer';
import QRCode from 'qrcode';

// Company Info
const COMPANY = {
  name: 'Fixbourg',
  address: 'Impasse de la Colline 3',
  city: '1754 Avry-sur-Matran',
  country: 'Switzerland',
  phone: '+41 79 190 19 78',
  email: 'fixbourg@gmail.com',
  website: 'https://fixbourg.ch',
};

// Theme Styles
const createStyles = (theme: 'CLASSIC_CORPORATE' | 'MODERN_MINIMAL' | 'PREMIUM_GOLD') => {
  const baseColors = {
    CLASSIC_CORPORATE: { primary: '#1e3a8a', secondary: '#3b82f6', accent: '#60a5fa' },
    MODERN_MINIMAL: { primary: '#0f172a', secondary: '#475569', accent: '#94a3b8' },
    PREMIUM_GOLD: { primary: '#78350f', secondary: '#ca8a04', accent: '#fbbf24' },
  };

  const colors = baseColors[theme];

  return StyleSheet.create({
    page: {
      padding: 40,
      fontSize: 10,
      fontFamily: 'Helvetica',
      backgroundColor: '#ffffff',
    },
    header: {
      marginBottom: 30,
      borderBottom: `2px solid ${colors.primary}`,
      paddingBottom: 15,
    },
    companyName: {
      fontSize: 24,
      fontWeight: 'bold',
      color: colors.primary,
      marginBottom: 5,
    },
    companyInfo: {
      fontSize: 9,
      color: colors.secondary,
      lineHeight: 1.4,
    },
    documentTitle: {
      fontSize: 20,
      fontWeight: 'bold',
      color: colors.primary,
      marginTop: 20,
      marginBottom: 10,
    },
    documentNumber: {
      fontSize: 11,
      color: colors.secondary,
      marginBottom: 5,
    },
    section: {
      marginTop: 20,
      marginBottom: 15,
    },
    sectionTitle: {
      fontSize: 12,
      fontWeight: 'bold',
      color: colors.primary,
      marginBottom: 8,
      borderBottom: `1px solid ${colors.accent}`,
      paddingBottom: 4,
    },
    row: {
      flexDirection: 'row',
      marginBottom: 15,
    },
    column: {
      flex: 1,
    },
    label: {
      fontSize: 9,
      color: colors.secondary,
      marginBottom: 3,
    },
    value: {
      fontSize: 10,
      color: '#000000',
      fontWeight: 'bold',
    },
    table: {
      marginTop: 15,
      marginBottom: 15,
    },
    tableHeader: {
      flexDirection: 'row',
      backgroundColor: colors.primary,
      padding: 8,
      color: '#ffffff',
      fontWeight: 'bold',
      fontSize: 9,
    },
    tableRow: {
      flexDirection: 'row',
      borderBottom: `1px solid ${colors.accent}`,
      padding: 8,
      fontSize: 9,
    },
    tableRowAlt: {
      flexDirection: 'row',
      borderBottom: `1px solid ${colors.accent}`,
      padding: 8,
      fontSize: 9,
      backgroundColor: '#f9fafb',
    },
    tableCol1: { width: '50%' },
    tableCol2: { width: '15%', textAlign: 'right' },
    tableCol3: { width: '15%', textAlign: 'right' },
    tableCol4: { width: '20%', textAlign: 'right' },
    totalsSection: {
      marginTop: 20,
      marginLeft: 'auto',
      width: '40%',
    },
    totalRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      padding: 6,
      fontSize: 10,
    },
    totalRowBold: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      padding: 8,
      fontSize: 12,
      fontWeight: 'bold',
      backgroundColor: colors.primary,
      color: '#ffffff',
      marginTop: 5,
    },
    footer: {
      position: 'absolute',
      bottom: 30,
      left: 40,
      right: 40,
      borderTop: `1px solid ${colors.accent}`,
      paddingTop: 10,
      fontSize: 8,
      color: colors.secondary,
      textAlign: 'center',
    },
    qrCode: {
      width: 80,
      height: 80,
      marginTop: 10,
    },
    notes: {
      marginTop: 20,
      padding: 10,
      backgroundColor: '#f9fafb',
      borderLeft: `3px solid ${colors.accent}`,
      fontSize: 9,
      lineHeight: 1.4,
    },
  });
};

interface LineItem {
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

interface DocumentData {
  documentNumber: string;
  type: string;
  issueDate: Date;
  dueDate?: Date;
  client: {
    firstName: string;
    lastName: string;
    email: string;
    phone?: string;
    address?: string;
    city?: string;
    postalCode?: string;
  };
  ticket?: {
    ticketNumber: string;
    deviceBrand: string;
    deviceModel: string;
    imei?: string;
    serialNumber?: string;
  };
  lineItems: LineItem[];
  subtotal: number;
  vatRate: number;
  vatAmount: number;
  total: number;
  depositAmount?: number;
  notes?: string;
  terms?: string;
  warrantyText?: string;
  verificationCode: string;
  theme: 'CLASSIC_CORPORATE' | 'MODERN_MINIMAL' | 'PREMIUM_GOLD';
}

export async function generateDocumentPDF(data: DocumentData): Promise<Blob> {
  const styles = createStyles(data.theme);
  
  // Generate QR code
  const qrCodeDataUrl = await QRCode.toDataURL(
    `${process.env.NEXT_PUBLIC_APP_URL}/verify/${data.verificationCode}`,
    { width: 200, margin: 1 }
  );

  const documentTypeLabels: Record<string, string> = {
    QUOTE: 'Devis',
    INVOICE: 'Facture',
    TOTAL_LOSS_CERTIFICATE: 'Certificat de Dommage Total',
    REPAIR_CERTIFICATE: 'Attestation de Réparation',
    DATA_RECOVERY_CERTIFICATE: 'Attestation de Récupération de Données',
    CONDITION_REPORT: 'Rapport d\'État',
  };

  const PDFDocument = (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.companyName}>{COMPANY.name}</Text>
          <Text style={styles.companyInfo}>{COMPANY.address}</Text>
          <Text style={styles.companyInfo}>{COMPANY.city}, {COMPANY.country}</Text>
          <Text style={styles.companyInfo}>Tél: {COMPANY.phone}</Text>
          <Text style={styles.companyInfo}>Email: {COMPANY.email}</Text>
          <Text style={styles.companyInfo}>Web: {COMPANY.website}</Text>
        </View>

        {/* Document Title */}
        <Text style={styles.documentTitle}>{documentTypeLabels[data.type]}</Text>
        <Text style={styles.documentNumber}>N° {data.documentNumber}</Text>
        <Text style={styles.documentNumber}>
          Date: {new Date(data.issueDate).toLocaleDateString('fr-CH')}
        </Text>
        {data.dueDate && (
          <Text style={styles.documentNumber}>
            Échéance: {new Date(data.dueDate).toLocaleDateString('fr-CH')}
          </Text>
        )}

        {/* Client Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Client</Text>
          <View style={styles.row}>
            <View style={styles.column}>
              <Text style={styles.label}>Nom</Text>
              <Text style={styles.value}>
                {data.client.firstName} {data.client.lastName}
              </Text>
            </View>
            <View style={styles.column}>
              <Text style={styles.label}>Email</Text>
              <Text style={styles.value}>{data.client.email}</Text>
            </View>
          </View>
          {data.client.phone && (
            <View style={styles.row}>
              <View style={styles.column}>
                <Text style={styles.label}>Téléphone</Text>
                <Text style={styles.value}>{data.client.phone}</Text>
              </View>
              {data.client.address && (
                <View style={styles.column}>
                  <Text style={styles.label}>Adresse</Text>
                  <Text style={styles.value}>
                    {data.client.address}, {data.client.postalCode} {data.client.city}
                  </Text>
                </View>
              )}
            </View>
          )}
        </View>

        {/* Device Info */}
        {data.ticket && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Appareil</Text>
            <View style={styles.row}>
              <View style={styles.column}>
                <Text style={styles.label}>Ticket</Text>
                <Text style={styles.value}>{data.ticket.ticketNumber}</Text>
              </View>
              <View style={styles.column}>
                <Text style={styles.label}>Modèle</Text>
                <Text style={styles.value}>
                  {data.ticket.deviceBrand} {data.ticket.deviceModel}
                </Text>
              </View>
            </View>
            {(data.ticket.imei || data.ticket.serialNumber) && (
              <View style={styles.row}>
                {data.ticket.imei && (
                  <View style={styles.column}>
                    <Text style={styles.label}>IMEI</Text>
                    <Text style={styles.value}>{data.ticket.imei}</Text>
                  </View>
                )}
                {data.ticket.serialNumber && (
                  <View style={styles.column}>
                    <Text style={styles.label}>N° Série</Text>
                    <Text style={styles.value}>{data.ticket.serialNumber}</Text>
                  </View>
                )}
              </View>
            )}
          </View>
        )}

        {/* Line Items Table */}
        <View style={styles.table}>
          <View style={styles.tableHeader}>
            <Text style={styles.tableCol1}>Description</Text>
            <Text style={styles.tableCol2}>Qté</Text>
            <Text style={styles.tableCol3}>Prix Unit.</Text>
            <Text style={styles.tableCol4}>Total</Text>
          </View>
          {data.lineItems.map((item, index) => (
            <View key={index} style={index % 2 === 0 ? styles.tableRow : styles.tableRowAlt}>
              <Text style={styles.tableCol1}>{item.description}</Text>
              <Text style={styles.tableCol2}>{item.quantity}</Text>
              <Text style={styles.tableCol3}>CHF {item.unitPrice.toFixed(2)}</Text>
              <Text style={styles.tableCol4}>CHF {item.total.toFixed(2)}</Text>
            </View>
          ))}
        </View>

        {/* Totals */}
        <View style={styles.totalsSection}>
          <View style={styles.totalRow}>
            <Text>Sous-total:</Text>
            <Text>CHF {data.subtotal.toFixed(2)}</Text>
          </View>
          <View style={styles.totalRow}>
            <Text>TVA ({data.vatRate}%):</Text>
            <Text>CHF {data.vatAmount.toFixed(2)}</Text>
          </View>
          <View style={styles.totalRowBold}>
            <Text>TOTAL:</Text>
            <Text>CHF {data.total.toFixed(2)}</Text>
          </View>
          {data.depositAmount && (
            <View style={styles.totalRow}>
              <Text>Acompte versé:</Text>
              <Text>CHF {data.depositAmount.toFixed(2)}</Text>
            </View>
          )}
        </View>

        {/* Notes */}
        {data.notes && (
          <View style={styles.notes}>
            <Text style={{ fontWeight: 'bold', marginBottom: 5 }}>Notes:</Text>
            <Text>{data.notes}</Text>
          </View>
        )}

        {/* Terms */}
        {data.terms && (
          <View style={styles.notes}>
            <Text style={{ fontWeight: 'bold', marginBottom: 5 }}>Conditions:</Text>
            <Text>{data.terms}</Text>
          </View>
        )}

        {/* Warranty */}
        {data.warrantyText && (
          <View style={styles.notes}>
            <Text style={{ fontWeight: 'bold', marginBottom: 5 }}>Garantie:</Text>
            <Text>{data.warrantyText}</Text>
          </View>
        )}

        {/* QR Code for Verification */}
        <View style={{ marginTop: 20, alignItems: 'center' }}>
          <Image src={qrCodeDataUrl} style={styles.qrCode} />
          <Text style={{ fontSize: 8, marginTop: 5, color: '#6b7280' }}>
            Scannez pour vérifier l'authenticité
          </Text>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text>{COMPANY.name} - {COMPANY.address}, {COMPANY.city}, {COMPANY.country}</Text>
          <Text>Tél: {COMPANY.phone} | Email: {COMPANY.email} | Web: {COMPANY.website}</Text>
        </View>
      </Page>
    </Document>
  );

  // This would normally use @react-pdf/renderer's pdf() function
  // For now, return a placeholder
  return new Blob(['PDF content'], { type: 'application/pdf' });
}
