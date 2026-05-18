import { useState, useRef } from 'react'
import PageLayout from '@/components/layout/PageLayout'
import Button from '@/components/shared/Button'
import Card from '@/components/shared/Card'
import EmptyState from '@/components/shared/EmptyState'
import LoadingSpinner from '@/components/shared/LoadingSpinner'
import Badge from '@/components/shared/Badge'
import IncomeForm from '@/components/forms/IncomeForm'
import { useIncome } from '@/hooks/useIncome'
import { formatCurrency, formatDate } from '@/lib/formatters'
import { exportToCSV, parseCSV } from '@/lib/csv'
import { toast } from 'sonner'
import { Plus, Download, Upload } from 'lucide-react'

export default function Income() {
  const { income, loading, deleteIncome, addIncome } = useIncome()
  const [showForm, setShowForm] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleDelete = async (id: string) => {
    if (confirm('Sei sicuro di voler eliminare questa entrata?')) {
      try {
        await deleteIncome(id)
        toast.success('Entrata eliminata')
      } catch (error) {
        toast.error('Errore durante l\'eliminazione')
      }
    }
  }

  const handleExportCSV = () => {
    const csvData = income.map((entry) => ({
      data: entry.date,
      descrizione: entry.description,
      importo: entry.amount,
      stato: entry.status,
      cliente: entry.client_name_free || '',
    }))
    exportToCSV(csvData, 'entrate')
    toast.success('CSV esportato con successo')
  }

  const handleImportCSV = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = async (event) => {
      try {
        const csvText = event.target?.result as string
        const data = parseCSV(csvText)
        
        let imported = 0
        for (const row of data) {
          if (row.data && row.descrizione && row.importo) {
            await addIncome({
              date: row.data,
              description: row.descrizione,
              amount: parseFloat(row.importo),
              status: row.stato || 'collected',
              client_name_free: row.cliente || undefined,
            })
            imported++
          }
        }
        
        toast.success(`${imported} entrate importate con successo`)
        if (fileInputRef.current) {
          fileInputRef.current.value = ''
        }
      } catch (error) {
        toast.error('Errore durante l\'importazione del CSV')
      }
    }
    reader.readAsText(file)
  }

  if (loading) {
    return (
      <PageLayout breadcrumb="Entrate">
        <div className="flex items-center justify-center py-12">
          <LoadingSpinner size="lg" />
        </div>
      </PageLayout>
    )
  }

  return (
    <PageLayout breadcrumb="Entrate">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-text-primary">Entrate</h1>
            <p className="text-text-secondary mt-1">Gestisci i tuoi incassi</p>
          </div>
          <div className="flex gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept=".csv"
              onChange={handleImportCSV}
              className="hidden"
            />
            <Button variant="secondary" onClick={() => fileInputRef.current?.click()}>
              <Upload className="w-4 h-4 mr-2" />
              Importa CSV
            </Button>
            <Button variant="secondary" onClick={handleExportCSV}>
              <Download className="w-4 h-4 mr-2" />
              Esporta
            </Button>
            <Button onClick={() => setShowForm(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Nuova entrata
            </Button>
          </div>
        </div>

        {/* Income List */}
        {income.length === 0 ? (
          <EmptyState
            icon="plus"
            title="Nessuna entrata"
            description="Inizia aggiungendo la tua prima entrata per tracciare i tuoi incassi."
            actionLabel="Aggiungi entrata"
            onAction={() => setShowForm(true)}
          />
        ) : (
          <Card>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left text-xs font-medium text-text-secondary py-3 px-4">Data</th>
                    <th className="text-left text-xs font-medium text-text-secondary py-3 px-4">Descrizione</th>
                    <th className="text-left text-xs font-medium text-text-secondary py-3 px-4">Cliente</th>
                    <th className="text-left text-xs font-medium text-text-secondary py-3 px-4">Categoria</th>
                    <th className="text-left text-xs font-medium text-text-secondary py-3 px-4">Importo</th>
                    <th className="text-left text-xs font-medium text-text-secondary py-3 px-4">Stato</th>
                    <th className="text-right text-xs font-medium text-text-secondary py-3 px-4">Azioni</th>
                  </tr>
                </thead>
                <tbody>
                  {income.map((entry) => (
                    <tr key={entry.id} className="border-b border-border hover:bg-bg-elevated transition-fast">
                      <td className="py-3 px-4 text-sm text-text-primary">{formatDate(entry.date)}</td>
                      <td className="py-3 px-4 text-sm text-text-primary">{entry.description}</td>
                      <td className="py-3 px-4 text-sm text-text-secondary">
                        {entry.client_name_free || '-'}
                      </td>
                      <td className="py-3 px-4 text-sm text-text-secondary">-</td>
                      <td className="py-3 px-4 text-sm text-success font-medium tabular-nums">
                        {formatCurrency(entry.amount)}
                      </td>
                      <td className="py-3 px-4">
                        <Badge
                          variant={
                            entry.status === 'collected'
                              ? 'success'
                              : entry.status === 'pending'
                              ? 'warning'
                              : 'neutral'
                          }
                        >
                          {entry.status === 'collected' ? 'Incassato' : entry.status === 'pending' ? 'In attesa' : 'Parziale'}
                        </Badge>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button
                          onClick={() => handleDelete(entry.id)}
                          className="text-xs text-danger hover:underline"
                        >
                          Elimina
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        )}

        {/* Form Modal */}
        {showForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <Card className="w-full max-w-lg max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-medium text-text-primary">Nuova entrata</h2>
                <button
                  onClick={() => setShowForm(false)}
                  className="text-text-secondary hover:text-text-primary"
                >
                  ✕
                </button>
              </div>
              <IncomeForm onSuccess={() => setShowForm(false)} onCancel={() => setShowForm(false)} />
            </Card>
          </div>
        )}
      </div>
    </PageLayout>
  )
}
