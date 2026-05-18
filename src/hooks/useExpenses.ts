import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useAuth } from './useAuth'
import { ExpenseEntry } from '@/types'

export function useExpenses() {
  const { user } = useAuth()
  const [expenses, setExpenses] = useState<ExpenseEntry[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) return

    async function fetchExpenses() {
      if (!user) return
      setLoading(true)
      try {
        const { data, error } = await supabase
          .from('expense_entries')
          .select('*')
          .eq('user_id', user.id)
          .order('date', { ascending: false })

        if (error) throw error
        setExpenses(data || [])
      } catch (error) {
        console.error('Error fetching expenses:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchExpenses()
  }, [user])

  async function addExpense(entry: Partial<ExpenseEntry>) {
    if (!user) return

    try {
      const { data, error } = await supabase
        .from('expense_entries')
        .insert({
          ...entry,
          user_id: user.id,
        })
        .select()
        .single()

      if (error) throw error
      setExpenses([data, ...expenses])
      return data
    } catch (error) {
      console.error('Error adding expense:', error)
      throw error
    }
  }

  async function updateExpense(id: string, entry: Partial<ExpenseEntry>) {
    try {
      const { data, error } = await supabase
        .from('expense_entries')
        .update(entry)
        .eq('id', id)
        .select()
        .single()

      if (error) throw error
      setExpenses(expenses.map(item => item.id === id ? data : item))
      return data
    } catch (error) {
      console.error('Error updating expense:', error)
      throw error
    }
  }

  async function deleteExpense(id: string) {
    try {
      const { error } = await supabase
        .from('expense_entries')
        .delete()
        .eq('id', id)

      if (error) throw error
      setExpenses(expenses.filter(item => item.id !== id))
    } catch (error) {
      console.error('Error deleting expense:', error)
      throw error
    }
  }

  return { expenses, loading, addExpense, updateExpense, deleteExpense }
}
