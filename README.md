# MargineChiaro

Pannello di controllo finanziario per piccole e medie imprese italiane (PMI) che non hanno un CFO interno.

## Caratteristiche

- **Dashboard intelligente** con KPI chiari, alert automatici e analisi delle tendenze
- **Gestione entrate** con inserimento manuale, import CSV ed esportazione
- **Gestione spese** con supporto per spese ricorrenti e categorizzazione
- **Anagrafica clienti** con calcolo automatico dello stato di pagamento
- **Previsioni di cassa** a 90 giorni con simulatore "E se..."
- **Report periodici** scaricabili in PDF
- **Autenticazione sicura** con Supabase Auth
- **Design professionale** ispirato a Linear, Raycast e Vercel

## Stack Tecnologico

- **Frontend**: React + TypeScript + Vite
- **Styling**: Tailwind CSS v4
- **Componenti UI**: shadcn/ui
- **Grafici**: Recharts
- **Backend / DB / Auth**: Supabase (PostgreSQL + Auth + RLS)
- **State management**: Zustand
- **Form**: React Hook Form + Zod
- **Date**: date-fns (locale `it`)
- **Routing**: React Router v6
- **Deploy**: Vercel

## Prerequisiti

- Node.js 18+ 
- npm o yarn
- Account Supabase gratuito

## Setup

### 1. Clone il repository

```bash
git clone <repository-url>
cd marginechiaro
```

### 2. Installa le dipendenze

```bash
npm install
```

### 3. Configura Supabase

1. Crea un nuovo progetto su [supabase.com](https://supabase.com)
2. Vai in Settings > API e copia:
   - Project URL
   - anon public key
3. Esegui la migration del database:

```bash
# Copia il contenuto di supabase/migrations/001_initial_schema.sql
# Eseguilo nell'SQL Editor di Supabase
```

### 4. Configura le variabili d'ambiente

Crea un file `.env.local` nella radice del progetto:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

### 5. Avvia il server di sviluppo

```bash
npm run dev
```

L'applicazione sarà disponibile su `http://localhost:5173`

## Struttura del Progetto

```
marginechiaro/
├── public/                 # Asset statici
├── src/
│   ├── assets/            # Immagini, icone
│   ├── components/        # Componenti React
│   │   ├── ui/           # Componenti base shadcn/ui
│   │   ├── layout/       # Sidebar, Topbar, PageLayout
│   │   ├── shared/       # Componenti riutilizzabili
│   │   ├── charts/       # Wrapper per Recharts
│   │   └── forms/        # Form componenti
│   ├── hooks/            # Custom React hooks
│   ├── lib/              # Utility functions
│   ├── pages/            # Pagine dell'applicazione
│   ├── store/            # Zustand stores
│   └── types/            # TypeScript types
├── supabase/
│   └── migrations/       # Database migrations
├── .env.local           # Variabili d'ambiente (non committare)
├── .env.example         # Esempio variabili d'ambiente
├── vercel.json          # Configurazione Vercel
└── package.json         # Dipendenze
```

## Funzionalità Implementate

### ✅ Completato
- [x] Setup progetto React + Vite + TypeScript
- [x] Configurazione Tailwind CSS con design system custom
- [x] Setup shadcn/ui components
- [x] Schema database Supabase con RLS
- [x] Autenticazione (login/registrazione/reset password)
- [x] Onboarding wizard
- [x] Dashboard con KPI e alert
- [x] Gestione entrate (lista, placeholder form)
- [x] Gestione spese (lista, placeholder form)
- [x] Anagrafica clienti (placeholder)
- [x] Previsioni di cassa (placeholder)
- [x] Report (placeholder)
- [x] Impostazioni (profilo, azienda, sicurezza, preferenze)
- [x] Router con tutte le rotte
- [x] Security headers per Vercel

### 🚧 Da Completare
- [ ] Form completi per entrate/spese
- [ ] Implementazione grafici con Recharts
- [ ] Import/Export CSV
- [ ] PDF generation per report
- [ ] Hook per clients e categories
- [ ] 2FA implementation
- [ ] Test RLS policies
- [ ] Deploy su Vercel

## Sicurezza

### Row Level Security (RLS)
Tutte le tabelle hanno RLS abilitato. Gli utenti possono leggere e modificare solo i propri dati.

### Headers di Sicurezza
Configurati in `vercel.json`:
- X-Frame-Options: DENY
- X-Content-Type-Options: nosniff
- X-XSS-Protection: 1; mode=block
- Content-Security-Policy
- Strict-Transport-Security

### Best Practices
- Nessuna API key nel frontend (solo ANON_KEY di Supabase)
- Validazione input con Zod
- Sanitizzazione automatica con React
- Rate limiting su Supabase Auth

## Deploy su Vercel

1. Push del codice su GitHub
2. Importa il progetto su Vercel
3. Configura le environment variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. Deploy automatico

## Licenza

MIT

## Supporto

Per problemi o domande, apri una issue su GitHub.
