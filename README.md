# Akerley Technologies Demo

A demo application for **Akerley Technologies**, an electrical construction company specializing in low voltage cabling, nurse call systems, and paging systems.

## Features

### Mobile App
- **Projects View**: Browse active projects with Fieldwire document links
- **Time Entry**: Log time for yourself or your crew
- **Expenses**: Track and submit expenses with receipt photos
- **T&M Tickets**: Create Time & Materials tickets with client signatures
- **Approvals**: Review and approve submissions (Owner, Office Manager, Project Manager)
- **Billing Milestones**: Mark projects ready for 50% or final billing from the field

### Web Dashboard
- **Jobs Overview**: Monitor project budgets, costs, and status
- **Billing Workflow**: 
  - Mark projects "Ready for 50% Billing" or "Ready for Final Billing"
  - Office manager marks as billed after invoicing externally
  - Archive completed projects
- **Approvals**: Review time entries, expenses, and T&M tickets
- **Labor Analysis**: Track employee hours and wages
- **Fieldwire Integration**: Quick links to project documents

## Roles

| Role | Description | Key Permissions |
|------|-------------|-----------------|
| **Owner** (Bruce Akerley) | Business owner | Full admin, all approvals, billing milestones |
| **Office Manager** (Lesley Shaw) | Admin/billing | Approvals, mark as billed, archive projects |
| **Project Manager** (Rich Frampton) | Field PM | Approvals, T&M, crew time, billing milestones |
| **Field Staff** (John Smith) | Field worker | Own time/expenses, T&M, view projects |

## Billing Workflow

1. **50% Billing (after rough-in)**
   - Owner or PM marks project "Ready for 50% Billing"
   - System notifies Office Manager (mocked as toast)
   - Office Manager creates invoice in external system
   - Office Manager marks as "50% Billed" in app

2. **Final Billing (project complete)**
   - Owner or PM marks project "Ready for Final Billing"
   - Office Manager creates final invoice externally
   - Office Manager marks as "Final Billed"
   - Office Manager archives project → disappears from active list

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Styling**: Tailwind CSS 4
- **Language**: TypeScript
- **Notifications**: Sonner (toast notifications)

## Brand Colors

- **Primary**: Orange (`#ea580c`)
- **Secondary**: Navy (`#1e3a5f`)

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

## Project Structure

```
app/
├── dashboard/           # Web dashboard pages
│   ├── approvals/      # Approval workflow
│   ├── new-job/        # Create new job form
│   └── time-tracking/  # Labor analysis
├── mobile/             # Mobile app pages
│   ├── approvals/      # Mobile approvals
│   ├── expenses/       # Expense tracking
│   ├── projects/       # Projects with Fieldwire links
│   ├── time-entry/     # Time logging
│   └── tm-ticket/      # T&M ticket creation
└── layout.tsx          # Root layout with providers

components/
├── DemoProvider.tsx    # Context for demo state
├── DemoSelector.tsx    # Landing page view selector
├── MobileHeader.tsx    # Mobile app header
├── MobileNav.tsx       # Mobile bottom navigation
├── PhoneMockup.tsx     # Phone frame for mobile demo
├── RoleSelectionModal.tsx  # User role picker
└── VoiceInput.tsx      # Voice input component

lib/
├── mockData.ts         # Mock employees, jobs, entries
├── rolePermissions.ts  # Role-based permission system
└── voiceParser.ts      # Voice input parsing
```

## Demo Users

- **Bruce Akerley** (Owner) - Full access to all features
- **Lesley Shaw** (Office Manager) - Admin, approvals, billing completion
- **Rich Frampton** (Project Manager) - Field PM with approval authority
- **John Smith** (Field Staff) - Basic field worker access

## Note

This is a demo environment. All data is simulated for demonstration purposes. Actual invoicing is handled in an external billing system - this app provides billing milestone signaling and workflow coordination between field and office teams.
