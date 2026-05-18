import { useState } from 'react'
import PageLayout from '@/components/layout/PageLayout'
import Button from '@/components/shared/Button'
import Card from '@/components/shared/Card'
import EmptyState from '@/components/shared/EmptyState'
import LoadingSpinner from '@/components/shared/LoadingSpinner'
import Badge from '@/components/shared/Badge'
import { useClients } from '@/hooks/useClients'
import { useIncome } from '@/hooks/useIncome'
import { formatCurrency } from '@/lib/formatters'
import { toast } from 'sonner'
import { Plus, Mail, Phone, Building } from 'lucide-react'

export default function Clients() {
  const { clients, loading, addClient, deleteClient } = useClients()
  const { income } = useIncome()
  const [showForm, setShowForm] = useState(false)

  const handleDelete = async (id: string) => {
    if (confirm('Sei sicuro di voler eliminare questo cliente?')) {
      try {
        await deleteClient(id)
        toast.success('Cliente eliminato')
      } catch (error) {
        toast.error('Errore durante l\'eliminazione')
      }
    }
  }

  // Calculate client stats
  const clientsWithStats = clients.map((client: any) => {
    const clientIncome = income.filter((inc: any) => inc.client_id === client.id)
    const totalRevenue = clientIncome.reduce((sum: number, inc: any) => sum + Number(inc.amount), 0)
    const openInvoices = clientIncome.filter((inc: any) => inc.status === 'pending' || inc.status === 'partial')
    const openInvoicesAmount = openInvoices.reduce((sum: number, inc: any) => {
      if (inc.status === 'pending') return sum + Number(inc.amount)
      if (inc.status === 'partial') return sum + (Number(inc.amount_collected) || 0)
      return sum
    }, 0)

    return {
      ...client,
      totalRevenue,
      openInvoices: openInvoices.length,
      openInvoicesAmount,
    }
  })

  if (loading) {
    return (
      <PageLayout breadcrumb="Clienti">
        <div className="flex items-center justify-center py-12">
          <LoadingSpinner size="lg" />
        </div>
      </PageLayout>
    )
  }

  return (
    <PageLayout breadcrumb="Clienti">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-text-primary">Clienti</h1>
            <p className="text-text-secondary mt-1">Gestisci la tua anagrafica clienti</p>
          </div>
          <Button onClick={() => setShowForm(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Nuovo cliente
          </Button>
        </div>

        {/* Clients List */}
        {clients.length === 0 ? (
          <EmptyState
            icon="users"
            title="Nessun cliente"
            description="Inizia aggiungendo il tuo primo cliente per tracciare i rapporti commerciali."
            actionLabel="Aggiungi cliente"
            onAction={() => setShowForm(true)}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {clientsWithStats.map((client: any) => (
              <Card key={client.id} hoverable>
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-bg-elevated flex items-center justify-center">
                        <Building className="w-5 h-5 text-text-secondary" />
                      </div>
                      <div>
                        <h3 className="font-medium text-text-primary">{client.name}</h3>
                        {client.vat_number && (
                          <p className="text-xs text-text-tertiary">P.IVA: {client.vat_number}</p>
                        )}
                      </div>
                    </div>
                    <Badge variant="neutral">Affidabile</Badge>
                  </div>

                  <div className="space-y-1">
                    {client.email && (
                      <div className="flex items-center gap-2 text-sm text-text-secondary">
                        <Mail className="w-4 h-4" />
                        {client.email}
                      </div>
                    )}
                    {client.phone && (
                      <div className="flex items-center gap-2 text-sm text-text-secondary">
                        <Phone className="w-4 h-4" />
                        {client.phone}
                      </div>
                    )}
                  </div>

                  <div className="pt-3 border-t border-border">
                    <div className="flex justify-between text-sm">
                      <span className="text-text-secondary">Fatturato totale</span>
                      <span className="text-text-primary font-medium tabular-nums">
                        {formatCurrency(client.totalRevenue)}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm mt-1">
                      <span className="text-text-secondary">Fatture aperte</span>
                      <span className="text-text-primary font-medium tabular-nums">
                        {formatCurrency(client.openInvoicesAmount)}
                      </span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Form Modal - Placeholder */}
        {showForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <Card className="w-full max-w-lg">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-medium text-text-primary">Nuovo cliente</h2>
                <button
                  onClick={() => setShowForm(false)}
                  className="text-text-secondary hover:text-text-primary"
                >
                  ✕
                </button>
              </div>
              <div className="text-center py-8 text-text-secondary">
                Form cliente in arrivo...
              </div>
            </Card>
          </div>
        )}
      </div>
    </PageLayout>
  )
}
