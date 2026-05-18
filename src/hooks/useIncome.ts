import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useAuth } from './useAuth'
import { IncomeEntry } from '@/types'

export function useIncome() {
  const { user } = useAuth()
  const [income, setIncome] = useState<IncomeEntry[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) return

    async function fetchIncome() {
      if (!user) return
      setLoading(true)
      try {
        const { data, error } = await supabase
          .from('income_entries')
          .select('*')
          .eq('user_id', user.id)
          .order('date', { ascending: false })

        if (error) throw error
        setIncome(data || [])
      } catch (error) {
        console.error('Error fetching income:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchIncome()
  }, [user])

  async function addIncome(entry: Partial<IncomeEntry>) {
    if (!user) return

    try {
      const { data, error } = await supabase
        .from('income_entries')
        .insert({
          ...entry,
          user_id: user.id,
        })
        .select()
        .single()

      if (error) throw error
      setIncome([data, ...income])
      return data
    } catch (error) {
      console.error('Error adding income:', error)
      throw error
    }
  }

  async function updateIncome(id: string, entry: Partial<IncomeEntry>) {
    try {
      const { data, error } = await supabase
        .from('income_entries')
        .update(entry)
        .eq('id', id)
        .select()
        .single()

      if (error) throw error
      setIncome(income.map(item => item.id === id ? data : item))
      return data
    } catch (error) {
      console.error('Error updating income:', error)
      throw error
    }
  }

  async function deleteIncome(id: string) {
    try {
      const { error } = await supabase
        .from('income_entries')
        .delete()
        .eq('id', id)

      if (error) throw error
      setIncome(income.filter(item => item.id !== id))
    } catch (error) {
      console.error('Error deleting income:', error)
      throw error
    }
  }

  return { income, loading, addIncome, updateIncome, deleteIncome }
}
