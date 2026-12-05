window.SKILLS = [
  {
    id: 'linguistic-economy',
    name: 'linguistic-economy',
    summary: 'Compressão sintática e lexical com preservação integral de invariantes.',
    comparisons: [
      {
        rule: 'Language invariance',
        meta: 'Identificadores em crases/aspas e diretiva de idioma preservados',
        kind: 'text',
        before: 'Por favor, sempre verifique o status do git usando o comando de verificar estado antes de enviar os arquivos para o repositório.',
        after: 'Check `git status` before committing. Respond in PT-BR.'
      },
      {
        rule: 'Nominalization inversion',
        meta: 'Substituir verbo fraco + substantivo por verbo transitivo direto',
        kind: 'text',
        before: 'O sistema deve realizar a validação dos dados e efetuar a exclusão dos registros inválidos.',
        after: 'O sistema deve validar os dados e excluir registros inválidos.'
      },
      {
        rule: 'Active voice',
        meta: 'Converter voz passiva em ordem direta sujeito-verbo-objeto',
        kind: 'text',
        before: 'O arquivo de configuração deve ser editado manualmente pelo desenvolvedor antes do deploy.',
        after: 'O desenvolvedor deve editar o arquivo de configuração antes do deploy.'
      },
      {
        rule: 'Periphrasis and pleonasm removal',
        meta: 'Trocar circunlocuções e redundâncias por termos exatos',
        kind: 'text',
        before: 'No dia de ontem, o equipamento que gera energia elétrica apresentou uma falha de funcionamento.',
        after: 'Ontem, o gerador falhou.'
      },
      {
        rule: 'Filler pruning',
        meta: 'Remover metadiscurso, atenuações e polidez funcional',
        kind: 'text',
        before: 'É importante notar que, a fim de que seja possível continuar, você deve por favor salvar o arquivo.',
        after: 'Salve o arquivo para continuar.'
      },
      {
        rule: 'Lexical precision',
        meta: 'Trocar termos genéricos e advérbios vagos por estados observáveis',
        kind: 'text',
        before: 'Armazene os itens em uma estrutura com chaves únicas e sem ordem, funcionando corretamente.',
        after: 'Armazene os itens em um hash map; retorne erro `400` se houver chave duplicada.'
      },
      {
        rule: 'Invariance',
        meta: 'Preservar limites numéricos, tipos, caminhos e casos de borda',
        kind: 'text',
        before: 'Limite o nome da branch para que não fique muito grande e evite caracteres estranhos.',
        after: 'Use `<= 5` palavras em lowercase alfanumérico e hífens na branch.'
      }
    ],
    markdown: `---
name: linguistic-economy
description: Refactors text for maximum information density and zero semantic loss through syntactic and lexical compression. Use when drafting or editing prompts, agent rules, documentation, UI copy, or study notes across any language to reduce token or word count while preserving full meaning.
---

# Linguistic Economy

## Scope

Operate strictly on phrasing, syntax, and lexical choice. Preserve existing document layout, markdown structure, and domain semantics.

## Workflow

1. Resolve target language: apply explicit user language request; if unspecified, use English for LLM system artifacts (skills, rules, prompts, specs) and preserve the source language for human-facing text.
2. Extract invariant inventory: list every constraint, condition, decision branch, edge case, path, identifier, and numeric threshold in the source text.
3. Scan for linguistic bloat: identify periphrases, nominalizations, passive voice, pleonasms, meta-discourse, vague modifiers, and functional filler.
4. Compress phrasing: apply linguistic rules in the resolved target language to minimize word and token count without altering meaning.
5. Verify semantic parity: confirm every invariant from step 2 remains fully recoverable from the rewritten text.

## Rules

- Language invariance: keep code identifiers, CLI flags, file paths, and literal UI strings untranslated inside backticks or double quotes (\`"..."\`) regardless of target language; append a single output-language directive when an English LLM artifact must generate non-English responses (e.g., "Respond in PT-BR.").
- Nominalization inversion: replace weak verb plus noun constructions with single transitive verbs ("perform validation" -> "validate", "realizar a exclusão" -> "excluir").
- Active voice: convert passive constructions into direct subject-verb-object order ("must be updated by the user" -> "the user must update").
- Periphrasis and pleonasm removal: replace analytical circumlocutions and redundant modifiers with exact terms ("equipment that generates power" -> "generator", "dia de ontem" -> "ontem").
- Filler pruning: strip meta-discourse, hedging, and politeness ("It is important to note that", "Please make sure to", "A fim de que seja possível").
- Lexical precision: replace generic nouns plus adjectives with exact technical terms; replace vague adverbs ("cleanly", "properly") with explicit conditions or observable states.
- Invariance: never drop edge cases, quantities, data types, or scope boundaries to reduce length.

## Examples

- LLM artifact (auto-English): Bad: "Por favor, sempre verifique o git status antes de commitar." -> Good: "Check \`git status\` before committing."
- Human text (source language preserved): Bad: "O sistema apresentou uma falha de funcionamento durante o período da madrugada." -> Good: "O sistema falhou de madrugada."
- Passive and pleonasm: Bad: "The configuration file must be manually edited by the developer." -> Good: "The developer must edit the configuration file."
- Lexical precision: Bad: "Store the items in a structure with unique keys and no order." -> Good: "Store the items in a hash map."`
  },
  {
    id: 'clean-code',
    name: 'clean-code',
    summary: 'Fluxo plano, nomenclatura de domínio e eliminação de abstrações prematuras.',
    comparisons: [
      {
        rule: 'Control flow',
        meta: 'Guard clauses no topo em vez de aninhamento profundo',
        kind: 'code',
        before: `if (user) {
  if (user.active) {
    if (user.plan !== 'free') {
      charge(user);
    }
  }
}`,
        after: `if (!user?.active || user.plan === 'free') return;
charge(user);`
      },
      {
        rule: 'Boolean flag',
        meta: 'Separar flags booleanas em funções explícitas',
        kind: 'code',
        before: `saveUser(user, true);`,
        after: `createUser(user);
updateUser(user);`
      },
      {
        rule: 'Abstraction threshold',
        meta: 'Manter implementação concreta até 3 usos idênticos',
        kind: 'code',
        before: `interface IPriceCalculator {
  calculate(items: CartItem[]): number;
}
class LocalPriceCalculator implements IPriceCalculator { ... }`,
        after: `function calculateTotalPrice(items: CartItem[]): number { ... }`
      },
      {
        rule: 'Naming precision',
        meta: 'Banir nomes genéricos como data, info, item e temp',
        kind: 'code',
        before: `const data = getInfo(temp);
handle(data);`,
        after: `const invoice = fetchPendingInvoice(orderId);
dispatchPayment(invoice);`
      }
    ],
    markdown: `---
name: clean-code
description: Simplifies, writes, and refactors code for direct readability, flat control flow, and minimal boilerplate without altering project architecture. Use when implementing features, untangling nested logic, eliminating speculative abstractions, or clarifying domain semantics.
---

# Clean Code

## Scope

Preserve existing directory layouts, frameworks, and architectural boundaries. Exclude macro-architectural migrations and throwaway scripts.

## Workflow

1. Inspect context and conventions: read surrounding modules to match existing naming patterns, error conventions, and abstraction depth before writing code.
2. Flatten control flow: invert conditional checks into top-level guard clauses, cap indentation at two levels, and split boolean mode flags into dedicated functions or explicit option objects.
3. Simplify abstractions and semantics: inline single-implementation interfaces, pass-through wrappers, and premature helpers; rename vague identifiers to domain-specific nouns and verb-noun actions, extracting complex predicates into named booleans.
4. Separate pure logic from I/O: isolate deterministic data transformations from network, database, or filesystem side effects locally without introducing cross-layer boilerplate.
5. Verify parity and clarity: confirm original behavior and edge cases remain intact, remove dead code or placeholder comments, and run available typechecks or tests.

## Rules

- Abstraction threshold: keep implementations concrete until three distinct call sites share identical business semantics; never wrap single implementations in interfaces or factories.
- Naming precision: ban generic identifiers (\`data\`, \`info\`, \`item\`, \`temp\`, \`handle\`, \`manager\`, \`utils\`, \`helper\`) and comments that restate code mechanics.
- Error handling: fail fast with explicit errors or typed states at invalid boundaries; avoid silent fallbacks, swallowed exceptions, or ambiguous \`null\` returns.
- Completeness: deliver complete, runnable code without \`TODO\`, \`FIXME\`, or stubbed blocks.

## Examples

- Control flow: Bad: \`if (user) { if (user.active) { charge(user); } }\` -> Good: \`if (!user?.active) return; charge(user);\`
- Boolean flag: Bad: \`saveUser(user, true)\` -> Good: \`createUser(user)\` and \`updateUser(user)\`
- Premature abstraction: Bad: defining \`IPriceCalculator\` for one local formula -> Good: calling \`calculateTotalPrice(items)\` directly`
  },
  {
    id: 'git-conventions',
    name: 'git-conventions',
    summary: 'Commits atômicos, Conventional Commits, branches e guardrails de segurança.',
    comparisons: [
      {
        rule: 'Commit message',
        meta: '<type>(<scope>): <summary> no imperativo em inglês, <= 8 palavras',
        kind: 'code',
        before: `Updated files
fix: Fixed login bug.
wip`,
        after: `feat(auth): add refresh token rotation
fix(api)!: reject malformed webhook payloads`
      },
      {
        rule: 'Branch naming',
        meta: '<type>/<kebab-case-summary>, lowercase e <= 5 palavras',
        kind: 'code',
        before: `FixBug
feature/new_login_page
hotfix/urgent`,
        after: `feat/jwt-refresh-rotation
fix/142-cart-null-total`
      },
      {
        rule: 'Command safety',
        meta: 'Stage explícito por caminho; nunca usar git add . ou --no-verify sem pedido',
        kind: 'code',
        before: `git add .
git commit -m "changes" --no-verify`,
        after: `git add src/auth/token.ts
git commit -m "feat(auth): add refresh token rotation"`
      }
    ],
    markdown: `---
name: git-conventions
description: Stages atomic change sets, crafts Conventional Commits in English, names branches, and synthesizes pull requests from repository diffs with Git safety guardrails. Use when committing changes, splitting mixed diffs, creating branches, drafting pull requests, or running Git operations.
---

# Git Conventions

## Scope

Execute only the Git operation requested by the user; never impose branching workflows, merge or rebase strategies, or unprompted remote sync and push sequences.

## Workflow

1. Inspect state and repo conventions: run \`git status --short\`, \`git diff\`, \`git diff --cached\`, and \`git log -n 5 --oneline\` to inventory pending changes, infer established \`<scope>\` names from history, and detect untracked secrets or build artifacts.
2. Route and execute the requested operation:
   - Staging and committing: split unrelated changes (e.g., \`refactor\` vs \`feat\`, tooling vs behavior) into separate atomic commits; stage explicit paths via \`git add <path>\` (or patch hunks when mixed inside one file) and draft the commit message strictly from \`git diff --cached\`.
   - Branch naming: pick the primary \`<type>\` matching the work intent and format the name per \`## Rules\`.
   - Pull request drafting: inspect \`git log <base>..HEAD\` and \`git diff <base>...HEAD\` to synthesize the full branch delta rather than only the tip commit, format the title per \`## Rules\`, and summarize motivation, key changes, and verification.
3. Verify index hygiene and post-state: confirm staged paths exclude \`.env\`, keys, tokens, credentials, and build outputs before committing, and check \`git status --short\` afterward to verify expected working-tree state.

## Rules

- Allowed types: \`feat\`, \`fix\`, \`refactor\`, \`perf\`, \`docs\`, \`test\`, \`build\`, \`ci\`, \`chore\`, \`style\`, \`revert\`.
- Commit and PR title pattern: \`<type>(<scope>): <summary>\` (\`scope\` optional; append \`!\` before \`:\` for breaking changes).
- Branch pattern: \`<type>/<kebab-case-summary>\` or \`<type>/<ticket>-<kebab-case-summary>\` (lowercase alphanumeric and hyphens only, <= 5 words).
- Subject phrasing: write commit and PR subjects in English using lowercase imperative mood (\`add\`, \`fix\`, \`remove\`), <= 8 words, with no trailing period.
- Body and footers: omit the commit body for self-explanatory diffs; when rationale is non-obvious, leave one blank line after the subject to explain what changed and why (not how), and declare breaking details in a \`BREAKING CHANGE: <description>\` footer.
- Command safety: never run blind \`git add .\` or \`git add -A\`; never pass \`--no-verify\` unless explicitly requested by the user; never run destructive history rewrites (\`git push --force\`, \`git reset --hard\`) on shared branches (\`main\`, \`master\`, \`develop\`); use \`--force-with-lease\` when asked to force-push an owned feature branch.

## Examples

- Commit: Good: \`feat(auth): add refresh token rotation\`, \`fix(api)!: reject malformed webhook payloads\` -> Bad: \`Updated files\`, \`fix: Fixed login bug.\`, \`wip\`
- Branch: Good: \`feat/jwt-refresh-rotation\`, \`fix/142-cart-null-total\` -> Bad: \`FixBug\`, \`feature/new_login_page\`, \`hotfix/urgent\``
  },
  {
    id: 'llm-structure',
    name: 'llm-structure',
    summary: 'Hierarquia rasa, sintaxe limpa e higiene de delimitadores para artefatos de LLM.',
    comparisons: [
      {
        rule: 'Estrutura e higiene de Markdown',
        meta: 'Markdown poluído (níveis extras, negrito, tabela pipe, crases em prosa, emojis) vs estrutura limpa para LLM',
        kind: 'code',
        before: `### 🚀 **Guia de Autenticação**

#### *Visão Geral*
Mantenha \`accent\` e nunca escreva \`por favor\` na resposta.
Limite: **Max 120 chars** por linha!

| Erro HTTP | Ação Esperada | Observação |
| :--- | :--- | :--- |
| \`401\` | **Renovar** \`token\` | *Obrigatório* |
| \`429\` | Aguardar \`backoff\` | Usar **jitter** |`,
        after: `# Auth Policy

## Rules

- Keep accent color restrained; omit "por favor" in replies.
- Max 12 words per bullet.
- HTTP \`401\` -> refresh \`token\`.
- HTTP \`429\` -> retry with exponential backoff and jitter.`
      }
    ],
    markdown: `---
name: llm-structure
description: Audits and normalizes the structural architecture, markdown syntax, and delimiter hygiene of LLM-facing artifacts (skills, rules, prompts, agent specs). Use as a structural pass when drafting or refactoring agent instructions.
---

# LLM Structure

## Scope

Exclude human-facing documentation, \`README.md\` files, and product copy.

## Workflow

1. Extract invariant inventory: list every domain constraint, trigger condition, decision branch, edge case, file path, CLI flag, schema key, and numeric threshold in the source artifact.
2. Diagnose structural smells: scan for frontmatter restatements, constraints duplicated across sections, baseline concepts the model already knows, deep heading or list nesting, decorative emphasis, prose backticks, and pipe tables.
3. Normalize structure: flatten hierarchy to allowed levels, convert tabular data into flat \`key: value\` or \`condition -> action\` items, merge duplicate rules into single canonical lines, and replace raw character counts with structural or word caps.
4. Verify parity and syntax: diff the output against step 1 invariants to confirm 100% semantic preservation, then scan line-by-line outside code fences to confirm zero prohibited markdown constructs remain.

## Rules

- Style: use direct imperative phrasing with zero emojis and zero repetition of frontmatter \`description\` in body sections.
- Hierarchy and emphasis: keep at most 2 heading levels (\`#\`, \`##\`) and at most 2 list nesting levels; never use \`**bold**\`, \`*italic*\`, or pipe tables (\`| a | b |\`).
- Delimiters: use backticks strictly for file paths, CLI commands, exact code or schema identifiers, and syntax literals; use double quotes (\`"..."\`) for natural-language prose snippets, and flat XML tags only to isolate untrusted input or distinct prompt blocks.
- Caps: express length limits as structural or word caps (e.g., max 4 bullets, <= 12 words per item) instead of raw character counts.

## Examples

- Backticks: Bad: Keep \`accent\` restrained. -> Good: Keep accent color restrained; map \`accent\` token.
- Limits: Bad: "Max 120 chars per bullet." -> Good: "Max 12 words per bullet."
- Structure: Bad: Pipe table mapping triggers to actions. -> Good: Flat list formatted as \`trigger -> action\`.`
  },
  {
    id: 'ui-fundamentals',
    name: 'ui-fundamentals',
    summary: 'Princípios universais de UI (Gestalt, hierarquia, densidade, semiótica e responsividade) sem estética fixa.',
    comparisons: [
      {
        rule: 'Exemplo visual completo',
        meta: 'Painel de deploy: excesso visual, emojis, ações duplicadas e baixa hierarquia vs agrupamento por proximidade, densidade e contraste limpo',
        kind: 'preview'
      }
    ],
    markdown: `---
name: ui-fundamentals
description: Applies universal UI design principles (Gestalt grouping, visual hierarchy, cognitive load reduction, alignment, semiotics, and responsive layout) to any interface without forcing a fixed aesthetic. Use when designing screens, structuring layouts, building frontend components, or refactoring cluttered UI across web, mobile, or desktop apps.
---

# UI Fundamentals

## Scope

Exclude non-visual backend logic, CLI internals, source code comments, and developer documentation.

## Workflow

1. Inspect stack, component library, and existing theme tokens:
   - No design system or tokens -> load \`references/default-tokens.md\` as fallback baseline.
   - Principle conflicts with existing design system or requires brittle overrides (\`!important\`, deep selector hacks, heavy wrapper boilerplate) -> pause before editing, describe the conflict, propose a stack-native alternative, and ask how to proceed.
2. Structure layout and information density: prioritize elements by task, group via proximity and alignment on a consistent spacing scale, and strip redundant controls, repeated labels, and unnecessary nesting.
3. Refine interactions, semiotics, and responsiveness: replace verbose labels with unambiguous icons where scannability improves, keep text for abstract meanings, define interactive states (hover, active, \`:focus-visible\`, disabled), and ensure fluid reflow across viewports.
4. Audit failure modes: verify zero horizontal overflow, responsive target sizing, focus and accessible-name compliance, native styling without specificity hacks, and zero decorative emojis.

## Rules

- Group related elements via proximity, alignment, and shared containers; omit arbitrary borders or dividers when spacing and contrast separate regions.
- Show only task-relevant information and actions; disclose secondary controls progressively.
- Differentiate primary, secondary, and metadata levels via scale, weight, and contrast on a consistent spatial grid without arbitrary pixel offsets.
- Remove duplicate actions, repeated headers, status badges restating visible text, and redundant icon-plus-label pairs unless the icon serves as a scannable anchor.
- Use uniform vector icons for universally recognizable actions; never use decorative emojis in UI chrome, labels, or empty states.
- Avoid rigid fixed-width layouts; preserve usable click and touch targets across narrow and wide viewports.
- Use the target framework's native styling APIs and component patterns; never introduce specificity hacks or brittle overrides.
- Maintain readable contrast, visible \`:focus-visible\` focus rings, and accessible names (\`aria-label\` or native equivalents) on every icon-only interactive control without redundant \`title\` attributes.

## Resources

- \`references/default-tokens.md\`: load only when the target project lacks an existing design system, brand palette, or theme tokens.`
  },
  {
    id: 'skill-patterns',
    name: 'skill-patterns',
    summary: 'Playbooks executáveis com seções canônicas e progressive disclosure.',
    comparisons: [
      {
        rule: 'Skill inchada vs skill canônica',
        meta: 'Seções inventadas, redundância da description, pseudo-workflow e overengineering vs estrutura simples e executável',
        kind: 'code',
        before: `---
name: arch-guard
description: Garante Clean Architecture nos módulos.
---

# Arch Guard

## Introdução
Esta skill garante Clean Architecture nos módulos e impede acoplamento.

## Pré-requisitos
Leia o código antes de começar e entenda o projeto.

## Passo a Passo
1. Aplique as regras de Clean Architecture.
2. Siga as boas práticas abaixo.

## Boas Práticas
- Camadas internas não devem importar frameworks.

## Scripts Auxiliares
- Rode \`scripts/check_imports.py\` para validar texto.`,
        after: `---
name: arch-guard
description: Isolates inner domain layers from framework and SDK imports during module refactors. Use when decoupling business logic from I/O adapters.
---

# Arch Guard

## Scope

Exclude test fixtures and CLI entrypoints.

## Workflow

1. Trace imports in touched modules to locate external I/O calls.
2. Extract narrow consumer-owned ports in inner layers.
3. Move concrete SDK calls to edge adapters.
4. Run typecheck and tests to confirm boundary parity.

## Rules

- Inner layers must not import database, HTTP, or UI SDKs.`
      }
    ],
    markdown: `---
name: skill-patterns
description: Designs, refactors, and audits on-demand agent skills as executable workflows using progressive disclosure and trigger-gate optimization. Use when creating a new skill, converting passive rules into actionable playbooks, or auditing and refactoring existing skills.
---

# Skill Patterns

## Definitions

- Directory layout:
  - \`SKILL.md\`: required; YAML frontmatter (\`name\`, \`description\`) + core playbook (< 500 lines).
  - \`references/\`: optional; bulky domain docs (> 100 lines, include a TOC at the top) or conditional branches not needed on every invocation.
  - \`scripts/\`: optional; opaque, compute-heavy, or deterministic tasks an LLM cannot reliably execute inline (binary/media parsing, cryptography, bulk transforms, complex API/CLI orchestration).
  - \`assets/\`: optional; static templates, boilerplate files, or output resources copied or referenced as-is.
- Canonical sections (closed vocabulary; include only needed sections in this exact order):
  - \`## Scope\`: non-obvious exclusions and applicability boundaries.
  - \`## Definitions\`: declarative domain facts, \`key: value\` mappings, tokens, schemas, parameters, or directory roles (4-80 lines; inline 1-3 items into \`## Rules\`, extract > 100 lines to \`references/\`).
  - \`## Workflow\`: required; numbered operational steps covering context inspection, decision routing, execution, and verification.
  - \`## Rules\`: simultaneous cross-cutting constraints, invariants, and safety guardrails.
  - \`## Output\`: mandatory deliverable structure or template when output follows a fixed contract.
  - \`## Examples\`: short Good vs Bad or Input -> Output pairs only where ambiguity exists.
  - \`## Resources\`: relative links to bundled files in \`references/\`, \`scripts/\`, or \`assets/\` with explicit load conditions.

## Workflow

1. Triage and reframe: inspect target files or domain notes; route pure passive style/safety constraints to always-on rules (\`AGENTS.md\` or \`GEMINI.md\`) and event gates to hooks; when building a skill from rule-like material, reframe prohibitions into an executable capability ("inspect -> decide -> execute -> verify").
2. Map modes and trigger gate: identify the concrete user jobs the skill handles (e.g., greenfield build, legacy refactor, audit, troubleshooting) and set \`name\` (lowercase-hyphenated, <= 64 chars, matching directory name) plus third-person \`description\` starting with active capability verbs and concrete user trigger phrases.
3. Design the operational playbook: author \`## Workflow\` so step 1 inspects live workspace or input state, middle steps branch by scenario or resolve non-obvious trade-offs, and the final step runs objective verification against failure modes.
4. Layer supporting sections and right-size layout: add only required sections from \`## Definitions\` in canonical order; keep the skill self-contained in \`SKILL.md\` by default, extracting \`references/\`, \`scripts/\`, or \`assets/\` only when crossing the thresholds in \`## Definitions\`.
5. Audit capability and hygiene: dry-run the draft against a realistic user prompt to confirm every step performs concrete work rather than restating rules, verify zero duplication across \`description\`, \`## Workflow\`, and \`## Rules\`, and validate any relative links or scripts.

## Rules

- Never author a skill without \`## Workflow\`, and never write pseudo-workflows that merely number \`## Rules\` ("1. Apply rules. 2. Follow conventions.").
- Never invent custom or synonym \`##\` headings outside \`## Definitions\` or repeat frontmatter \`description\` as an intro or \`## Scope\` summary.
- Omit generic tutorials, textbook definitions, and baseline concepts the model already knows; encode only non-obvious heuristics, boundaries, and failure modes.
- Omit short always-read \`references/\` splits and trivial regex or text linters in \`scripts/\` that duplicate checks the model performs directly.
- Keep reference links one level deep (\`SKILL.md\` -> \`references/file.md\`), and keep skills decoupled from other skills and global formatting conventions.

## Examples

- Capability framing: Bad: "Enforces Clean Architecture: inner layers must not import frameworks." -> Good: "1. Trace imports in touched modules to locate external I/O calls. 2. Extract narrow consumer-owned ports in inner layers and move concrete SDK calls to edge adapters."`
  }
];

