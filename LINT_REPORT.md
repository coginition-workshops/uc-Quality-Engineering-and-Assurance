# Lint Report - Dynatrace Executive Dashboard

## Build Date: 2026-02-18

## Lint Results
- **ESLint**: PASSED (0 errors, 0 warnings)
- **TypeScript**: PASSED (compiled successfully)

## Common Mistakes to Watch For
1. **Missing "use client" directive** - Components using React hooks (useState, useMemo) must have "use client" at the top in Next.js App Router
2. **Recharts SSR issues** - Recharts components need to be in client components to avoid server-side rendering errors
3. **Inline style objects** - Using style props with dynamic values requires proper TypeScript typing (React.CSSProperties)
4. **Lucide-react imports** - Import icons individually to enable tree-shaking
5. **Key props in map iterations** - Always provide unique key props when rendering lists with .map()

## Build Output
- Static export to `/out` directory
- All routes pre-rendered successfully
- No TypeScript errors detected
