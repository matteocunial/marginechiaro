import { useState } from 'react'
import PageLayout from '@/components/layout/PageLayout'
import Button from '@/components/shared/Button'
import Card from '@/components/shared/Card'
import Input from '@/components/shared/Input'
import LoadingSpinner from '@/components/shared/LoadingSpinner'
import { useAuth } from '@/hooks/useAuth'
import { toast } from 'sonner'
import { User, Building2, Shield, Palette, Trash2 } from 'lucide-react'

type SettingsTab = 'profile' | 'company' | 'security' | 'preferences'

export default function Settings() {
  const [activeTab, setActiveTab] = useState<SettingsTab>('profile')
  const [loading, setLoading] = useState(false)
  const { user, profile, signOut } = useAuth()

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    // TODO: Implement profile update
    setTimeout(() => {
      setLoading(false)
      toast.success('Profilo aggiornato')
    }, 1000)
  }

  const handleDeleteAccount = async () => {
    if (confirm('Sei sicuro di voler eliminare il tuo account? Questa azione è irreversibile.')) {
      if (confirm('Digita il nome della tua azienda per confermare: ' + (profile?.company_name || ''))) {
        toast.error('Funzionalità non ancora implementata')
      }
    }
  }

  const tabs = [
    { id: 'profile' as SettingsTab, label: 'Profilo', icon: User },
    { id: 'company' as SettingsTab, label: 'Azienda', icon: Building2 },
    { id: 'security' as SettingsTab, label: 'Sicurezza', icon: Shield },
    { id: 'preferences' as SettingsTab, label: 'Preferenze', icon: Palette },
  ]

  return (
    <PageLayout breadcrumb="Impostazioni">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-semibold text-text-primary">Impostazioni</h1>
          <p className="text-text-secondary mt-1">Gestisci il tuo account e le preferenze</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <nav className="space-y-1">
                {tabs.map((tab) => {
                  const Icon = tab.icon
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-fast ${
                        activeTab === tab.id
                          ? 'bg-accent-muted text-accent'
                          : 'text-text-secondary hover:bg-bg-elevated hover:text-text-primary'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {tab.label}
                    </button>
                  )
                })}
              </nav>
            </Card>
          </div>

          {/* Content */}
          <div className="lg:col-span-3">
            {activeTab === 'profile' && (
              <Card>
                <div className="space-y-6">
                  <div>
                    <h2 className="text-lg font-medium text-text-primary mb-2">Profilo personale</h2>
                    <p className="text-sm text-text-secondary">Aggiorna le tue informazioni personali</p>
                  </div>

                  <form onSubmit={handleSaveProfile} className="space-y-4">
                    <Input
                      label="Nome completo"
                      defaultValue={profile?.full_name || ''}
                      placeholder="Mario Rossi"
                    />
                    <Input
                      label="Email"
                      type="email"
                      defaultValue={user?.email || ''}
                      disabled
                      placeholder="mario@esempio.it"
                    />
                    <Button type="submit" disabled={loading}>
                      {loading ? 'Salvataggio...' : 'Salva modifiche'}
                    </Button>
                  </form>
                </div>
              </Card>
            )}

            {activeTab === 'company' && (
              <Card>
                <div className="space-y-6">
                  <div>
                    <h2 className="text-lg font-medium text-text-primary mb-2">Informazioni azienda</h2>
                    <p className="text-sm text-text-secondary">Gestisci i dati della tua azienda</p>
                  </div>

                  <form onSubmit={handleSaveProfile} className="space-y-4">
                    <Input
                      label="Nome azienda"
                      defaultValue={profile?.company_name || ''}
                      placeholder="La tua azienda S.r.l."
                    />
                    <Input
                      label="Partita IVA"
                      defaultValue={profile?.company_vat || ''}
                      placeholder="IT12345678901"
                    />
                    <Button type="submit" disabled={loading}>
                      {loading ? 'Salvataggio...' : 'Salva modifiche'}
                    </Button>
                  </form>
                </div>
              </Card>
            )}

            {activeTab === 'security' && (
              <Card>
                <div className="space-y-6">
                  <div>
                    <h2 className="text-lg font-medium text-text-primary mb-2">Sicurezza</h2>
                    <p className="text-sm text-text-secondary">Gestisci la sicurezza del tuo account</p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h3 className="text-sm font-medium text-text-primary mb-2">Cambia password</h3>
                      <div className="space-y-3">
                        <Input
                          type="password"
                          label="Password attuale"
                          placeholder="••••••••"
                        />
                        <Input
                          type="password"
                          label="Nuova password"
                          placeholder="••••••••"
                        />
                        <Input
                          type="password"
                          label="Conferma nuova password"
                          placeholder="••••••••"
                        />
                        <Button>Aggiorna password</Button>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-border">
                      <h3 className="text-sm font-medium text-text-primary mb-2">Autenticazione a due fattori</h3>
                      <p className="text-sm text-text-secondary mb-3">Proteggi il tuo account con 2FA</p>
                      <Button variant="secondary">Configura 2FA</Button>
                    </div>

                    <div className="pt-4 border-t border-border">
                      <h3 className="text-sm font-medium text-text-primary mb-2">Sessioni attive</h3>
                      <p className="text-sm text-text-secondary mb-3">Gestisci le sessioni attive sui tuoi dispositivi</p>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between p-3 bg-bg-elevated rounded-md">
                          <div>
                            <div className="text-sm text-text-primary">Chrome su macOS</div>
                            <div className="text-xs text-text-tertiary">Attiva ora • Roma, Italia</div>
                          </div>
                          <Button variant="secondary">
                            Revoca
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            )}

            {activeTab === 'preferences' && (
              <Card>
                <div className="space-y-6">
                  <div>
                    <h2 className="text-lg font-medium text-text-primary mb-2">Preferenze</h2>
                    <p className="text-sm text-text-secondary">Personalizza l'esperienza dell'app</p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h3 className="text-sm font-medium text-text-primary mb-2">Tema</h3>
                      <div className="flex gap-2">
                        <Button variant="secondary">Scuro</Button>
                        <Button variant="secondary">Chiaro</Button>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-sm font-medium text-text-primary mb-2">Formato data</h3>
                      <select className="w-full h-9 bg-bg-elevated border border-border rounded-md px-3 text-sm text-text-primary focus:border-accent focus:outline-none transition-fast">
                        <option>GG/MM/AAAA</option>
                        <option>AAAA-MM-GG</option>
                      </select>
                    </div>

                    <div>
                      <h3 className="text-sm font-medium text-text-primary mb-2">Lingua</h3>
                      <select className="w-full h-9 bg-bg-elevated border border-border rounded-md px-3 text-sm text-text-primary focus:border-accent focus:outline-none transition-fast" disabled>
                        <option>Italiano</option>
                      </select>
                      <p className="text-xs text-text-tertiary mt-1">Altre lingue in arrivo</p>
                    </div>
                  </div>
                </div>
              </Card>
            )}

            {/* Danger Zone */}
            <Card className="mt-6 border-danger">
              <div className="space-y-4">
                <div>
                  <h2 className="text-lg font-medium text-danger mb-2">Zona pericolosa</h2>
                  <p className="text-sm text-text-secondary">Azioni irreversibili sul tuo account</p>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-medium text-text-primary">Elimina account</h3>
                    <p className="text-xs text-text-tertiary">Elimina permanentemente tutti i tuoi dati</p>
                  </div>
                  <Button variant="secondary" onClick={handleDeleteAccount} className="text-danger border-danger hover:bg-danger-muted">
                    <Trash2 className="w-4 h-4 mr-2" />
                    Elimina account
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </PageLayout>
  )
}
