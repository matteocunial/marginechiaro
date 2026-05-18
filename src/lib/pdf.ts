import jsPDF from 'jspdf'

export function generateReportPDF(data: {
  period: string
  totalIncome: number
  totalExpenses: number
  netMargin: number
  marginPercentage: number
  companyName: string
}) {
  const doc = new jsPDF()
  const pageWidth = doc.internal.pageSize.getWidth()
  const pageHeight = doc.internal.pageSize.getHeight()
  const margin = 20

  // Title
  doc.setFontSize(20)
  doc.setTextColor(0, 0, 0)
  doc.text('Report Finanziario', margin, margin)

  // Company name and period
  doc.setFontSize(12)
  doc.text(`Azienda: ${data.companyName}`, margin, margin + 15)
  doc.text(`Periodo: ${data.period}`, margin, margin + 22)

  // Summary section
  doc.setFontSize(14)
  doc.text('Riepilogo', margin, margin + 40)

  doc.setFontSize(11)
  doc.text(`Entrate totali: €${data.totalIncome.toFixed(2)}`, margin, margin + 50)
  doc.text(`Spese totali: €${data.totalExpenses.toFixed(2)}`, margin, margin + 58)
  doc.text(`Margine netto: €${data.netMargin.toFixed(2)}`, margin, margin + 66)
  doc.text(`Margine percentuale: ${data.marginPercentage.toFixed(1)}%`, margin, margin + 74)

  // Footer
  doc.setFontSize(9)
  doc.setTextColor(128, 128, 128)
  doc.text(
    'Generato da MargineChiaro',
    pageWidth / 2,
    pageHeight - 10,
    { align: 'center' }
  )
  doc.text(
    new Date().toLocaleDateString('it-IT'),
    pageWidth / 2,
    pageHeight - 5,
    { align: 'center' }
  )

  // Save the PDF
  doc.save(`report-${data.period}.pdf`)
}
