import { useState } from 'react'
import { CiteGroup, RichInline } from './ui'

interface NodeInfo {
  id: string
  label: string
  sublabel: string
  analogy: string
  explanation: string
  example: string
  sourceKeys: string[]
}

const ARCH_NODES: Record<string, NodeInfo> = {
  surfaces: {
    id: 'surfaces',
    label: '1. Where You Talk to It',
    sublabel: 'CLI · TUI · Desktop · Web · Telegram / Discord / Slack',
    analogy: 'Different doors & phones reaching the same office.',
    explanation:
      'Since v0.23.0 (“The Hearth Release”), one unified Hermes gateway lets you start a conversation in the terminal, inspect it inside Hermes Desktop (or its browser workspace), and continue from Telegram, Discord, Slack, WhatsApp, Signal, Email, or Matrix.',
    example: 'hermes   # opens interactive CLI/TUI',
    sourceKeys: ['gh-repo', 'docs-messaging', 'sec-alphasignal'],
  },
  gateway: {
    id: 'gateway',
    label: '2. Gateway & Cron Scheduler',
    sublabel: 'Single background process · 60s cron tick · DM pairing',
    analogy: 'The switchboard and wall clock running your office.',
    explanation:
      'Owns live sessions, enforces user allowlists / DM pairing codes before a message reaches the agent, connects messaging platform adapters, and ticks the cron scheduler every 60 seconds for unattended routines.',
    example: 'hermes gateway start   # runs messaging + cron',
    sourceKeys: ['docs-messaging', 'docs-security', 'docs-cron'],
  },
  profile: {
    id: 'profile',
    label: '3. Isolated Profile (or Bot)',
    sublabel: '~/.hermes/ or ~/.hermes/profiles/<name>/',
    analogy: 'A separate locked desk for each role or client.',
    explanation:
      'Every profile holds its own config.yaml, .env secrets, SOUL.md identity, memory, skills, sessions, and cron jobs. In Hermes Desktop Bot Mode, a “Bot” IS simply a profile displayed in the Bots roster with an avatar and a permanent Bot Chat.',
    example: 'hermes profile create ugc-studio',
    sourceKeys: ['docs-profiles', 'docs-bot-mode'],
  },
  model: {
    id: 'model',
    label: '4. Model Provider (LLM)',
    sublabel: 'Nous Portal · OpenRouter · Anthropic · OpenAI · Local',
    analogy: 'The brain doing the thinking and deciding which tool to pick.',
    explanation:
      'Hermes itself is free open-source software (MIT) — it does not force one AI vendor. Switch providers or models anytime with `hermes model` or `/model`.',
    example: 'hermes setup --portal   # or: hermes model',
    sourceKeys: ['gh-repo', 'docs-providers', 'docs-portal'],
  },
  memory: {
    id: 'memory',
    label: '5. Memory & Context',
    sublabel: 'SOUL.md · MEMORY.md (2.2k) · USER.md (1.375k) · session_search',
    analogy: 'The sticky-note board frozen at the start of each work session.',
    explanation:
      'MEMORY.md and USER.md inject a compact frozen snapshot into the system prompt at session start (keeping prompt caching fast and cheap). Past transcripts stay searchable via `session_search`.',
    example: 'cat ~/.hermes/memories/MEMORY.md',
    sourceKeys: ['docs-memory', 'docs-config'],
  },
  skills: {
    id: 'skills',
    label: '6. Skills (SKILL.md)',
    sublabel: '~/.hermes/skills/ · agentskills.io standard · /slash commands',
    analogy: 'Recipe cards kept in a drawer until you actually need one.',
    explanation:
      'On-demand Markdown guides loaded via progressive disclosure so they do not bloat token bills every turn. Every installed skill automatically becomes a `/skill-name` slash command (stack up to 5!).',
    example: '/humanizer polish this draft',
    sourceKeys: ['docs-skills', 'docs-creating-skills'],
  },
  tools: {
    id: 'tools',
    label: '7. Tools, Plugins & MCP',
    sublabel: '~85 built-in tools · Plugins · MCP servers · Terminal sandbox',
    analogy: 'The hands, apps, and safety fume hood on the desk.',
    explanation:
      'Built-in tools handle files, terminal commands (local, Docker, SSH, Modal, Daytona, Vercel Sandbox), web search, browser automation, vision, and opt-in video tools. Plugins and MCP servers add external apps (`mcp__<server>__*`). Approval gates inspect dangerous commands first.',
    example: 'hermes tools   # or: hermes config set terminal.backend docker',
    sourceKeys: ['docs-tools-ref', 'docs-plugins', 'docs-mcp', 'docs-security'],
  },
}

