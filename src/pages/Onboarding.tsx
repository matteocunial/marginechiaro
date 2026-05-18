import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import { supabase } from '@/lib/supabase'
import Input from '@/components/shared/Input'
import Button from '@/components/shared/Button'
import Card from '@/components/shared/Card'
import { toast } from 'sonner'

const SECTORS = [
  'Artigianato',
  'Commercio',
  'Servizi',
  'Edilizia',
  'Ristorazione',
  'Professionale',
  'Altro',
]

const COMPANY_SIZES = [
  { value: 'Solo', label: 'Solo io' },
  { value: '2-5', label: '2-5 dipendenti' },
  { value: '6-15', label: '6-15 dipendenti' },
  { value: '16-50', label: '16-50 dipendenti' },
]

const GOALS = [
  { value: 'cashflow', label: 'Tenere traccia del cash flow' },
  { value: 'margini', label: 'Capire i margini' },
  { value: 'morosi', label: 'Monitorare i clienti morosi' },
  { value: 'tutto', label: 'Tutto insieme' },
]

export default function Onboarding() {
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const { user, profile } = useAuth()
  const navigate = useNavigate()

  // Step 1: Company info
  const [companyName, setCompanyName] = useState('')
  const [sector, setSector] = useState('')
  const [companySize, setCompanySize] = useState('')

  // Step 2: Goals
  const [primaryGoal, setPrimaryGoal] = useState('')

  const handleNext = async () => {
    if (step === 1) {
      if (!companyName || !sector || !companySize) {
        toast.error('Compila tutti i campi')
        return
      }
      setStep(2)
    } else if (step === 2) {
      if (!primaryGoal) {
        toast.error('Seleziona un obiettivo')
        return
      }
      await completeOnboarding()
    }
  }

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1)
    }
  }

  const completeOnboarding = async () => {
    if (!user) return

    setLoading(true)
    try {
      // Update profile
      const { error: profileError } = await supabase
        .from('profiles')
        .update({
          company_name: companyName,
          company_sector: sector,
          company_size: companySize,
          primary_goal: primaryGoal,
          onboarding_completed: true,
        })
        .eq('id', user.id)

      if (profileError) throw profileError

      // Insert default categories
      const { error: categoriesError } = await supabase.rpc('insert_default_categories', {
        user_id: user.id,
        sector: sector,
      })

      if (categoriesError) {
        console.error('Error inserting default categories:', categoriesError)
        // Don't throw error, continue anyway
      }

      toast.success('Benvenuto in MargineChiaro!')
      navigate('/dashboard')
    } catch (error: any) {
      toast.error(error.message || 'Si è verificato un errore')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-bg-base flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="mb-8">
          <h1 className="text-3xl font-semibold text-text-primary mb-2">Benvenuto!</h1>
          <p className="text-text-secondary">Configura il tuo account in pochi passaggi</p>
        </div>

        {/* Progress bar */}
        <div className="mb-8">
          <div className="flex gap-2">
            <div className={`flex-1 h-1 rounded ${step >= 1 ? 'bg-accent' : 'bg-border'}`} />
            <div className={`flex-1 h-1 rounded ${step >= 2 ? 'bg-accent' : 'bg-border'}`} />
          </div>
        </div>

        <Card>
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-medium text-text-primary mb-4">Informazioni azienda</h2>
                <div className="space-y-4">
                  <Input
                    label="Nome azienda"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="La tua azienda S.r.l."
                  />

                  <div>
                    <label className="block text-xs font-medium text-text-secondary mb-2">
                      Settore
                    </label>
                    <select
                      value={sector}
                      onChange={(e) => setSector(e.target.value)}
                      className="w-full h-9 bg-bg-elevated border border-border rounded-md px-3 text-sm text-text-primary focus:border-accent focus:outline-none transition-fast"
                    >
                      <option value="">Seleziona settore</option>
                      {SECTORS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-text-secondary mb-2">
                      Dimensione azienda
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {COMPANY_SIZES.map((size) => (
                        <button
                          key={size.value}
                          type="button"
                          onClick={() => setCompanySize(size.value)}
                          className={`p-3 rounded-md border text-sm transition-fast ${
                            companySize === size.value
                              ? 'border-accent bg-accent-muted text-accent'
                              : 'border-border bg-bg-elevated text-text-secondary hover:border-border-strong'
                          }`}
                        >
                          {size.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-medium text-text-primary mb-4">Qual è il tuo obiettivo principale?</h2>
                <div className="space-y-2">
                  {GOALS.map((goal) => (
                    <button
                      key={goal.value}
                      type="button"
                      onClick={() => setPrimaryGoal(goal.value)}
                      className={`w-full p-4 rounded-md border text-left transition-fast ${
                        primaryGoal === goal.value
                          ? 'border-accent bg-accent-muted text-accent'
                          : 'border-border bg-bg-elevated text-text-secondary hover:border-border-strong'
                      }`}
                    >
                      <span className="text-sm font-medium">{goal.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div className="flex gap-3 mt-8 pt-6 border-t border-border">
            {step > 1 && (
              <Button variant="secondary" onClick={handleBack} disabled={loading}>
                Indietro
              </Button>
            )}
            <Button onClick={handleNext} disabled={loading} className="flex-1">
              {loading ? 'Caricamento...' : step === 2 ? 'Completa configurazione' : 'Avanti'}
            </Button>
          </div>
        </Card>
      </div>
    </div>
  )
}
