import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import Input from '@/components/shared/Input'
import Button from '@/components/shared/Button'
import { toast } from 'sonner'

type AuthMode = 'login' | 'register' | 'forgot-password'

export default function Login() {
  const [mode, setMode] = useState<AuthMode>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [loading, setLoading] = useState(false)
  const { signIn, signUp, resetPassword } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      if (mode === 'login') {
        await signIn(email, password)
        toast.success('Accesso effettuato con successo')
        navigate('/dashboard')
      } else if (mode === 'register') {
        await signUp(email, password, fullName)
        toast.success('Registrazione completata. Controlla la tua email per verificare l\'account.')
        setMode('login')
      } else if (mode === 'forgot-password') {
        await resetPassword(email)
        toast.success('Email di reset inviata. Controlla la tua casella di posta.')
        setMode('login')
      }
    } catch (error: any) {
      toast.error(error.message || 'Si è verificato un errore')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-bg-base p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-semibold text-text-primary mb-2">MargineChiaro</h1>
          <p className="text-text-secondary">
            {mode === 'login' && 'Accedi al tuo pannello di controllo finanziario'}
            {mode === 'register' && 'Crea il tuo account gratuito'}
            {mode === 'forgot-password' && 'Recupera la tua password'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <Input
              label="Nome completo"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
              placeholder="Mario Rossi"
            />
          )}

          <Input
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="mario@esempio.it"
          />

          {mode !== 'forgot-password' && (
            <Input
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="••••••••"
              minLength={8}
            />
          )}

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? 'Caricamento...' : mode === 'login' ? 'Accedi' : mode === 'register' ? 'Registrati' : 'Invia email di reset'}
          </Button>
        </form>

        <div className="mt-6 text-center text-sm">
          {mode === 'login' && (
            <>
              <button
                type="button"
                onClick={() => setMode('forgot-password')}
                className="text-accent hover:underline"
              >
                Password dimenticata?
              </button>
              <p className="mt-2 text-text-secondary">
                Non hai un account?{' '}
                <button
                  type="button"
                  onClick={() => setMode('register')}
                  className="text-accent hover:underline"
                >
                  Registrati
                </button>
              </p>
            </>
          )}

          {mode === 'register' && (
            <p className="text-text-secondary">
              Hai già un account?{' '}
              <button
                type="button"
                onClick={() => setMode('login')}
                className="text-accent hover:underline"
              >
                Accedi
              </button>
            </p>
          )}

          {mode === 'forgot-password' && (
            <button
              type="button"
              onClick={() => setMode('login')}
              className="text-accent hover:underline"
            >
              Torna al login
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