export function ArchitectureDiagram() {
  const [activeId, setActiveId] = useState<string>('profile')
  const active = ARCH_NODES[activeId]

  const boxClass = (id: string) =>
    `cursor-pointer transition-opacity ${activeId === id ? 'opacity-100' : 'opacity-85 hover:opacity-100'}`

  return (
    <div className="surface-card p-4 sm:p-6 my-6">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <h3 className="text-base font-bold m-0">Interactive Architecture Map</h3>
          <p className="text-xs m-0 mt-0.5" style={{ color: 'var(--ink-muted)' }}>
            Click or tap any block to read what it does in plain English.
          </p>
        </div>
        <span
          className="text-[11px] font-medium px-2 py-0.5 rounded-full no-print"
          style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
        >
          7 core pieces
        </span>
      </div>

      {/* Keyboard-accessible quick tabs */}
      <div className="flex flex-wrap gap-1.5 mb-4 no-print" role="tablist" aria-label="Architecture components">
        {Object.values(ARCH_NODES).map((n) => (
          <button
            key={n.id}
            role="tab"
            type="button"
            aria-selected={activeId === n.id}
            onClick={() => setActiveId(n.id)}
            className="text-xs px-2.5 py-1 rounded-lg font-medium cursor-pointer transition-colors"
            style={{
              backgroundColor: activeId === n.id ? 'var(--accent)' : 'var(--bg-muted)',
              color: activeId === n.id ? '#ffffff' : 'var(--ink-secondary)',
              border: `1px solid ${activeId === n.id ? 'var(--accent)' : 'var(--border-subtle)'}`,
            }}
          >
            {n.label}
          </button>
        ))}
      </div>

      {/* Accessible clean SVG */}
      <div className="w-full overflow-x-auto pb-2">
        <svg
          viewBox="0 0 820 290"
          className="w-full min-w-[600px] h-auto"
          role="img"
          aria-label="Hermes Agent architecture diagram showing Surfaces connecting to Gateway, which routes into an Isolated Profile containing Model Provider, Memory, Skills, and Tools/Plugins/MCP"
        >
          <defs>
            <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
            </marker>
          </defs>

          {/* Column 1: Surfaces */}
          <g onClick={() => setActiveId('surfaces')} className={boxClass('surfaces')}>
            <rect
              x="12"
              y="64"
              width="158"
              height="160"
              rx="14"
              fill={activeId === 'surfaces' ? 'var(--accent-soft)' : 'var(--bg-muted)'}
              stroke={activeId === 'surfaces' ? 'var(--accent)' : 'var(--border-strong)'}
              strokeWidth={activeId === 'surfaces' ? '2.5' : '1.5'}
            />
            <text x="91" y="96" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ink-primary)">
              1. Interfaces
            </text>
            <text x="91" y="122" textAnchor="middle" fontSize="11" fill="var(--ink-secondary)">CLI &amp; TUI</text>
            <text x="91" y="142" textAnchor="middle" fontSize="11" fill="var(--ink-secondary)">Hermes Desktop</text>
            <text x="91" y="162" textAnchor="middle" fontSize="11" fill="var(--ink-secondary)">Web Workspace</text>
            <text x="91" y="182" textAnchor="middle" fontSize="11" fill="var(--ink-secondary)">Telegram · Discord</text>
            <text x="91" y="202" textAnchor="middle" fontSize="11" fill="var(--ink-secondary)">Slack · Signal · Email</text>
          </g>

          {/* Arrow 1 -> 2 */}
          <line x1="170" y1="144" x2="210" y2="144" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#arrow)" />

          {/* Column 2: Gateway */}
          <g onClick={() => setActiveId('gateway')} className={boxClass('gateway')}>
            <rect
              x="212"
              y="76"
              width="148"
              height="136"
              rx="14"
              fill={activeId === 'gateway' ? 'var(--accent-soft)' : 'var(--bg-muted)'}
              stroke={activeId === 'gateway' ? 'var(--accent)' : 'var(--border-strong)'}
              strokeWidth={activeId === 'gateway' ? '2.5' : '1.5'}
            />
            <text x="286" y="108" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ink-primary)">
              2. Gateway
            </text>
            <text x="286" y="132" textAnchor="middle" fontSize="11" fill="var(--ink-secondary)">Session router</text>
            <text x="286" y="152" textAnchor="middle" fontSize="11" fill="var(--ink-secondary)">DM Pairing gate</text>
            <text x="286" y="172" textAnchor="middle" fontSize="11" fill="var(--ink-secondary)">Cron (60s tick)</text>
            <text x="286" y="192" textAnchor="middle" fontSize="11" fill="var(--ink-secondary)">Platform adapters</text>
          </g>

          {/* Arrow 2 -> 3 */}
          <line x1="360" y1="144" x2="398" y2="144" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#arrow)" />

          {/* Outer container: Isolated Profile / Bot */}
          <g onClick={() => setActiveId('profile')} className={boxClass('profile')}>
            <rect
              x="400"
              y="18"
              width="408"
              height="254"
              rx="18"
              fill={activeId === 'profile' ? 'var(--accent-soft)' : 'var(--bg-page)'}
              stroke={activeId === 'profile' ? 'var(--accent)' : 'var(--border-strong)'}
              strokeWidth={activeId === 'profile' ? '2.5' : '1.5'}
              strokeDasharray="6 4"
            />
            <text x="422" y="45" fontSize="13" fontWeight="700" fill="var(--ink-primary)">
              3. Profile / Bot (~/.hermes/profiles/&lt;name&gt;/)
            </text>
            <text x="422" y="62" fontSize="10.5" fill="var(--ink-muted)">
              Isolated config.yaml · .env secrets · SOUL.md · state.db
            </text>
          </g>

          {/* Inside Profile: 2x2 grid */}
          <g onClick={() => setActiveId('model')} className={boxClass('model')}>
            <rect
              x="420"
              y="80"
              width="178"
              height="78"
              rx="12"
              fill={activeId === 'model' ? 'var(--accent-soft)' : 'var(--bg-surface)'}
              stroke={activeId === 'model' ? 'var(--accent)' : 'var(--border-strong)'}
              strokeWidth={activeId === 'model' ? '2.5' : '1.3'}
            />
            <text x="509" y="109" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ink-primary)">
              4. Model Provider
            </text>
            <text x="509" y="129" textAnchor="middle" fontSize="10.5" fill="var(--ink-secondary)">Nous Portal · OpenRouter</text>
            <text x="509" y="144" textAnchor="middle" fontSize="10.5" fill="var(--ink-secondary)">Anthropic · OpenAI · Local</text>
          </g>

          <g onClick={() => setActiveId('memory')} className={boxClass('memory')}>
            <rect
              x="612"
              y="80"
              width="178"
              height="78"
              rx="12"
              fill={activeId === 'memory' ? 'var(--accent-soft)' : 'var(--bg-surface)'}
              stroke={activeId === 'memory' ? 'var(--accent)' : 'var(--border-strong)'}
              strokeWidth={activeId === 'memory' ? '2.5' : '1.3'}
            />
            <text x="701" y="109" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ink-primary)">
              5. Memory
            </text>
            <text x="701" y="129" textAnchor="middle" fontSize="10.5" fill="var(--ink-secondary)">MEMORY.md · USER.md</text>
            <text x="701" y="144" textAnchor="middle" fontSize="10.5" fill="var(--ink-secondary)">Frozen snapshot + search</text>
          </g>

          <g onClick={() => setActiveId('skills')} className={boxClass('skills')}>
            <rect
              x="420"
              y="174"
              width="178"
              height="78"
              rx="12"
              fill={activeId === 'skills' ? 'var(--accent-soft)' : 'var(--bg-surface)'}
              stroke={activeId === 'skills' ? 'var(--accent)' : 'var(--border-strong)'}
              strokeWidth={activeId === 'skills' ? '2.5' : '1.3'}
            />
            <text x="509" y="203" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ink-primary)">
              6. Skills (SKILL.md)
            </text>
            <text x="509" y="223" textAnchor="middle" fontSize="10.5" fill="var(--ink-secondary)">On-demand recipes</text>
            <text x="509" y="238" textAnchor="middle" fontSize="10.5" fill="var(--ink-secondary)">/slash commands</text>
          </g>

          <g onClick={() => setActiveId('tools')} className={boxClass('tools')}>
            <rect
              x="612"
              y="174"
              width="178"
              height="78"
              rx="12"
              fill={activeId === 'tools' ? 'var(--accent-soft)' : 'var(--bg-surface)'}
              stroke={activeId === 'tools' ? 'var(--accent)' : 'var(--border-strong)'}
              strokeWidth={activeId === 'tools' ? '2.5' : '1.3'}
            />
            <text x="701" y="203" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ink-primary)">
              7. Tools &amp; Sandbox
            </text>
            <text x="701" y="223" textAnchor="middle" fontSize="10.5" fill="var(--ink-secondary)">Files · Web · FFmpeg · MCP</text>
            <text x="701" y="238" textAnchor="middle" fontSize="10.5" fill="var(--ink-secondary)">Approvals + Docker</text>
          </g>
        </svg>
      </div>

      {/* Selected component inspector */}
      <div
        role="tabpanel"
        className="mt-3 rounded-xl p-4 text-sm space-y-2"
        style={{ backgroundColor: 'var(--bg-muted)', border: '1px solid var(--border-subtle)' }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <strong className="text-base" style={{ color: 'var(--ink-primary)' }}>
            {active.label}
            <CiteGroup keys={active.sourceKeys} />
          </strong>
          <span className="text-xs font-mono" style={{ color: 'var(--ink-muted)' }}>
            {active.sublabel}
          </span>
        </div>
        <p className="m-0 italic text-xs sm:text-sm" style={{ color: 'var(--accent)' }}>
          Analogy: {active.analogy}
        </p>
        <p className="m-0 leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
          <RichInline text={active.explanation} />
        </p>
        <div className="pt-1">
          <code className="inline-code text-xs">{active.example}</code>
        </div>
      </div>
    </div>
  )
}
