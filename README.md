# Cash Sparkle App

A modern, intuitive personal finance management application built with React and TypeScript. Track your spending, visualize financial insights, and manage transactions effortlessly.

## Features

- 📊 **Dashboard** - Real-time financial overview with balance charts and spending analytics
- 💰 **Transaction Management** - Create, view, and organize financial transactions
- 📈 **Spending Analysis** - Visual breakdown of spending categories with interactive pie charts
- 🎯 **Insights** - Detailed financial metrics and spending trends
- ✨ **Responsive Design** - Works seamlessly on desktop and mobile devices

## Tech Stack

- **Frontend:** React 18 + TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui
- **State Management:** Zustand
- **Testing:** Vitest + Playwright
- **Code Quality:** ESLint

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or bun

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:8080 in your browser
```

## Available Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build for production |
| `npm run build:dev` | Build in development mode |
| `npm run preview` | Preview production build locally |
| `npm run test` | Run tests once |
| `npm run test:watch` | Run tests in watch mode |
| `npm run lint` | Check code quality with ESLint |

## Project Structure

```
src/
├── components/        # Reusable UI components
│   ├── dashboard/    # Dashboard-related components
│   ├── transactions/ # Transaction management
│   ├── layout/       # Layout components
│   └── ui/           # shadcn/ui components
├── hooks/            # Custom React hooks
├── lib/              # Utility functions
├── pages/            # Page components
├── store/            # State management (Zustand)
└── test/             # Test files
```

## Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss proposed changes.
