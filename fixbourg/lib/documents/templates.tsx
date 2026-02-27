import React from 'react';
import { Document, Page, Text, View, StyleSheet, Image } from '@react-pdf/renderer';
import { formatCurrency, formatDate } from '@/lib/utils';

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

// Theme 1: Classic Corporate
const classicStyles = StyleSheet.create({
  page: {
    padding: 40,
    fontSize: 10,
    fontFamily: 'Helvetica',
    backgroundColor: '#ffffff',
  },
  header: {
    marginBottom: 30,
    borderBottom: '2 solid #000000',
    paddingBottom: 15,
  },
  companyName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  companyInfo: {
    fontSize: 9,
    color: '#333333',
    lineHeight: 1.4,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 15,
    textTransform: 'uppercase',
  },
  section: {
    marginBottom: 15,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  column: {
    width: '48%',
  },
  label: {
    fontSize: 8,
    color: '#666666',
    marginBottom: 3,
    textTransform: 'uppercase',
  },
  value: {
    fontSize: 10,
    color: '#000000',
    marginBottom: 8,
  },
  table: {
    marginTop: 20,
    marginBottom: 20,
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#000000',
    color: '#ffffff',
    padding: 8,
    fontWeight: 'bold',
  },
  tableRow: {
    flexDirection: 'row',
    borderBottom: '1 solid #e0e0e0',
    padding: 8,
  },
  tableCol1: { width: '50%' },
  tableCol2: { width: '15%', textAlign: 'right' },
  tableCol3: { width: '15%', textAlign: 'right' },
  tableCol4: { width: '20%', textAlign: 'right' },
  totals: {
    marginTop: 10,
    alignItems: 'flex-end',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: 200,
    marginBottom: 5,
  },
  totalLabel: {
    fontSize: 10,
  },
  totalValue: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  grandTotal: {
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 5,
    paddingTop: 5,
    borderTop: '2 solid #000000',
  },
  footer: {
    position: 'absolute',
    bottom: 30,
    left: 40,
    right: 40,
    fontSize: 8,
    color: '#666666',
    textAlign: 'center',
    borderTop: '1 solid #e0e0e0',
    paddingTop: 10,
  },
});

// Theme 2: Modern Minimal
const modernStyles = StyleSheet.create({
  page: {
    padding: 50,
    fontSize: 10,
    fontFamily: 'Helvetica',
    backgroundColor: '#fafafa',
  },
  header: {
    marginBottom: 40,
  },
  companyName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 8,
    letterSpacing: -0.5,
  },
  companyInfo: {
    fontSize: 9,
    color: '#666666',
    lineHeight: 1.6,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 30,
    marginBottom: 20,
    color: '#1a1a1a',
  },
  section: {
    marginBottom: 20,
    backgroundColor: '#ffffff',
    padding: 15,
    borderRadius: 4,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 25,
  },
  column: {
    width: '48%',
  },
  label: {
    fontSize: 8,
    color: '#999999',
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  value: {
    fontSize: 10,
    color: '#1a1a1a',
    marginBottom: 10,
  },
  table: {
    marginTop: 25,
    marginBottom: 25,
    backgroundColor: '#ffffff',
    borderRadius: 4,
    overflow: 'hidden',
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#f5f5f5',
    padding: 12,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  tableRow: {
    flexDirection: 'row',
    padding: 12,
    borderBottom: '1 solid #f0f0f0',
  },
  tableCol1: { width: '50%' },
  tableCol2: { width: '15%', textAlign: 'right' },
  tableCol3: { width: '15%', textAlign: 'right' },
  tableCol4: { width: '20%', textAlign: 'right' },
  totals: {
    marginTop: 15,
    alignItems: 'flex-end',
    backgroundColor: '#ffffff',
    padding: 15,
    borderRadius: 4,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: 220,
    marginBottom: 8,
  },
  totalLabel: {
    fontSize: 10,
    color: '#666666',
  },
  totalValue: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  grandTotal: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 8,
    paddingTop: 8,
    borderTop: '2 solid #1a1a1a',
    color: '#1a1a1a',
  },
  footer: {
    position: 'absolute',
    bottom: 40,
    left: 50,
    right: 50,
    fontSize: 8,
    color: '#999999',
    textAlign: 'center',
    paddingTop: 15,
  },
});

// Theme 3: Premium Gold
const premiumStyles = StyleSheet.create({
  page: {
    padding: 45,
    fontSize: 10,
    fontFamily: 'Helvetica',
    backgroundColor: '#ffffff',
  },
  header: {
    marginBottom: 35,
    borderBottom: '3 solid #ca8a04',
    paddingBottom: 20,
  },
  companyName: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#854d0e',
    marginBottom: 8,
  },
  companyInfo: {
    fontSize: 9,
    color: '#666666',
    lineHeight: 1.5,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 25,
    marginBottom: 20,
    color: '#854d0e',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  section: {
    marginBottom: 18,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 22,
  },
  column: {
    width: '48%',
  },
  label: {
    fontSize: 8,
    color: '#a16207',
    marginBottom: 4,
    textTransform: 'uppercase',
    fontWeight: 'bold',
    letterSpacing: 0.8,
  },
  value: {
    fontSize: 10,
    color: '#1a1a1a',
    marginBottom: 9,
  },
  table: {
    marginTop: 22,
    marginBottom: 22,
    border: '1 solid #fef08a',
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#fef9c3',
    padding: 10,
    fontWeight: 'bold',
    color: '#854d0e',
    borderBottom: '2 solid #ca8a04',
  },
  tableRow: {
    flexDirection: 'row',
    padding: 10,
    borderBottom: '1 solid #fef9c3',
  },
  tableCol1: { width: '50%' },
  tableCol2: { width: '15%', textAlign: 'right' },
  tableCol3: { width: '15%', textAlign: 'right' },
  tableCol4: { width: '20%', textAlign: 'right' },
  totals: {
    marginTop: 12,
    alignItems: 'flex-end',
    backgroundColor: '#fefce8',
    padding: 15,
    border: '1 solid #fef08a',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: 230,
    marginBottom: 6,
  },
  totalLabel: {
    fontSize: 10,
    color: '#854d0e',
  },
  totalValue: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#854d0e',
  },
  grandTotal: {
    fontSize: 15,
    fontWeight: 'bold',
    marginTop: 8,
    paddingTop: 8,
    borderTop: '3 solid #ca8a04',
    color: '#854d0e',
  },
  footer: {
    position: 'absolute',
    bottom: 35,
    left: 45,
    right: 45,
    fontSize: 8,
    color: '#a16207',
    textAlign: 'center',
    borderTop: '2 solid #fef08a',
    paddingTop: 12,
  },
});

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
  qrCodeUrl?: string;
}

