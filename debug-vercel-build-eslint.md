# Debug Session: vercel-build-eslint
- **Status**: [OPEN]
- **Issue**: O projeto compila as páginas, mas o build termina com erro de ESLint incompatível com a stack atual, impedindo a conclusão do deploy na Vercel.
- **Debug Server**: N/A (build-time issue)
- **Log File**: N/A

## Reproduction Steps
1. Executar `npm run build`.
2. Observar que o Next.js compila as rotas.
3. Confirmar que o processo termina com erro de ESLint e exit code 1.

## Hypotheses & Verification
| ID | Hypothesis | Likelihood | Effort | Evidence |
|----|------------|------------|--------|----------|
| A | O `next build` falha por causa da etapa interna de ESLint | High | Low | Pending |
| B | `next lint`/pipeline do Next 15.1 está incompatível com a configuração flat `eslint.config.mjs` | High | Low | Pending |
| C | O app compila corretamente e o bloqueio é apenas de tooling | High | Low | Pending |
| D | O problema está em TypeScript ou Tailwind, não em lint | Low | Low | Pending |

## Log Evidence
- `next build` compila com sucesso, mas mostra `ESLint: Invalid Options: Unknown options: useEslintrc, extensions`.

## Verification Conclusion
Pendente.
