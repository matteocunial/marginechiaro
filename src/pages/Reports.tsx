import { useState } from 'react'
import PageLayout from '@/components/layout/PageLayout'
import Button from '@/components/shared/Button'
import Card from '@/components/shared/Card'
import LoadingSpinner from '@/components/shared/LoadingSpinner'
import { formatCurrency } from '@/lib/formatters'
import { generateReportPDF } from '@/lib/pdf'
import { useAuth } from '@/hooks/useAuth'
import { Download, FileText, Calendar } from 'lucide-react'
import { toast } from 'sonner'

export default function Reports() {
  const [loading, setLoading] = useState(false)
  const [reportType, setReportType] = useState<'monthly' | 'annual'>('monthly')
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth())
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear())
  const { profile } = useAuth()

  const months = [
    'Gennaio', 'Febbraio', 'Marzo', 'Aprile', 'Maggio', 'Giugno',
    'Luglio', 'Agosto', 'Settembre', 'Ottobre', 'Novembre', 'Dicembre'
  ]

  const handleGeneratePDF = () => {
    const period = reportType === 'monthly' 
      ? `${months[selectedMonth]} ${selectedYear}`
      : `${selectedYear}`

    generateReportPDF({
      period,
      totalIncome: 50000,
      totalExpenses: 35000,
      netMargin: 15000,
      marginPercentage: 30,
      companyName: profile?.company_name || 'Azienda',
    })
    toast.success('PDF generato con successo')
  }

  if (loading) {
    return (
      <PageLayout breadcrumb="Report">
        <div className="flex items-center justify-center py-12">
          <LoadingSpinner size="lg" />
        </div>
      </PageLayout>
    )
  }

  return (
    <PageLayout breadcrumb="Report">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-semibold text-text-primary">Report</h1>
          <p className="text-text-secondary mt-1">Genera report periodici scaricabili</p>
        </div>

        {/* Report Type Selector */}
        <Card>
          <div className="flex gap-4">
            <button
              onClick={() => setReportType('monthly')}
              className={`flex-1 p-4 rounded-md border text-left transition-fast ${
                reportType === 'monthly'
                  ? 'border-accent bg-accent-muted text-accent'
                  : 'border-border bg-bg-elevated text-text-secondary hover:border-border-strong'
              }`}
            >
              <Calendar className="w-5 h-5 mb-2" />
              <div className="font-medium">Report mensile</div>
              <div className="text-xs mt-1 opacity-80">Riepilogo mensile dettagliato</div>
            </button>
            <button
              onClick={() => setReportType('annual')}
              className={`flex-1 p-4 rounded-md border text-left transition-fast ${
                reportType === 'annual'
                  ? 'border-accent bg-accent-muted text-accent'
                  : 'border-border bg-bg-elevated text-text-secondary hover:border-border-strong'
              }`}
            >
              <FileText className="w-5 h-5 mb-2" />
              <div className="font-medium">Report annuale</div>
              <div className="text-xs mt-1 opacity-80">Analisi annuale completa</div>
            </button>
          </div>
        </Card>

        {/* Date Selector */}
        <Card>
          <div className="flex items-center gap-4">
            {reportType === 'monthly' ? (
              <>
                <div className="flex-1">
                  <label className="block text-sm font-medium text-text-secondary mb-2">Mese</label>
                  <select
                    value={selectedMonth}
                    onChange={(e) => setSelectedMonth(Number(e.target.value))}
                    className="w-full h-9 bg-bg-elevated border border-border rounded-md px-3 text-sm text-text-primary focus:border-accent focus:outline-none transition-fast"
                  >
                    {months.map((month, index) => (
                      <option key={month} value={index}>
                        {month}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="w-32">
                  <label className="block text-sm font-medium text-text-secondary mb-2">Anno</label>
                  <select
                    value={selectedYear}
                    onChange={(e) => setSelectedYear(Number(e.target.value))}
                    className="w-full h-9 bg-bg-elevated border border-border rounded-md px-3 text-sm text-text-primary focus:border-accent focus:outline-none transition-fast"
                  >
                    {[2024, 2025, 2026].map((year) => (
                      <option key={year} value={year}>
                        {year}
                      </option>
                    ))}
                  </select>
                </div>
              </>
            ) : (
              <div className="w-32">
                <label className="block text-sm font-medium text-text-secondary mb-2">Anno</label>
                <select
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(Number(e.target.value))}
                  className="w-full h-9 bg-bg-elevated border border-border rounded-md px-3 text-sm text-text-primary focus:border-accent focus:outline-none transition-fast"
                >
                  {[2024, 2025, 2026].map((year) => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  ))}
                </select>
              </div>
            )}
            <div className="flex items-end">
              <Button onClick={handleGeneratePDF}>
                <Download className="w-4 h-4 mr-2" />
                Scarica PDF
              </Button>
            </div>
          </div>
        </Card>

        {/* Report Preview - Placeholder */}
        <Card>
          <h2 className="text-lg font-medium text-text-primary mb-4">
            Anteprima report: {months[selectedMonth]} {selectedYear}
          </h2>
          <div className="h-96 flex items-center justify-center text-text-secondary">
            <div className="text-center">
              <FileText className="w-12 h-12 mx-auto mb-4 text-text-tertiary" />
              <p>Anteprima report in arrivo...</p>
            </div>
          </div>
        </Card>
      </div>
    </PageLayout>
  )
}
