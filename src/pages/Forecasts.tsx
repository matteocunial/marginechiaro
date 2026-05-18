import { useState } from 'react'
import PageLayout from '@/components/layout/PageLayout'
import Card from '@/components/shared/Card'
import LoadingSpinner from '@/components/shared/LoadingSpinner'
import { TrendingUp } from 'lucide-react'

export default function Forecasts() {
  const [loading, setLoading] = useState(false)

  if (loading) {
    return (
      <PageLayout breadcrumb="Previsioni">
        <div className="flex items-center justify-center py-12">
          <LoadingSpinner size="lg" />
        </div>
      </PageLayout>
    )
  }

  return (
    <PageLayout breadcrumb="Previsioni">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-semibold text-text-primary">Previsioni di cassa</h1>
          <p className="text-text-secondary mt-1">Proiezione a 90 giorni della tua liquidità</p>
        </div>

        {/* Simulator Section */}
        <Card>
          <div className="space-y-4">
            <h2 className="text-lg font-medium text-text-primary">Simulatore "E se..."</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Cosa succede se le entrate del prossimo mese calano del X%?
                </label>
                <input
                  type="range"
                  min="0"
                  max="50"
                  defaultValue="0"
                  className="w-full accent-accent"
                />
                <div className="flex justify-between text-xs text-text-tertiary mt-1">
                  <span>0%</span>
                  <span>50%</span>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Spesa straordinaria di €___
                </label>
                <input
                  type="number"
                  placeholder="0"
                  className="w-full h-9 bg-bg-elevated border border-border rounded-md px-3 text-sm text-text-primary focus:border-accent focus:outline-none transition-fast"
                />
              </div>
            </div>
            <button className="text-sm text-accent hover:underline">
              Reset simulazione
            </button>
          </div>
        </Card>

        {/* Chart Section */}
        <Card>
          <h2 className="text-lg font-medium text-text-primary mb-4">Proiezione cassa a 90 giorni</h2>
          <div className="h-80 flex items-center justify-center text-text-secondary">
            <div className="text-center">
              <TrendingUp className="w-12 h-12 mx-auto mb-4 text-text-tertiary" />
              <p>Grafico proiezione in arrivo...</p>
            </div>
          </div>
        </Card>

        {/* Expected Income */}
        <Card>
          <h2 className="text-lg font-medium text-text-primary mb-4">Entrate attese</h2>
          <div className="text-center py-8 text-text-secondary">
            Nessuna entrata in attesa
          </div>
        </Card>

        {/* Recurring Expenses */}
        <Card>
          <h2 className="text-lg font-medium text-text-primary mb-4">Spese ricorrenti programmate</h2>
          <div className="text-center py-8 text-text-secondary">
            Nessuna spesa ricorrente programmata
          </div>
        </Card>
      </div>
    </PageLayout>
  )
}