export function generatePDFDocument(data: DocumentData, theme: 'classic' | 'modern' | 'premium' = 'modern') {
  const styles = theme === 'classic' ? classicStyles : theme === 'premium' ? premiumStyles : modernStyles;

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.companyName}>{COMPANY.name}</Text>
          <Text style={styles.companyInfo}>
            {COMPANY.address} • {COMPANY.city} • {COMPANY.country}
          </Text>
          <Text style={styles.companyInfo}>
            Tel: {COMPANY.phone} • Email: {COMPANY.email} • {COMPANY.website}
          </Text>
        </View>

        {/* Document Title */}
        <Text style={styles.title}>
          {data.type === 'QUOTE' && 'DEVIS / QUOTE'}
          {data.type === 'INVOICE' && 'FACTURE / INVOICE'}
          {data.type === 'TOTAL_LOSS_CERTIFICATE' && 'CERTIFICAT DE DOMMAGE TOTAL'}
          {data.type === 'REPAIR_CERTIFICATE' && 'ATTESTATION DE RÉPARATION'}
          {data.type === 'DATA_RECOVERY_CERTIFICATE' && 'ATTESTATION DE RÉCUPÉRATION DE DONNÉES'}
        </Text>

        {/* Document Info & Client Info */}
        <View style={styles.row}>
          <View style={styles.column}>
            <Text style={styles.label}>Document</Text>
            <Text style={styles.value}>{data.documentNumber}</Text>
            <Text style={styles.label}>Date</Text>
            <Text style={styles.value}>{formatDate(data.issueDate)}</Text>
          </View>
          <View style={styles.column}>
            <Text style={styles.label}>Client</Text>
            <Text style={styles.value}>
              {data.client.firstName} {data.client.lastName}
            </Text>
            <Text style={styles.value}>{data.client.email}</Text>
            {data.client.phone && <Text style={styles.value}>{data.client.phone}</Text>}
            {data.client.address && (
              <Text style={styles.value}>
                {data.client.address}, {data.client.postalCode} {data.client.city}
              </Text>
            )}
          </View>
        </View>

        {/* Device Info */}
        {data.device && (
          <View style={styles.section}>
            <Text style={styles.label}>Appareil / Device</Text>
            <Text style={styles.value}>
              {data.device.brand} {data.device.model} ({data.device.category})
            </Text>
            {data.device.imeiSerial && (
              <>
                <Text style={styles.label}>IMEI / Serial</Text>
                <Text style={styles.value}>{data.device.imeiSerial}</Text>
              </>
            )}
          </View>
        )}

        {/* Line Items Table */}
        <View style={styles.table}>
          <View style={styles.tableHeader}>
            <Text style={styles.tableCol1}>Description</Text>
            <Text style={styles.tableCol2}>Qté</Text>
            <Text style={styles.tableCol3}>Prix unit.</Text>
            <Text style={styles.tableCol4}>Total</Text>
          </View>
          {data.lineItems.map((item, index) => (
            <View key={index} style={styles.tableRow}>
              <Text style={styles.tableCol1}>{item.description}</Text>
              <Text style={styles.tableCol2}>{item.quantity}</Text>
              <Text style={styles.tableCol3}>{formatCurrency(item.unitPrice)}</Text>
              <Text style={styles.tableCol4}>{formatCurrency(item.total)}</Text>
            </View>
          ))}
        </View>

        {/* Totals */}
        <View style={styles.totals}>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Sous-total:</Text>
            <Text style={styles.totalValue}>{formatCurrency(data.subtotal)}</Text>
          </View>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>TVA ({data.vatRate}%):</Text>
            <Text style={styles.totalValue}>{formatCurrency(data.vatAmount)}</Text>
          </View>
          <View style={styles.totalRow}>
            <Text style={styles.grandTotal}>Total:</Text>
            <Text style={styles.grandTotal}>{formatCurrency(data.total)}</Text>
          </View>
        </View>

        {/* Notes */}
        {data.notes && (
          <View style={styles.section}>
            <Text style={styles.label}>Notes</Text>
            <Text style={styles.value}>{data.notes}</Text>
          </View>
        )}

        {/* Terms */}
        {data.terms && (
          <View style={styles.section}>
            <Text style={styles.label}>Conditions</Text>
            <Text style={styles.value}>{data.terms}</Text>
          </View>
        )}

        {/* Footer */}
        <View style={styles.footer}>
          <Text>
            {COMPANY.name} • {COMPANY.address}, {COMPANY.city}, {COMPANY.country}
          </Text>
          <Text>
            Tel: {COMPANY.phone} • Email: {COMPANY.email} • {COMPANY.website}
          </Text>
          {data.qrCodeUrl && (
            <Text style={{ marginTop: 5 }}>
              Vérifier ce document: {data.qrCodeUrl}
            </Text>
          )}
        </View>
      </Page>
    </Document>
  );
}
