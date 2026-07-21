# IDBI Sutra

AI-powered credit intelligence platform for MSMEs. IDBI Sutra turns fragmented financial data into trusted lending intelligence through financial identity, explainable underwriting, and continuous portfolio monitoring.

## Features

### MSME Portal
- **Dashboard** — Business overview, health score, and quick actions
- **Financial Identity** — Unified view of GST, banking, UPI, and EPFO data
- **Financial Health Card** — Creditworthiness score with breakdown by category
- **Loan Readiness** — Assessment of eligibility and recommended loan amounts
- **Apply for Loan** — Working capital, equipment, and term loan applications
- **Financial Coach** — Personalized recommendations to improve financial health
- **Notifications** — Alerts and updates on applications and portfolio health

### Credit Officer Portal
- **Dashboard** — Portfolio metrics and pending review queue
- **Applications** — Browse and manage loan applications
- **Workspace** — Detailed application review with AI-assisted underwriting
- **Monitoring** — Portfolio risk tracking and early warning alerts

### Admin Portal
- **Dashboard** — System-wide overview and administration

## Tech Stack

- [Next.js 13](https://nextjs.org/) (App Router)
- [React 18](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/) + [Radix UI](https://www.radix-ui.com/)
- [Framer Motion](https://www.framer.com/motion/) — animations
- [Recharts](https://recharts.org/) — data visualization
- [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/) — form validation

## Getting Started

### Prerequisites

- Node.js 18+
- npm, yarn, or pnpm

### Installation

```bash
git clone <repository-url>
cd IDBI
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Other Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm run start` | Serve production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript type checking |

## Project Structure

```
app/
├── page.tsx                  # Landing page
├── auth/                     # Sign in & sign up
├── msme/                     # MSME business portal
├── officer/                  # Credit officer portal
└── admin/                    # Admin portal
components/
├── ui/                       # shadcn/ui components
├── msme-sidebar.tsx
├── credit-officer-sidebar.tsx
└── ...
lib/
├── types.ts                  # Shared TypeScript types
└── utils.ts                  # Utility functions
```

## User Roles

Sign in at `/auth/signin` and select a role to access the corresponding portal:

| Role | Route |
|------|-------|
| MSME Business | `/msme/dashboard` |
| Credit Officer | `/officer/dashboard` |
| Admin | `/admin/dashboard` |

## Deployment

The project is configured for [Netlify](https://www.netlify.com/) via `netlify.toml` with the `@netlify/plugin-nextjs` plugin.

```bash
npm run build
```

## License

Private — IDBI Bank.
