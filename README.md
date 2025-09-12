# ProcessPilot Dashboard

A modern, AI-powered process discovery and optimization platform built with Next.js 15, TypeScript, and Tailwind CSS.

## Features

- ⚡ Next.js 15 with App Router
- 🎨 Tailwind CSS for styling
- 📝 TypeScript for type safety
- 🎯 ESLint & Prettier configured
- 📱 Responsive design
- 🔐 Authentication structure ready
- 📊 Comprehensive dashboard pages
- 🎨 Customizable theme with CSS variables
- 🧩 Reusable UI components
- 🤖 AI-powered process discovery
- 📈 Real-time monitoring and analytics
- 🛡️ Compliance management
- 🚀 Process optimization recommendations
- 🔄 Integration hub with external systems
- 📋 Template library for standardized processes
- 📑 Automated report generation

## Project Structure

```
process-pilot/
├── src/
│   ├── app/                  # Next.js app router pages
│   │   ├── dashboard/        # Main dashboard with multiple subpages
│   │   ├── login/           # Authentication pages
│   │   ├── globals.css      # Global styles
│   │   ├── layout.tsx       # Root layout
│   │   └── page.tsx         # Home page
│   ├── components/          # React components
│   │   ├── dashboard/       # Dashboard-specific components
│   │   ├── layout/          # Layout components (Header, Sidebar)
│   │   └── ui/              # Reusable UI components
│   ├── contexts/            # React contexts
│   ├── hooks/               # Custom React hooks
│   ├── lib/                 # Utility libraries
│   ├── services/            # API services
│   ├── types/               # TypeScript type definitions
│   └── utils/               # Helper functions
├── public/                  # Static files
├── .eslintrc.json          # ESLint configuration
├── .prettierrc.json        # Prettier configuration
├── next.config.mjs         # Next.js configuration
├── postcss.config.mjs      # PostCSS configuration
├── tailwind.config.ts      # Tailwind CSS configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Project dependencies
```

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) with your browser.

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build for production
- `npm run start` - Start the production server
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

## Dashboard Pages

- `/dashboard` - Main overview dashboard
- `/dashboard/compliance` - Compliance management and audit tracking
- `/dashboard/monitoring` - Real-time system and process monitoring
- `/dashboard/optimization` - Process optimization recommendations
- `/dashboard/executive` - Executive-level business insights
- `/dashboard/discovery` - AI-powered process discovery
- `/dashboard/reports` - Report generation and analytics
- `/dashboard/templates` - Process template library
- `/dashboard/integrations` - External system integrations

## UI Improvements

See `UI_IMPROVEMENTS_SUMMARY.md` for a detailed summary of all UI enhancements made to improve user experience and align with PRD requirements.

## Customization

### Theme

The theme can be customized by modifying the CSS variables in `src/app/globals.css`. The platform includes both light and dark theme variables.

### Layout

The dashboard layout consists of:
- **Sidebar**: Collapsible navigation menu with grouped sections
- **Header**: Search bar, notifications, and user profile
- **Main Content**: Page-specific content with responsive grid layouts

### Components

Reusable components are located in `src/components/ui/`:
- `Button` - Customizable button component
- `Card` - Card container with header and content sections
- `Chart` - Data visualization components
- `Table` - Data table with sorting and filtering capabilities

## Next Steps

1. **Authentication**: Implement real authentication logic in `src/contexts/AuthContext.tsx`
2. **API Integration**: Add your API calls in `src/services/`
3. **State Management**: Consider adding Redux or Zustand for complex state
4. **Advanced Analytics**: Integrate specialized charting libraries
5. **Forms**: Add form validation with react-hook-form or similar
6. **Testing**: Set up Jest and React Testing Library
7. **AI Engine**: Connect to actual AI processing backend
8. **Integration Hub**: Connect to live external system APIs

## License

MIT