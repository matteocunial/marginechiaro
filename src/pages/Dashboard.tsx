import PageLayout from '@/components/layout/PageLayout'
import MetricCard from '@/components/shared/MetricCard'
import AlertBanner from '@/components/shared/AlertBanner'
import EmptyState from '@/components/shared/EmptyState'
import LoadingSpinner from '@/components/shared/LoadingSpinner'
import IncomeExpenseChart from '@/components/charts/IncomeExpenseChart'
import CategoryBreakdownChart from '@/components/charts/CategoryBreakdownChart'
import { useDashboardMetrics } from '@/hooks/useDashboardMetrics'
import { useUIStore } from '@/store/uiStore'
import { formatCurrency } from '@/lib/formatters'

export default function Dashboard() {
  const { selectedPeriod } = useUIStore()
  const { metrics, loading } = useDashboardMetrics(selectedPeriod)

  if (loading) {
    return (
      <PageLayout breadcrumb="Dashboard">
        <div className="flex items-center justify-center py-12">
          <LoadingSpinner size="lg" />
        </div>
      </PageLayout>
    )
  }

  if (!metrics) {
    return (
      <PageLayout breadcrumb="Dashboard">
        <EmptyState
          icon="chart"
          title="Nessun dato disponibile"
          description="Inizia inserendo le tue entrate e spese per vedere i dati nel dashboard."
          actionLabel="Aggiungi prima entrata"
          onAction={() => {/* TODO: Navigate to income page */}}
        />
      </PageLayout>
    )
  }

  return (
    <PageLayout breadcrumb="Dashboard">
      <div className="space-y-6">
        {/* KPI Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard
            label="Incassato"
            value={metrics.totalIncome}
            delta={metrics.incomeDelta}
          />
          <MetricCard
            label="Spese"
            value={metrics.totalExpenses}
            delta={metrics.expensesDelta}
          />
          <MetricCard
            label="Margine netto"
            value={metrics.netMargin}
            suffix={` (${metrics.marginPercentage.toFixed(1)}%)`}
          />
          <MetricCard
            label="Fatture aperte"
            value={metrics.openInvoicesAmount}
            suffix={` (${metrics.openInvoices})`}
          />
        </div>

        {/* Alerts Section */}
        <div className="space-y-3">
          <AlertBanner
            type="info"
            title="Benvenuto in MargineChiaro!"
            message="Inizia inserendo i tuoi dati finanziari per ottenere analisi dettagliate."
          />
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-bg-surface border border-border rounded-lg p-6">
            <h3 className="text-lg font-medium text-text-primary mb-4">Andamento entrate e spese</h3>
            <IncomeExpenseChart data={[
              { date: 'Gen', income: 5000, expenses: 3000 },
              { date: 'Feb', income: 6000, expenses: 3500 },
              { date: 'Mar', income: 7000, expenses: 4000 },
              { date: 'Apr', income: 6500, expenses: 3800 },
              { date: 'Mag', income: 8000, expenses: 4200 },
              { date: 'Giu', income: 7500, expenses: 4000 },
            ]} />
          </div>
          <div className="bg-bg-surface border border-border rounded-lg p-6">
            <h3 className="text-lg font-medium text-text-primary mb-4">Breakdown categorie spese</h3>
            <CategoryBreakdownChart data={[
              { name: 'Affitto', amount: 1500 },
              { name: 'Utenze', amount: 500 },
              { name: 'Personale', amount: 2000 },
              { name: 'Marketing', amount: 300 },
              { name: 'Altro', amount: 400 },
            ]} />
          </div>
        </div>

        {/* Recent Transactions - Placeholder */}
        <div className="bg-bg-surface border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-text-primary">Ultime operazioni</h3>
            <button className="text-sm text-accent hover:underline">
              Vedi tutte
            </button>
          </div>
          <div className="text-center py-8 text-text-secondary">
            Nessuna operazione recente
          </div>
        </div>
      </div>
    </PageLayout>
  )
}
