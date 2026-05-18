import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useAuth } from './useAuth'
import { getDateRangeForPeriod, calculateMargin, calculateMarginPercentage } from '@/lib/calculations'
import { DashboardMetrics } from '@/types'

export function useDashboardMetrics(period: string = 'month') {
  const { user } = useAuth()
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) return

    async function fetchMetrics() {
      if (!user) return
      setLoading(true)
      try {
        const dateRange = getDateRangeForPeriod(period)
        
        // Fetch income and expense entries for current period
        const [incomeRes, expenseRes] = await Promise.all([
          supabase
            .from('income_entries')
            .select('amount, date')
            .eq('user_id', user.id)
            .gte('date', dateRange.start.toISOString().split('T')[0])
            .lte('date', dateRange.end.toISOString().split('T')[0]),
          supabase
            .from('expense_entries')
            .select('amount, date')
            .eq('user_id', user.id)
            .gte('date', dateRange.start.toISOString().split('T')[0])
            .lte('date', dateRange.end.toISOString().split('T')[0])
        ])

        const incomeData = incomeRes.data
        const incomeError = incomeRes.error
        const expenseData = expenseRes.data
        const expenseError = expenseRes.error

        if (incomeError) throw incomeError
        if (expenseError) throw expenseError

        // Fetch pending invoices
        const { data: pendingData, error: pendingError } = await supabase
          .from('income_entries')
          .select('amount, status, expected_date, amount_collected')
          .eq('user_id', user.id)
          .in('status', ['pending', 'partial'])

        if (pendingError) throw pendingError

        // Calculate totals
        const totalIncome = incomeData?.reduce((sum, entry) => sum + Number(entry.amount), 0) || 0
        const totalExpenses = expenseData?.reduce((sum, entry) => sum + Number(entry.amount), 0) || 0
        const netMargin = calculateMargin(totalIncome, totalExpenses)
        const marginPercentage = calculateMarginPercentage(totalIncome, totalExpenses)

        // Calculate open invoices
        const openInvoices = pendingData?.filter(entry => entry.status === 'pending' || entry.status === 'partial').length || 0
        const openInvoicesAmount = pendingData?.reduce((sum, entry) => {
          if (entry.status === 'pending') return sum + Number(entry.amount)
          if (entry.status === 'partial') return sum + (Number(entry.amount) - (Number(entry.amount_collected) || 0))
          return sum
        }, 0) || 0

        // Calculate deltas (simplified - comparing with previous period)
        // In a real implementation, you'd fetch previous period data
        const incomeDelta = 0 // Placeholder
        const expensesDelta = 0 // Placeholder

        setMetrics({
          totalIncome,
          totalExpenses,
          netMargin,
          marginPercentage,
          openInvoices,
          openInvoicesAmount,
          incomeDelta,
          expensesDelta,
        })
      } catch (error) {
        console.error('Error fetching dashboard metrics:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchMetrics()
  }, [user, period])

  return { metrics, loading }
}
