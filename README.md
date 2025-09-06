# 💰 Expense Tracker Frontend

A comprehensive personal finance management application built with Next.js 15, featuring advanced expense tracking, budget management, and financial analytics.

## 🌟 Features

### 📊 Core Financial Management
- **Account Management**: Multi-account support with detailed analytics
- **Transaction Tracking**: Real-time expense and income monitoring
- **Budget Planning**: Smart budget creation and tracking with alerts
- **Category Management**: Customizable expense categories
- **Merchant Tracking**: Vendor-wise expense analysis

### 📈 Analytics & Reporting
- **Interactive Charts**: Visual representation of spending patterns
- **Daily Reports**: Comprehensive daily financial summaries
- **Goal Tracking**: Financial goal setting and progress monitoring
- **Savings Analysis**: Savings trends and recommendations

### 🔄 Advanced Features
- **Recurring Transactions**: Automated recurring expense management
- **Bill Management**: Bill tracking and payment reminders
- **Loan Tracking**: Loan management with payment schedules
- **Reimbursements**: Expense reimbursement tracking
- **Collaboration**: Multi-user financial planning

### 🛡️ Security & User Experience
- **Secure Authentication**: Protected routes and secure data handling
- **PWA Support**: Progressive Web App capabilities
- **Responsive Design**: Mobile-first responsive interface
- **Real-time Notifications**: Instant updates and alerts
- **Calendar Integration**: Date-based financial planning

## 🚀 Tech Stack

### Frontend Framework
- **Next.js 15** - React framework with App Router
- **React 19** - Latest React with concurrent features
- **TypeScript** - Type-safe development
- **Turbopack** - Ultra-fast bundler for development

### UI & Styling
- **Tailwind CSS 4** - Utility-first CSS framework
- **Radix UI** - Accessible component primitives
- **Framer Motion** - Smooth animations and transitions
- **Lucide React** - Beautiful icon library
- **Headless UI** - Unstyled accessible components

### State Management & Data
- **Redux Toolkit** - Predictable state management
- **RTK Query** - Powerful data fetching and caching
- **React Hook Form** - Performant form handling
- **Zod** - TypeScript-first schema validation

### Charts & Visualization
- **Chart.js** - Flexible charting library
- **React Chart.js 2** - React wrapper for Chart.js
- **Date-fns** - Modern date utility library

### Development Tools
- **ESLint** - Code linting and formatting
- **Jest** - Unit testing framework
- **Cypress** - End-to-end testing
- **Testing Library** - Simple testing utilities

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 18+ 
- npm, yarn, pnpm, or bun
- Git

### Quick Start

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd expance-tracker-front
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   # or
   bun install
   ```

3. **Environment Setup**
   ```bash
   cp .env.example .env.local
   # Configure your environment variables
   ```

4. **Run development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   # or
   bun dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
expance-tracker-front/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── accounts/          # Account management
│   │   ├── auth/              # Authentication pages
│   │   ├── bills/             # Bill management
│   │   ├── budgets/           # Budget planning
│   │   ├── calendar/          # Calendar integration
│   │   ├── categories/        # Category management
│   │   ├── charts/            # Data visualization
│   │   ├── collaborations/    # Multi-user features
│   │   ├── daily-rojmel/      # Daily reports
│   │   ├── dashboard/         # Main dashboard
│   │   ├── goals/             # Financial goals
│   │   ├── loans/             # Loan tracking
│   │   ├── merchants/         # Merchant management
│   │   ├── notifications/     # Notification center
│   │   ├── profile/           # User profile
│   │   ├── recurring/         # Recurring transactions
│   │   ├── reimbursements/    # Reimbursement tracking
│   │   ├── reports/           # Financial reports
│   │   ├── savings/           # Savings analysis
│   │   ├── security/          # Security settings
│   │   ├── transactions/      # Transaction management
│   │   ├── layout.tsx         # Root layout
│   │   └── page.tsx           # Home page
│   ├── components/            # Reusable UI components
│   │   ├── ui/                # Base UI components
│   │   ├── forms/             # Form components
│   │   ├── charts/            # Chart components
│   │   └── [feature]/         # Feature-specific components
│   ├── hooks/                 # Custom React hooks
│   ├── lib/                   # Utility functions
│   │   ├── utils.ts           # General utilities
│   │   ├── validation.ts      # Form validation schemas
│   │   ├── security.ts        # Security utilities
│   │   └── apiUtils.ts        # API helper functions
│   ├── store/                 # Redux store configuration
│   │   ├── api/               # RTK Query API slices
│   │   ├── slices/            # Redux slices
│   │   └── index.ts           # Store configuration
│   └── types/                 # TypeScript type definitions
├── public/                    # Static assets
├── .next/                     # Next.js build output
├── package.json               # Dependencies and scripts
├── tsconfig.json              # TypeScript configuration
├── tailwind.config.js         # Tailwind CSS configuration
├── next.config.ts             # Next.js configuration
└── README.md                  # Project documentation
```

## 🔧 Available Scripts

```bash
# Development
npm run dev          # Start development server with Turbopack
npm run build        # Build for production with Turbopack
npm run start        # Start production server
npm run lint         # Run ESLint

# Testing
npm run test         # Run Jest tests
npm run test:watch   # Run tests in watch mode
npm run cypress      # Run Cypress e2e tests
```

## 🌐 Environment Variables

Create a `.env.local` file in the root directory:

```env
# API Configuration
NEXT_PUBLIC_API_URL=your_api_url
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Authentication
NEXT_PUBLIC_AUTH_SECRET=your_auth_secret

# Database (if applicable)
DATABASE_URL=your_database_url

# External Services
NEXT_PUBLIC_ANALYTICS_ID=your_analytics_id
```

## 🎨 Key Features Walkthrough

### Dashboard
- Real-time financial overview
- Quick action buttons
- Recent transactions
- Budget progress indicators

### Account Management
- Multiple account support
- Account analytics and insights
- Tagged account organization
- Daily account reports

### Transaction Tracking
- Easy transaction entry
- Category-based organization
- Merchant tracking
- Receipt management

### Budget Planning
- Smart budget creation
- Progress tracking
- Overspend alerts
- Category-wise budgets

### Analytics & Reports
- Interactive charts and graphs
- Spending pattern analysis
- Monthly/yearly reports
- Export capabilities

## 🔒 Security Features

- Protected routes with authentication
- Secure data storage
- Input validation and sanitization
- CSRF protection
- Secure API communication

## 📱 PWA Features

- Offline functionality
- Install as mobile app
- Push notifications
- Background sync

## 🧪 Testing

### Unit Tests
```bash
npm run test
```

### E2E Tests
```bash
npm run cypress:open
```

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Configure environment variables
3. Deploy automatically on push

### Manual Deployment
```bash
npm run build
npm run start
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support, email support@expensetracker.com or join our Slack channel.

## 🔗 Links

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Redux Toolkit](https://redux-toolkit.js.org)

---

**Built with ❤️ using Next.js 15 and modern web technologies**
