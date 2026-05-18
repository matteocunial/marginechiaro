import { useState, useRef } from 'react'
import PageLayout from '@/components/layout/PageLayout'
import Button from '@/components/shared/Button'
import Card from '@/components/shared/Card'
import EmptyState from '@/components/shared/EmptyState'
import LoadingSpinner from '@/components/shared/LoadingSpinner'
import Badge from '@/components/shared/Badge'
import ExpenseForm from '@/components/forms/ExpenseForm'
import { useExpenses } from '@/hooks/useExpenses'
import { formatCurrency, formatDate } from '@/lib/formatters'
import { exportToCSV, parseCSV } from '@/lib/csv'
import { toast } from 'sonner'
import { Plus, Download, Upload, Repeat } from 'lucide-react'

export default function Expenses() {
  const { expenses, loading, deleteExpense, addExpense } = useExpenses()
  const [showForm, setShowForm] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleDelete = async (id: string) => {
    if (confirm('Sei sicuro di voler eliminare questa spesa?')) {
      try {
        await deleteExpense(id)
        toast.success('Spesa eliminata')
      } catch (error) {
        toast.error('Errore durante l\'eliminazione')
      }
    }
  }

  const handleExportCSV = () => {
    const csvData = expenses.map((entry) => ({
      data: entry.date,
      descrizione: entry.description,
      importo: entry.amount,
      fornitore: entry.supplier || '',
      ricorrente: entry.is_recurring ? 'Sì' : 'No',
    }))
    exportToCSV(csvData, 'spese')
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
            await addExpense({
              date: row.data,
              description: row.descrizione,
              amount: parseFloat(row.importo),
              supplier: row.fornitore || undefined,
              is_recurring: row.ricorrente === 'Sì',
            })
            imported++
          }
        }
        
        toast.success(`${imported} spese importate con successo`)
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
      <PageLayout breadcrumb="Spese">
        <div className="flex items-center justify-center py-12">
          <LoadingSpinner size="lg" />
        </div>
      </PageLayout>
    )
  }

  return (
    <PageLayout breadcrumb="Spese">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-text-primary">Spese</h1>
            <p className="text-text-secondary mt-1">Gestisci le tue uscite</p>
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
              Nuova spesa
            </Button>
          </div>
        </div>

        {/* Expenses List */}
        {expenses.length === 0 ? (
          <EmptyState
            icon="plus"
            title="Nessuna spesa"
            description="Inizia aggiungendo la tua prima spesa per tracciare le tue uscite."
            actionLabel="Aggiungi spesa"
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
                    <th className="text-left text-xs font-medium text-text-secondary py-3 px-4">Fornitore</th>
                    <th className="text-left text-xs font-medium text-text-secondary py-3 px-4">Categoria</th>
                    <th className="text-left text-xs font-medium text-text-secondary py-3 px-4">Importo</th>
                    <th className="text-left text-xs font-medium text-text-secondary py-3 px-4">Ricorrente</th>
                    <th className="text-right text-xs font-medium text-text-secondary py-3 px-4">Azioni</th>
                  </tr>
                </thead>
                <tbody>
                  {expenses.map((entry) => (
                    <tr key={entry.id} className="border-b border-border hover:bg-bg-elevated transition-fast">
                      <td className="py-3 px-4 text-sm text-text-primary">{formatDate(entry.date)}</td>
                      <td className="py-3 px-4 text-sm text-text-primary">{entry.description}</td>
                      <td className="py-3 px-4 text-sm text-text-secondary">{entry.supplier || '-'}</td>
                      <td className="py-3 px-4 text-sm text-text-secondary">-</td>
                      <td className="py-3 px-4 text-sm text-danger font-medium tabular-nums">
                        {formatCurrency(entry.amount)}
                      </td>
                      <td className="py-3 px-4">
                        {entry.is_recurring ? (
                          <Badge variant="neutral">
                            <Repeat className="w-3 h-3 mr-1" />
                            {entry.recurrence_frequency}
                          </Badge>
                        ) : (
                          <span className="text-text-tertiary text-xs">-</span>
                        )}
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
                <h2 className="text-xl font-medium text-text-primary">Nuova spesa</h2>
                <button
                  onClick={() => setShowForm(false)}
                  className="text-text-secondary hover:text-text-primary"
                >
                  ✕
                </button>
              </div>
              <ExpenseForm onSuccess={() => setShowForm(false)} onCancel={() => setShowForm(false)} />
            </Card>
          </div>
        )}
      </div>
    </PageLayout>
  )
}