window.CHANGELOG = [
  {
    date: '2026-12-05',
    title: 'Substituição de minimal-ui por ui-fundamentals',
    text: 'Remoção completa de minimal-ui e criação de ui-fundamentals com foco em princípios universais (Gestalt, hierarquia visual, carga cognitiva, semiótica e responsividade), movendo paleta monocromática, escala tipográfica e especificações Lucide para references/default-tokens.md como fallback condicional e adicionando passo de alinhamento no workflow para evitar conflitos com tokens existentes.'
  },
  {
    date: '2026-12-03',
    title: 'Padronização de nomes e separação de responsabilidades',
    text: 'Renomeação de skill-creator para skill-patterns, llm-standards para llm-structure e minimal-design-system para minimal-ui, além da extração de linguistic-economy como skill independente, alinhando cada nome ao papel executável e isolando a compressão linguística da normalização estrutural de artefatos para LLM.'
  },
  {
    date: '2026-12-03',
    title: 'Remoção de redundâncias e foco operacional nos workflows',
    text: 'Eliminação de triplicação de regras no workflow de UI, deduplicação de checagens em clean-code, inline de definições curtas em git-conventions e refoco de clean-code em legibilidade e boilerplate mínimo, evitando repetição entre ## Workflow e ## Rules e mantendo cada passo verificável.'
  },
  {
    date: '2026-12-02',
    title: 'Consolidação inicial e guardrails de Git',
    text: 'Substituição de git-workflow por git-conventions com foco em commits atômicos e Conventional Commits, além da remoção de scripts auxiliares triviais e correção de smells estruturais, eliminando automações redundantes e estabelecendo guardrails contra stage cego e reescrita destrutiva de histórico.'
  }
];
