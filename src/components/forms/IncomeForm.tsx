import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import Input from '@/components/shared/Input'
import Button from '@/components/shared/Button'
import { useIncome } from '@/hooks/useIncome'
import { useCategories } from '@/hooks/useCategories'
import { useClients } from '@/hooks/useClients'
import { toast } from 'sonner'

const incomeSchema = z.object({
  date: z.string().min(1, 'La data è obbligatoria'),
  description: z.string().min(1, 'La descrizione è obbligatoria'),
  amount: z.string().min(1, "L'importo è obbligatorio"),
  category_id: z.string().optional(),
  client_id: z.string().optional(),
  client_name_free: z.string().optional(),
  status: z.enum(['collected', 'pending', 'partial']),
  amount_collected: z.string().optional(),
  expected_date: z.string().optional(),
  payment_method: z.enum(['cash', 'transfer', 'pos', 'check', 'other']).optional(),
  notes: z.string().optional(),
})

type IncomeFormData = z.infer<typeof incomeSchema>

interface IncomeFormProps {
  onSuccess?: () => void
  onCancel?: () => void
}

export default function IncomeForm({ onSuccess, onCancel }: IncomeFormProps) {
  const { addIncome } = useIncome()
  const { categories } = useCategories()
  const { clients } = useClients()

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<IncomeFormData>({
    resolver: zodResolver(incomeSchema),
    defaultValues: {
      date: new Date().toISOString().split('T')[0],
      status: 'collected',
    },
  })

  const status = watch('status')

  const onSubmit = async (data: IncomeFormData) => {
    try {
      await addIncome({
        date: data.date,
        description: data.description,
        amount: parseFloat(data.amount),
        category_id: data.category_id || undefined,
        client_id: data.client_id || undefined,
        client_name_free: data.client_name_free || undefined,
        status: data.status,
        amount_collected: data.amount_collected ? parseFloat(data.amount_collected) : undefined,
        expected_date: data.expected_date || undefined,
        payment_method: data.payment_method || undefined,
        notes: data.notes || undefined,
      })
      toast.success('Entrata aggiunta con successo')
      onSuccess?.()
    } catch (error: any) {
      toast.error(error.message || 'Errore durante l\'aggiunta dell\'entrata')
    }
  }

  const incomeCategories = categories.filter((c: any) => c.type === 'income')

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
        placeholder="Es. Fattura #123"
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
          {incomeCategories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-xs font-medium text-text-secondary mb-2">Cliente</label>
        <select
          {...register('client_id')}
          className="w-full h-9 bg-bg-elevated border border-border rounded-md px-3 text-sm text-text-primary focus:border-accent focus:outline-none transition-fast"
        >
          <option value="">Nessun cliente</option>
          {clients.map((client: any) => (
            <option key={client.id} value={client.id}>
              {client.name}
            </option>
          ))}
        </select>
      </div>

      <Input
        label="Nome cliente (se non in anagrafica)"
        {...register('client_name_free')}
        placeholder="Nome cliente"
      />

      <div>
        <label className="block text-xs font-medium text-text-secondary mb-2">Stato</label>
        <select
          {...register('status')}
          className="w-full h-9 bg-bg-elevated border border-border rounded-md px-3 text-sm text-text-primary focus:border-accent focus:outline-none transition-fast"
        >
          <option value="collected">Incassato</option>
          <option value="pending">In attesa</option>
          <option value="partial">Parziale</option>
        </select>
      </div>

      {status === 'partial' && (
        <Input
          label="Importo incassato (€)"
          type="number"
          step="0.01"
          min="0"
          {...register('amount_collected')}
          placeholder="0.00"
          error={errors.amount_collected?.message}
        />
      )}

      {(status === 'pending' || status === 'partial') && (
        <Input
          label="Data prevista incasso"
          type="date"
          {...register('expected_date')}
        />
      )}

      <div>
        <label className="block text-xs font-medium text-text-secondary mb-2">Metodo di pagamento</label>
        <select
          {...register('payment_method')}
          className="w-full h-9 bg-bg-elevated border border-border rounded-md px-3 text-sm text-text-primary focus:border-accent focus:outline-none transition-fast"
        >
          <option value="">Seleziona</option>
          <option value="cash">Contanti</option>
          <option value="transfer">Bonifico</option>
          <option value="pos">POS</option>
          <option value="check">Assegno</option>
          <option value="other">Altro</option>
        </select>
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
          {isSubmitting ? 'Salvataggio...' : 'Salva entrata'}
        </Button>
      </div>
    </form>
  )
}
