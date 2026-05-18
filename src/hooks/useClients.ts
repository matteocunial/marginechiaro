import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useAuth } from './useAuth'
import { Client } from '@/types'

export function useClients() {
  const { user } = useAuth()
  const [clients, setClients] = useState<Client[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) return

    async function fetchClients() {
      if (!user) return
      setLoading(true)
      try {
        const { data, error } = await supabase
          .from('clients')
          .select('*')
          .eq('user_id', user.id)
          .order('name', { ascending: true })

        if (error) throw error
        setClients(data || [])
      } catch (error) {
        console.error('Error fetching clients:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchClients()
  }, [user])

  async function addClient(client: Partial<Client>) {
    if (!user) return

    try {
      const { data, error } = await supabase
        .from('clients')
        .insert({
          ...client,
          user_id: user.id,
        })
        .select()
        .single()

      if (error) throw error
      setClients([...clients, data])
      return data
    } catch (error) {
      console.error('Error adding client:', error)
      throw error
    }
  }

  async function updateClient(id: string, client: Partial<Client>) {
    try {
      const { data, error } = await supabase
        .from('clients')
        .update(client)
        .eq('id', id)
        .select()
        .single()

      if (error) throw error
      setClients(clients.map((item) => (item.id === id ? data : item)))
      return data
    } catch (error) {
      console.error('Error updating client:', error)
      throw error
    }
  }

  async function deleteClient(id: string) {
    try {
      const { error } = await supabase
        .from('clients')
        .delete()
        .eq('id', id)

      if (error) throw error
      setClients(clients.filter((item) => item.id !== id))
    } catch (error) {
      console.error('Error deleting client:', error)
      throw error
    }
  }

  return { clients, loading, addClient, updateClient, deleteClient }
}
