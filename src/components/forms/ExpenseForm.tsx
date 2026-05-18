import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import Input from '@/components/shared/Input'
import Button from '@/components/shared/Button'
import { useExpenses } from '@/hooks/useExpenses'
import { useCategories } from '@/hooks/useCategories'
import { toast } from 'sonner'

const expenseSchema = z.object({
  date: z.string().min(1, 'La data è obbligatoria'),
  description: z.string().min(1, 'La descrizione è obbligatoria'),
  amount: z.string().min(1, "L'importo è obbligatorio"),
  category_id: z.string().optional(),
  supplier: z.string().optional(),
  is_recurring: z.boolean().optional(),
  recurrence_frequency: z.enum(['monthly', 'quarterly', 'yearly']).optional(),
  next_occurrence: z.string().optional(),
  is_tax_deductible: z.boolean().optional(),
  notes: z.string().optional(),
})

type ExpenseFormData = z.infer<typeof expenseSchema>

interface ExpenseFormProps {
  onSuccess?: () => void
  onCancel?: () => void
}

export default function ExpenseForm({ onSuccess, onCancel }: ExpenseFormProps) {
  const { addExpense } = useExpenses()
  const { categories } = useCategories()

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ExpenseFormData>({
    resolver: zodResolver(expenseSchema),
    defaultValues: {
      date: new Date().toISOString().split('T')[0],
      is_recurring: false,
      is_tax_deductible: false,
    },
  })

  const isRecurring = watch('is_recurring')

  const onSubmit = async (data: ExpenseFormData) => {
    try {
      await addExpense({
        date: data.date,
        description: data.description,
        amount: parseFloat(data.amount),
        category_id: data.category_id || undefined,
        supplier: data.supplier || undefined,
        is_recurring: data.is_recurring,
        recurrence_frequency: data.is_recurring ? data.recurrence_frequency : undefined,
        next_occurrence: data.is_recurring ? data.next_occurrence : undefined,
        is_tax_deductible: data.is_tax_deductible,
        notes: data.notes || undefined,
      })
      toast.success('Spesa aggiunta con successo')
      onSuccess?.()
    } catch (error: any) {
      toast.error(error.message || 'Errore durante l\'aggiunta della spesa')
    }
  }

  const expenseCategories = categories.filter((c: any) => c.type === 'expense')

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input
        label="Data"
        type="date"
        {...register('date')}
        error={errors.date?.message}
      />

      <Input
        label="Descrizione"
        {...register('description')}
        placeholder="Es. Affitto ufficio"
        error={errors.description?.message}
      />

      <Input
        label="Importo (€)"
        type="number"
        step="0.01"
        min="0"
        {...register('amount')}
        placeholder="0.00"
        error={errors.amount?.message}
      />

      <div>
        <label className="block text-xs font-medium text-text-secondary mb-2">Categoria</label>
        <select
          {...register('category_id')}
          className="w-full h-9 bg-bg-elevated border border-border rounded-md px-3 text-sm text-text-primary focus:border-accent focus:outline-none transition-fast"
        >
          <option value="">Nessuna categoria</option>
          {expenseCategories.map((cat: any) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      <Input
        label="Fornitore"
        {...register('supplier')}
        placeholder="Nome fornitore"
      />

      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          {...register('is_recurring')}
          className="w-4 h-4 accent-accent"
        />
        <label className="text-sm text-text-primary">Spesa ricorrente</label>
      </div>

      {isRecurring && (
        <>
          <div>
            <label className="block text-xs font-medium text-text-secondary mb-2">Frequenza</label>
            <select
              {...register('recurrence_frequency')}
              className="w-full h-9 bg-bg-elevated border border-border rounded-md px-3 text-sm text-text-primary focus:border-accent focus:outline-none transition-fast"
            >
              <option value="monthly">Mensile</option>
              <option value="quarterly">Trimestrale</option>
              <option value="yearly">Annuale</option>
            </select>
          </div>

          <Input
            label="Prossima occorrenza"
            type="date"
            {...register('next_occurrence')}
          />
        </>
      )}

      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          {...register('is_tax_deductible')}
          className="w-4 h-4 accent-accent"
        />
        <label className="text-sm text-text-primary">Detraibile fiscalmente</label>
      </div>

      <Input
        label="Note"
        {...register('notes')}
        placeholder="Note aggiuntive..."
      />

      <div className="flex gap-3 pt-4">
        {onCancel && (
          <Button type="button" variant="secondary" onClick={onCancel}>
            Annulla
          </Button>
        )}
        <Button type="submit" disabled={isSubmitting} className="flex-1">
          {isSubmitting ? 'Salvataggio...' : 'Salva spesa'}
        </Button>
      </div>
    </form>
  )
}
