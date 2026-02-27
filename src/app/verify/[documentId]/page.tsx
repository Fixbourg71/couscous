import prisma from "@/lib/db";
import { COMPANY_INFO, formatDate } from "@/lib/utils";

const typeLabels: Record<string, string> = {
  QUOTE: "Devis / Quote",
  INVOICE: "Facture / Invoice",
  TOTAL_LOSS_CERTIFICATE: "Certificat de dommage total",
  REPAIR_CERTIFICATE: "Attestation de réparation",
  DATA_RECOVERY_CERTIFICATE: "Attestation de récupération de données",
  DEVICE_CONDITION_REPORT: "Rapport d'état de l'appareil",
};

export default async function VerifyPage({
  params,
}: {
  params: Promise<{ documentId: string }>;
}) {
  const { documentId } = await params;

  let document = null;
  try {
    document = await prisma.document.findUnique({
      where: { verificationId: documentId },
      select: {
        documentNumber: true,
        type: true,
        issueDate: true,
        status: true,
        total: true,
        currency: true,
      },
    });
  } catch {
    // DB not available
  }

  return (
    <html lang="fr">
      <body style={{ margin: 0, fontFamily: "Inter, system-ui, sans-serif", background: "#f8f9fa" }}>
        <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem" }}>
          <div style={{ maxWidth: "480px", width: "100%", background: "white", borderRadius: "16px", boxShadow: "0 4px 24px rgba(0,0,0,0.08)", overflow: "hidden" }}>
            {/* Header */}
            <div style={{ background: "linear-gradient(135deg, #C8A951, #8A6F22)", padding: "2rem", textAlign: "center", color: "white" }}>
              <h1 style={{ margin: 0, fontSize: "1.5rem", fontWeight: 700 }}>
                {COMPANY_INFO.name}
              </h1>
              <p style={{ margin: "0.5rem 0 0", fontSize: "0.875rem", opacity: 0.9 }}>
                Document Verification
              </p>
            </div>

            {/* Content */}
            <div style={{ padding: "2rem" }}>
              {document ? (
                <div>
                  <div style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "64px",
                    height: "64px",
                    borderRadius: "50%",
                    background: "#d4edda",
                    margin: "0 auto 1.5rem",
                    fontSize: "2rem",
                  }}>
                    ✓
                  </div>
                  <h2 style={{ textAlign: "center", color: "#155724", margin: "0 0 1.5rem", fontSize: "1.25rem" }}>
                    Document Verified — Valid
                  </h2>

                  <div style={{ borderTop: "1px solid #eee", paddingTop: "1rem" }}>
                    <table style={{ width: "100%", borderCollapse: "collapse" }}>
                      <tbody>
                        <tr>
                          <td style={{ padding: "0.5rem 0", color: "#666", fontSize: "0.875rem" }}>Type</td>
                          <td style={{ padding: "0.5rem 0", fontWeight: 600, fontSize: "0.875rem", textAlign: "right" }}>
                            {typeLabels[document.type] || document.type}
                          </td>
                        </tr>
                        <tr>
                          <td style={{ padding: "0.5rem 0", color: "#666", fontSize: "0.875rem" }}>Number</td>
                          <td style={{ padding: "0.5rem 0", fontWeight: 600, fontSize: "0.875rem", textAlign: "right", fontFamily: "monospace" }}>
                            {document.documentNumber}
                          </td>
                        </tr>
                        <tr>
                          <td style={{ padding: "0.5rem 0", color: "#666", fontSize: "0.875rem" }}>Date</td>
                          <td style={{ padding: "0.5rem 0", fontWeight: 600, fontSize: "0.875rem", textAlign: "right" }}>
                            {formatDate(document.issueDate)}
                          </td>
                        </tr>
                        <tr>
                          <td style={{ padding: "0.5rem 0", color: "#666", fontSize: "0.875rem" }}>Status</td>
                          <td style={{ padding: "0.5rem 0", fontWeight: 600, fontSize: "0.875rem", textAlign: "right" }}>
                            {document.status}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : (
                <div>
                  <div style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "64px",
                    height: "64px",
                    borderRadius: "50%",
                    background: "#f8d7da",
                    margin: "0 auto 1.5rem",
                    fontSize: "2rem",
                  }}>
                    ✕
                  </div>
                  <h2 style={{ textAlign: "center", color: "#721c24", margin: "0 0 1rem", fontSize: "1.25rem" }}>
                    Document Not Found
                  </h2>
                  <p style={{ textAlign: "center", color: "#666", fontSize: "0.875rem" }}>
                    This document could not be verified. It may not exist or the link may be invalid.
                  </p>
                </div>
              )}
            </div>

            {/* Footer */}
            <div style={{ borderTop: "1px solid #eee", padding: "1rem 2rem", textAlign: "center" }}>
              <p style={{ margin: 0, fontSize: "0.75rem", color: "#999" }}>
                {COMPANY_INFO.name} · {COMPANY_INFO.fullAddress}
              </p>
              <p style={{ margin: "0.25rem 0 0", fontSize: "0.75rem", color: "#999" }}>
                {COMPANY_INFO.phone} · {COMPANY_INFO.email}
              </p>
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}
