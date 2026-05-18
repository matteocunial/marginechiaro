import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useAuth } from './useAuth'
import { Category } from '@/types'

export function useCategories() {
  const { user } = useAuth()
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) return

    async function fetchCategories() {
      if (!user) return
      setLoading(true)
      try {
        const { data, error } = await supabase
          .from('categories')
          .select('*')
          .eq('user_id', user.id)
          .order('sort_order', { ascending: true })

        if (error) throw error
        setCategories(data || [])
      } catch (error) {
        console.error('Error fetching categories:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchCategories()
  }, [user])

  async function addCategory(category: Partial<Category>) {
    if (!user) return

    try {
      const { data, error } = await supabase
        .from('categories')
        .insert({
          ...category,
          user_id: user.id,
        })
        .select()
        .single()

      if (error) throw error
      setCategories([...categories, data])
      return data
    } catch (error) {
      console.error('Error adding category:', error)
      throw error
    }
  }

  async function updateCategory(id: string, category: Partial<Category>) {
    try {
      const { data, error } = await supabase
        .from('categories')
        .update(category)
        .eq('id', id)
        .select()
        .single()

      if (error) throw error
      setCategories(categories.map((item) => (item.id === id ? data : item)))
      return data
    } catch (error) {
      console.error('Error updating category:', error)
      throw error
    }
  }

  async function deleteCategory(id: string) {
    try {
      const { error } = await supabase
        .from('categories')
        .delete()
        .eq('id', id)

      if (error) throw error
      setCategories(categories.filter((item) => item.id !== id))
    } catch (error) {
      console.error('Error deleting category:', error)
      throw error
    }
  }

  return { categories, loading, addCategory, updateCategory, deleteCategory }
}
