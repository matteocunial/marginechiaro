export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          created_at: string
          updated_at: string
          full_name: string | null
          company_name: string
          company_sector: string | null
          company_vat: string | null
          company_size: string | null
          primary_goal: string | null
          logo_url: string | null
          onboarding_completed: boolean
          preferred_theme: string
          preferred_date_format: string
        }
        Insert: {
          id?: string
          created_at?: string
          updated_at?: string
          full_name?: string | null
          company_name?: string
          company_sector?: string | null
          company_vat?: string | null
          company_size?: string | null
          primary_goal?: string | null
          logo_url?: string | null
          onboarding_completed?: boolean
          preferred_theme?: string
          preferred_date_format?: string
        }
        Update: {
          id?: string
          created_at?: string
          updated_at?: string
          full_name?: string | null
          company_name?: string
          company_sector?: string | null
          company_vat?: string | null
          company_size?: string | null
          primary_goal?: string | null
          logo_url?: string | null
          onboarding_completed?: boolean
          preferred_theme?: string
          preferred_date_format?: string
        }
      }
      categories: {
        Row: {
          id: string
          user_id: string
          created_at: string
          name: string
          type: 'income' | 'expense'
          color: string | null
          sort_order: number
        }
        Insert: {
          id?: string
          user_id: string
          created_at?: string
          name: string
          type: 'income' | 'expense'
          color?: string | null
          sort_order?: number
        }
        Update: {
          id?: string
          user_id?: string
          created_at?: string
          name?: string
          type?: 'income' | 'expense'
          color?: string | null
          sort_order?: number
        }
      }
      clients: {
        Row: {
          id: string
          user_id: string
          created_at: string
          updated_at: string
          name: string
          vat_number: string | null
          email: string | null
          phone: string | null
          address: string | null
          notes: string | null
          is_archived: boolean
        }
        Insert: {
          id?: string
          user_id: string
          created_at?: string
          updated_at?: string
          name: string
          vat_number?: string | null
          email?: string | null
          phone?: string | null
          address?: string | null
          notes?: string | null
          is_archived?: boolean
        }
        Update: {
          id?: string
          user_id?: string
          created_at?: string
          updated_at?: string
          name?: string
          vat_number?: string | null
          email?: string | null
          phone?: string | null
          address?: string | null
          notes?: string | null
          is_archived?: boolean
        }
      }
      income_entries: {
        Row: {
          id: string
          user_id: string
          created_at: string
          updated_at: string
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
        Insert: {
          id?: string
          user_id: string
          created_at?: string
          updated_at?: string
          date: string
          description: string
          amount: number
          category_id?: string | null
          client_id?: string | null
          client_name_free?: string | null
          status?: 'collected' | 'pending' | 'partial'
          amount_collected?: number | null
          expected_date?: string | null
          payment_method?: 'cash' | 'transfer' | 'pos' | 'check' | 'other' | null
          notes?: string | null
        }
        Update: {
          id?: string
          user_id?: string
          created_at?: string
          updated_at?: string
          date?: string
          description?: string
          amount?: number
          category_id?: string | null
          client_id?: string | null
          client_name_free?: string | null
          status?: 'collected' | 'pending' | 'partial'
          amount_collected?: number | null
          expected_date?: string | null
          payment_method?: 'cash' | 'transfer' | 'pos' | 'check' | 'other' | null
          notes?: string | null
        }
      }
      expense_entries: {
        Row: {
          id: string
          user_id: string
          created_at: string
          updated_at: string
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
        Insert: {
          id?: string
          user_id: string
          created_at?: string
          updated_at?: string
          date: string
          description: string
          amount: number
          category_id?: string | null
          supplier?: string | null
          is_recurring?: boolean
          recurrence_frequency?: 'monthly' | 'quarterly' | 'yearly' | null
          next_occurrence?: string | null
          is_tax_deductible?: boolean
          notes?: string | null
        }
        Update: {
          id?: string
          user_id?: string
          created_at?: string
          updated_at?: string
          date?: string
          description?: string
          amount?: number
          category_id?: string | null
          supplier?: string | null
          is_recurring?: boolean
          recurrence_frequency?: 'monthly' | 'quarterly' | 'yearly' | null
          next_occurrence?: string | null
          is_tax_deductible?: boolean
          notes?: string | null
        }
      }
      user_sessions_log: {
        Row: {
          id: string
          user_id: string
          created_at: string
          last_active: string
          user_agent: string | null
          ip_hash: string | null
        }
        Insert: {
          id?: string
          user_id: string
          created_at?: string
          last_active?: string
          user_agent?: string | null
          ip_hash?: string | null
        }
        Update: {
          id?: string
          user_id?: string
          created_at?: string
          last_active?: string
          user_agent?: string | null
          ip_hash?: string | null
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}
