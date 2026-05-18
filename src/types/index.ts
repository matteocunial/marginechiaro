export interface Profile {
  id: string
  full_name: string | null
  company_name: string
  company_sector: string | null
  company_vat: string | null
  company_size: string | null
  primary_goal: string | null
  logo_url: string | null
  onboarding_completed: boolean
  preferred_theme: 'dark' | 'light'
  preferred_date_format: string
}

export interface Category {
  id: string
  user_id: string
  name: string
  type: 'income' | 'expense'
  color: string | null
  sort_order: number
}

export interface Client {
  id: string
  user_id: string
  name: string
  vat_number: string | null
  email: string | null
  phone: string | null
  address: string | null
  notes: string | null
  is_archived: boolean
}

export interface IncomeEntry {
  id: string
  user_id: string
  date: string
  description: string
  amount: number
  category_id: string | null
  client_id: string | null
  client_name_free: string | null
  status: 'collected' | 'pending' | 'partial'
  amount_collected: number | null
  expected_date: string | null
  payment_method: 'cash' | 'transfer' | 'pos' | 'check' | 'other' | null
  notes: string | null
}

export interface ExpenseEntry {
  id: string
  user_id: string
  date: string
  description: string
  amount: number
  category_id: string | null
  supplier: string | null
  is_recurring: boolean
  recurrence_frequency: 'monthly' | 'quarterly' | 'yearly' | null
  next_occurrence: string | null
  is_tax_deductible: boolean
  notes: string | null
}

export type Period = 'week' | 'month' | 'quarter' | 'year' | 'custom'

export interface DashboardMetrics {
  totalIncome: number
  totalExpenses: number
  netMargin: number
  marginPercentage: number
  openInvoices: number
  openInvoicesAmount: number
  incomeDelta: number
  expensesDelta: number
}

export type ClientStatus = 'affidabile' | 'lento' | 'moroso'
