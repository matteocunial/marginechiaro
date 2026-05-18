import { format, addDays, addWeeks, addMonths, startOfWeek, endOfWeek, startOfMonth, endOfMonth, startOfQuarter, endOfQuarter, startOfYear, endOfYear } from 'date-fns'
import { it } from 'date-fns/locale'

export interface DateRange {
  start: Date
  end: Date
}

export function getDateRangeForPeriod(period: string, customStart?: Date, customEnd?: Date): DateRange {
  const now = new Date()
  
  switch (period) {
    case 'week':
      return {
        start: startOfWeek(now, { locale: it }),
        end: endOfWeek(now, { locale: it })
      }
    case 'month':
      return {
        start: startOfMonth(now),
        end: endOfMonth(now)
      }
    case 'quarter':
      return {
        start: startOfQuarter(now),
        end: endOfQuarter(now)
      }
    case 'year':
      return {
        start: startOfYear(now),
        end: endOfYear(now)
      }
    case 'custom':
      if (customStart && customEnd) {
        return { start: customStart, end: customEnd }
      }
      // Fallback to current month if custom dates not provided
      return {
        start: startOfMonth(now),
        end: endOfMonth(now)
      }
    default:
      return {
        start: startOfMonth(now),
        end: endOfMonth(now)
      }
  }
}

export function calculateDelta(current: number, previous: number): number {
  if (previous === 0) return current > 0 ? 100 : 0
  return ((current - previous) / previous) * 100
}

export function calculateMargin(income: number, expenses: number): number {
  return income - expenses
}

export function calculateMarginPercentage(income: number, expenses: number): number {
  if (income === 0) return 0
  return ((income - expenses) / income) * 100
}

export interface CashFlowProjection {
  date: Date
  optimistic: number
  pessimistic: number
  historical?: number
}

export function calculateCashFlowProjection(
  historicalData: { date: Date; balance: number }[],
  averageIncome: number,
  averageExpenses: number,
  pendingIncome: { amount: number; expectedDate: Date }[],
  recurringExpenses: { amount: number; nextOccurrence: Date }[],
  days: number = 90
): CashFlowProjection[] {
  const projections: CashFlowProjection[] = []
  const startDate = new Date()
  let currentBalance = historicalData.length > 0 
    ? historicalData[historicalData.length - 1].balance 
    : 0
  
  for (let i = 0; i <= days; i += 7) {
    const projectionDate = addDays(startDate, i)
    
    // Calculate expected income for this week
    const expectedPendingIncome = pendingIncome
      .filter(p => {
        const diffDays = Math.floor((p.expectedDate.getTime() - projectionDate.getTime()) / (1000 * 60 * 60 * 24))
        return diffDays >= 0 && diffDays < 7
      })
      .reduce((sum, p) => sum + p.amount, 0)
    
    // Calculate expected recurring expenses for this week
    const expectedRecurringExpenses = recurringExpenses
      .filter(e => {
        const diffDays = Math.floor((e.nextOccurrence.getTime() - projectionDate.getTime()) / (1000 * 60 * 60 * 24))
        return diffDays >= 0 && diffDays < 7
      })
      .reduce((sum, e) => sum + e.amount, 0)
    
    // Weekly averages
    const weeklyIncome = averageIncome / 4
    const weeklyExpenses = averageExpenses / 4
    
    // Optimistic: average + 10% + pending income
    const optimisticChange = (weeklyIncome * 1.1) - weeklyExpenses + expectedPendingIncome - expectedRecurringExpenses
    const optimisticBalance = currentBalance + optimisticChange
    
    // Pessimistic: average - 20% + pending income
    const pessimisticChange = (weeklyIncome * 0.8) - weeklyExpenses + expectedPendingIncome - expectedRecurringExpenses
    const pessimisticBalance = currentBalance + pessimisticChange
    
    projections.push({
      date: projectionDate,
      optimistic: optimisticBalance,
      pessimistic: pessimisticBalance
    })
    
    currentBalance = (optimisticBalance + pessimisticBalance) / 2
  }
  
  return projections
}

export interface Alert {
  id: string
  type: 'danger' | 'warning' | 'info'
  title: string
  message: string
  actionLabel?: string
  actionLink?: string
}

export function calculateAlerts(
  cashFlowProjection: CashFlowProjection[],
  pendingInvoices: { clientName: string; amount: number; daysOverdue: number }[],
  expenseCategories: { category: string; amount: number; previousAmount: number }[],
  hasMissingWeekData: boolean
): Alert[] {
  const alerts: Alert[] = []
  
  // Check for negative cash flow projection
  const negativeCashFlow = cashFlowProjection.some(p => p.pessimistic < 0)
  if (negativeCashFlow) {
    alerts.push({
      id: 'cash-flow-negative',
      type: 'danger',
      title: 'Proiezione cassa negativa',
      message: 'La proiezione pessimistica indica cassa negativa entro i prossimi 90 giorni.',
      actionLabel: 'Vedi previsioni',
      actionLink: '/previsioni'
    })
  }
  
  // Check for overdue invoices
  const overdueInvoices = pendingInvoices.filter(i => i.daysOverdue > 30)
  if (overdueInvoices.length > 0) {
    const totalOverdue = overdueInvoices.reduce((sum, i) => sum + i.amount, 0)
    alerts.push({
      id: 'overdue-invoices',
      type: 'warning',
      title: 'Fatture scadute',
      message: `${overdueInvoices.length} clienti hanno fatture non pagate da oltre 30 giorni (totale: €${totalOverdue.toFixed(2)}).`,
      actionLabel: 'Vai ai clienti',
      actionLink: '/clienti'
    })
  }
  
  // Check for expense category increases
  const increasedCategories = expenseCategories.filter(c => 
    c.previousAmount > 0 && ((c.amount - c.previousAmount) / c.previousAmount) > 0.2
  )
  if (increasedCategories.length > 0) {
    const categoryNames = increasedCategories.map(c => c.category).join(', ')
    alerts.push({
      id: 'expense-increase',
      type: 'warning',
      title: 'Aumento spese',
      message: `Le spese in ${categoryNames} sono aumentate di oltre il 20% rispetto al mese scorso.`,
      actionLabel: 'Vedi spese',
      actionLink: '/spese'
    })
  }
  
  // Check for missing week data
  if (hasMissingWeekData) {
    alerts.push({
      id: 'missing-data',
      type: 'info',
      title: 'Dati mancanti',
      message: 'Ricorda di inserire i dati finanziari per la settimana corrente.',
      actionLabel: 'Vai al dashboard',
      actionLink: '/dashboard'
    })
  }
  
  return alerts
}

export function calculateClientStatus(
  averagePaymentDays: number,
  hasOverdue45Days: boolean
): 'affidabile' | 'lento' | 'moroso' {
  if (hasOverdue45Days) return 'moroso'
  if (averagePaymentDays <= 15) return 'affidabile'
  if (averagePaymentDays <= 45) return 'lento'
  return 'moroso'
}
