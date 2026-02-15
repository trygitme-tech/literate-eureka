# GitHub Copilot Instructions for CTF Writeup Builder

## Project Overview

This is a **CTF Writeup Builder** - a modern web application for creating, organizing, and exporting professional write-ups (solutions) for CTF (Capture The Flag) machines and challenges. The application is designed for the cybersecurity community with a focus on security, usability, and multilingual support.

### Key Features
- Multi-language support (English and German)
- Multiple visual themes (Matrix, Cyberpunk, Retro, Tron, Blade, Modern Matte, RadioActive, RGB Bloom)
- Advanced export functionality (PDF, Markdown, HTML)
- Portfolio management with profile picture upload
- Collaboration features
- AI integration support (OpenAI/Gemini)
- Responsive design with dark mode support

## Tech Stack

### Core Framework
- **Next.js 15.5+** - React framework with App Router
- **React 18.2** - UI library
- **TypeScript 5.3** - Type-safe JavaScript

### Styling & UI
- **Tailwind CSS 3.3** - Utility-first CSS framework
- **Radix UI** - Accessible component primitives
- **Framer Motion** - Animation library
- Custom theme system with CSS variables

### State Management & Forms
- **Zustand** - Lightweight state management
- **React Hook Form** - Form management
- **Zod** - Schema validation

### Rich Text Editing
- **Tiptap** - Headless WYSIWYG editor
- **Marked** - Markdown parser
- **React Markdown** - Markdown rendering
- **DOMPurify** - HTML sanitization

### Internationalization
- **next-international** - i18n for Next.js
- **i18next** & **react-i18next** - Translation framework

### AI Integration
- **Genkit AI** - AI framework
- **Google AI SDK** - Google AI integration

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── [locale]/          # Internationalized routes
│   ├── api/               # API routes
│   └── globals.css        # Global styles
├── components/            # React components
├── contexts/              # React contexts
├── hooks/                 # Custom React hooks
├── lib/                   # Library code and utilities
├── locales/              # i18n translation files
│   ├── de/               # German translations (Deutsch)
│   └── en/               # English translations
├── utils/                # Utility functions
└── middleware.ts         # Next.js middleware
```

## Coding Conventions

### TypeScript
- **Strict mode enabled** - All strict TypeScript checks are active
- **No implicit any** - Always provide explicit types
- **Path aliases** - Use `@/*` for imports from `src/*`
- **Type imports** - Use `import type` for type-only imports

### React Components
- Use **functional components** with hooks
- Prefer **named exports** for components
- Use **TypeScript interfaces** for component props
- Keep components focused and single-responsibility

### File Naming
- Components: PascalCase (e.g., `WriteUpPreview.tsx`)
- Utilities/Hooks: camelCase (e.g., `pdfExtractorEnhanced.ts`)
- Types/Interfaces: PascalCase with `.ts` extension

### Styling
- Use **Tailwind CSS** utility classes
- Leverage **CSS variables** for theming (`hsl(var(--primary))`)
- Custom theme colors in `tailwind.config.ts`
- Responsive design patterns: mobile-first approach

### State Management
- Use Zustand for global state
- Use React Context for feature-specific state
- Keep state as local as possible
- Use custom hooks to encapsulate complex state logic

## Security Best Practices

### Critical Security Rules
1. **Sanitize all user input and output** - Use DOMPurify for HTML rendering
2. **Never commit secrets** - No API keys, credentials, or tokens in code
3. **Validate file uploads** - Restrict file types and sizes
4. **Input validation** - Use Zod schemas for all user inputs
5. **XSS Prevention** - Always sanitize before rendering user content
6. **Least privilege** - Minimal permissions for all operations

### Security Checklist
- [ ] All HTML content is sanitized with DOMPurify
- [ ] File uploads are validated and restricted
- [ ] Environment variables are used for sensitive data
- [ ] User inputs are validated with Zod schemas
- [ ] No inline scripts or unsafe eval usage

## Development Workflow

### Setup
```bash
npm install          # Install dependencies
npm run dev          # Start development server
npm run build        # Build for production
npm run lint         # Run ESLint
```

### Node Requirements
- Node.js >= 18.17.0
- npm >= 9.0.0

### Environment Variables
- Check `.env.example` for required variables
- Never commit `.env` files
- Use Vercel environment variables for deployment

### Code Quality
- Run `npm run lint` before committing
- Fix all ESLint errors
- Ensure TypeScript compilation succeeds
- Test changes locally before submitting PR

## Common Patterns

### i18n Usage
```typescript
import { useI18n } from '@/locales/client';

const t = useI18n();
const text = t('key.path');
```

### Theme Colors
```tsx
<div className="bg-primary text-primary-foreground">
  // Uses CSS variables from theme
</div>
```

### Component Structure
```tsx
interface ComponentProps {
  title: string;
  onAction: () => void;
}

export function Component({ title, onAction }: ComponentProps) {
  // Component logic
  return <div>{title}</div>;
}
```

## Testing & Validation

- Test all changes locally before committing
- Verify responsive design on multiple screen sizes
- Test with different themes
- Test with different languages (EN, DE)
- Ensure accessibility standards are met

## Deployment

This application is designed for **Vercel** deployment:
- See `VERCEL_DEPLOYMENT.md` for detailed instructions
- Environment variables must be configured in Vercel
- Build optimization is automatic
- Edge runtime is supported

## Documentation

Key documentation files:
- `README.md` - Quick start and overview
- `CONTRIBUTING.md` - Contribution guidelines
- `USER_GUIDE.md` - End-user documentation
- `SECURITY.md` - Security policy
- `DEPLOYMENT_READY.md` - Deployment checklist
- `VERCEL_DEPLOYMENT.md` - Vercel deployment guide

## Anti-Patterns to Avoid

### Don't:
- ❌ Use `any` type without justification
- ❌ Commit node_modules, .env, or build artifacts
- ❌ Create inline styles (use Tailwind)
- ❌ Render unsanitized HTML
- ❌ Hardcode API keys or secrets
- ❌ Use class components (use functional)
- ❌ Ignore TypeScript errors
- ❌ Skip input validation
- ❌ Use deprecated React patterns

### Do:
- ✅ Use TypeScript strict mode
- ✅ Sanitize all user content with DOMPurify
- ✅ Use Zod for validation
- ✅ Follow existing code patterns
- ✅ Use path aliases (@/*)
- ✅ Keep components small and focused
- ✅ Write self-documenting code
- ✅ Test changes thoroughly

## AI and External APIs

When working with AI features:
- API keys should be configured by users, not hardcoded
- Use environment variables for default configurations
- Implement proper error handling for API failures
- Respect rate limits and quotas
- Provide fallback behavior when APIs are unavailable

## Accessibility

- Use semantic HTML elements
- Provide proper ARIA labels
- Ensure keyboard navigation works
- Maintain proper color contrast ratios
- Test with screen readers when possible

## Performance Considerations

- Use Next.js Image component for images
- Implement lazy loading for heavy components
- Optimize bundle size (check with `npm run build`)
- Use React.memo for expensive components
- Implement proper code splitting

## Questions or Issues?

- Check existing documentation first
- Follow the code style of existing files
- Test thoroughly before submitting changes
- Report security issues privately to writeup_builder@proton.me
