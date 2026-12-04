import {
  Cite,
  CiteGroup,
  CodeSnippet,
  DeepDive,
  InteractiveChecklist,
  RichInline,
  SafetyCallout,
  SectionFooter,
  SectionHeader,
  VerificationBadge,
} from '../components/ui'
import type { ChecklistItemData, SectionId } from '../types'

interface ConfigureViewProps {
  checkedItems: Record<string, boolean>
  onToggleCheck: (id: string) => void
  onResetChecklist: (ids: string[]) => void
  isCompleted: boolean
  onToggleComplete: () => void
  onNavigate: (section: SectionId) => void
}

const DAY1_CHECKLIST: ChecklistItemData[] = [
  { id: 'cfg-d1', label: 'Verified all API keys live in ~/.hermes/.env (not hardcoded in config.yaml)', critical: true },
  { id: 'cfg-d2', label: 'Set `approvals.mode: manual` (or default `smart`) and kept `cron_mode`, `single_query_mode`, `unattended_mode` as `deny`', critical: true },
  { id: 'cfg-d3', label: 'Added quoted `approvals.deny` glob rules for force-push and curl|sh' },
  { id: 'cfg-d4', label: 'Added personal operating boundaries to `~/.hermes/SOUL.md`' },
  { id: 'cfg-d5', label: 'Set `unauthorized_dm_behavior: pair` before ever enabling a messaging gateway', critical: true },
  { id: 'cfg-d6', label: 'Created a first private backup: `hermes backup -o ~/private-backups/hermes-day1.zip`', detail: 'Remember: the backup zip includes .env and auth.json — keep it private!' },
]

const WEEK1_PLAN: ChecklistItemData[] = [
  { id: 'w1-day1', label: 'Day 1 (~15 min): Plain chat only — install, run `hermes doctor`, finish 1 read-only chat.' },
  { id: 'w1-day2', label: 'Day 2 (~15 min): Apply minimal safe `config.yaml` + drop Safe Operating Policy into `SOUL.md`.' },
  { id: 'w1-day3', label: 'Day 3 (~15 min): Test memory — tell Hermes 2 real work preferences using the `memory` tool, verify with `cat ~/.hermes/memories/USER.md`, open a fresh session.' },
  { id: 'w1-day4', label: 'Day 4 (~20 min): Try 2 bundled skills (`/humanizer` on a short draft; `/grounded-citations` on a quick question).' },
  { id: 'w1-day5', label: 'Day 5 (~25 min): Create ONE isolated profile (`hermes profile create sandbox-test`) and run a test project from Module 5.' },
  { id: 'w1-day6', label: 'Day 6 (~20 min): Optional — connect Docker backend (`terminal.backend: docker`) OR explore Hermes Desktop Bot Mode roster.' },
  { id: 'w1-day7', label: 'Day 7 (~15 min): Run `/usage` to inspect token costs, check provider bill, take a fresh `hermes backup` zip, delete unused experiments.' },
]

export function ConfigureView({
  checkedItems,
  onToggleCheck,
  onResetChecklist,
  isCompleted,
  onToggleComplete,
  onNavigate,
}: ConfigureViewProps) {
  return (
    <article className="space-y-8">
      <SectionHeader
        moduleTag="Module 3 · Configuration & Safety"
        title="Configure It Well & Start on the Right Foot"
        whyItMatters="Good defaults eliminate decision fatigue. A tiny 15-line config plus clear approval rules prevents 90% of beginner headaches, runaway bills, and accidental file damage."
        estMinutes={10}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        status="verified"
      />

      {/* Directory Map */}
      <section className="space-y-3">
        <h2 className="text-xl sm:text-2xl font-bold m-0">
          Where everything lives (<code className="inline-code">~/.hermes/</code>)
          <Cite k="docs-config" />
        </h2>
        <p className="text-sm m-0 prose-measure" style={{ color: 'var(--ink-secondary)' }}>
          Every Hermes profile has the exact same tidy folder layout. The default profile lives in{' '}
          <code className="inline-code">~/.hermes/</code>; named profiles (and Desktop Bot Mode Bots) live in{' '}
          <code className="inline-code">~/.hermes/profiles/&lt;name&gt;/</code>.<Cite k="docs-profiles" />
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs sm:text-sm">
          {[
            ['config.yaml', 'Non-secret settings', 'Model, terminal backend, approvals, compression, MCP servers.'],
            ['.env', 'PRIVATE SECRETS', 'API keys, bot tokens, passwords. Never share or commit to Git!'],
            ['auth.json', 'PRIVATE OAUTH', 'Refresh tokens (e.g., Nous Portal OAuth login). Keep private!'],
            ['SOUL.md', 'Identity (slot #1)', 'Primary role, tone, and operating boundaries loaded first in system prompt.'],
            ['memories/', 'MEMORY.md & USER.md', 'Bounded persistent notes read as a frozen snapshot each session.'],
            ['skills/', 'SKILL.md recipes', 'Bundled, Hub-installed, custom, and agent-created skills.'],
            ['cron/', 'Scheduled jobs', 'Recurring tasks & Bot Mode routines ([bot:<name>]).'],
            ['sessions/ & state.db', 'Conversations', 'Chat history + SQLite WAL files (NEVER copy state.db alone!).'],
            ['logs/', 'Diagnostics', 'errors.log and gateway.log (secrets auto-redacted).'],
          ].map(([file, tag, desc]) => (
            <div key={file} className="surface-card p-3.5 space-y-1">
              <div className="flex items-center justify-between gap-2">
                <code className="font-mono font-bold text-xs" style={{ color: 'var(--accent)' }}>
                  {file}
                </code>
                <span
                  className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                  style={{
                    backgroundColor: tag.includes('PRIVATE') ? 'var(--danger-soft)' : 'var(--bg-muted)',
                    color: tag.includes('PRIVATE') ? 'var(--danger)' : 'var(--ink-muted)',
                  }}
                >
                  {tag}
                </span>
              </div>
              <p className="text-xs m-0 leading-snug" style={{ color: 'var(--ink-secondary)' }}>
                {desc}
              </p>
            </div>
          ))}
        </div>

        <p className="text-xs m-0" style={{ color: 'var(--ink-muted)' }}>
          <strong>Precedence order (highest wins):</strong> 1. CLI flags (<code className="inline-code">--model</code>) → 2.{' '}
          <code className="inline-code">config.yaml</code> → 3. <code className="inline-code">.env</code> → 4. Built-in defaults.
          Tip: <code className="inline-code">hermes config set</code> automatically puts{' '}
          <code className="inline-code">UPPER_SNAKE</code> names into <code className="inline-code">.env</code> and dotted keys
          into <code className="inline-code">config.yaml</code> (writing <code className="inline-code">{'${VAR}'}</code>{' '}
          references for credentials).<Cite k="docs-config" />
        </p>
      </section>

      {/* Minimal reliable beginner config */}
      <section className="space-y-3">
        <h2 className="text-xl sm:text-2xl font-bold m-0">Minimal, safe beginner configuration</h2>
        <p className="text-sm m-0 prose-measure" style={{ color: 'var(--ink-secondary)' }}>
          Start simple. Merge these verified safety keys into your <code className="inline-code">~/.hermes/config.yaml</code>{' '}
          (leave your provider/model section untouched):
        </p>

        <CodeSnippet
          title="~/.hermes/config.yaml — Safe baseline (verified keys)"
          language="yaml"
          badge="verified"
          sourceKeys={['docs-security', 'docs-config']}
          defaultShowMeta
          code={`approvals:
  mode: manual                    # manual (strictest beginner) | smart (default) | off
  timeout: 300                    # seconds before un-answered prompt auto-denies
  cron_mode: deny                 # block dangerous commands inside scheduled jobs
  single_query_mode: deny         # block dangerous commands inside one-shot -q calls
  unattended_mode: deny           # block in webhook/API/self-started turns
  mcp_reload_confirm: true        # confirm before invalidating prompt cache
  destructive_slash_confirm: true # confirm /clear, /new, /reset, /undo
  deny:                           # ALWAYS quote glob patterns (leading * fails YAML!)
    - 'git push --force*'
    - '*curl*|*sh*'
    - '*wget*|*sh*'
    - 'dd if=* of=/dev/*'

unauthorized_dm_behavior: pair    # strangers get an 8-char pairing code instead of access

# Enable once Docker is installed (stronger command isolation):
# terminal:
#   backend: docker`}
          metadata={{
            targetFile: '~/.hermes/config.yaml (edit safely with `hermes config edit`)',
            prerequisites: 'Hermes initialized via `hermes setup` or `hermes model`.',
            whatToReplace: 'Switch `mode: manual` to `mode: smart` later if you prefer the auxiliary LLM to evaluate low-risk commands automatically.',
            expectedResult: 'Changes to `approvals` take effect immediately (mtime-keyed config cache). Verify YAML with `hermes config check`.',
            rollback: 'Restore prior file from `hermes backup` archive or undo lines with `hermes config edit`.',
            securityNote: 'Never set `approvals.mode: off` (or `--yolo` / `HERMES_YOLO_MODE=1`) on a personal laptop with live accounts or untrusted files.',
          }}
        />
      </section>

      {/* ALWAYS-VISIBLE Critical Security Warnings */}
      <SafetyCallout variant="danger" title="Critical operational rules — keep these visible">
        <ul className="m-0 pl-5 space-y-1.5">
          <li>
            <strong>Never point two agent processes at the same profile.</strong> Both write memory automatically and load each
            other’s writes on startup, corrupting state. Give each agent its own profile.<Cite k="docs-profiles" />
          </li>
          <li>
            <strong>Don’t trust “YOLO mode” as a shortcut.</strong> <code className="inline-code">--yolo</code> /{' '}
            <code className="inline-code">approvals.mode: off</code> disables dangerous-command prompts and untrusted MCP write
            prompts. Reserve it strictly for disposable containers.<Cite k="docs-security" />
          </li>
          <li>
            <strong>Check the file-mutation verifier footer.</strong> When a blocked file write occurs, Hermes refuses it with no
            override, yet a model may still claim “Done!” in prose. Trust the verifier footer over the assistant’s summary.<Cite k="docs-security" />
          </li>
          <li>
            <strong>Never expose secrets in logs, chats, or passthrough.</strong> Keep API keys in{' '}
            <code className="inline-code">.env</code>, never add Hermes provider keys to{' '}
            <code className="inline-code">terminal.env_passthrough</code>, and remember{' '}
            <code className="inline-code">hermes backup</code> zips contain <code className="inline-code">.env</code> &amp;{' '}
            <code className="inline-code">auth.json</code>!<CiteGroup keys={['docs-security', 'docs-backup']} />
          </li>
        </ul>
      </SafetyCallout>

      <DeepDive
        title="Go deeper: Hermes Agent’s 8-layer defense-in-depth security model"
        subtitle="Verified summary of every official security boundary"
      >
        <ol className="m-0 pl-5 space-y-1.5 text-sm">
          <li><strong>User authorization:</strong> explicit platform allowlists and 8-character DM pairing codes.<Cite k="docs-security" /></li>
          <li><strong>Dangerous command approval:</strong> pattern gate (<code className="inline-code">rm -r</code>, <code className="inline-code">chmod 777</code>, <code className="inline-code">DROP TABLE</code>, <code className="inline-code">curl | sh</code>, writes to <code className="inline-code">~/.ssh/</code> or <code className="inline-code">.env</code>) + fail-closed timeout + <code className="inline-code">approvals.deny</code>.</li>
          <li><strong>File write safety:</strong> built-in path denylist and optional write sandbox for <code className="inline-code">write_file</code> / <code className="inline-code">patch</code>.</li>
          <li><strong>Container isolation:</strong> hardened Docker, Modal, Daytona, Vercel Sandbox, or Singularity/Apptainer plugin backends.<Cite k="gh-repo" /></li>
          <li><strong>MCP credential filtering:</strong> environment variable isolation for MCP subprocesses.</li>
          <li><strong>Context file scanning:</strong> prompt-injection detection on <code className="inline-code">AGENTS.md</code>, <code className="inline-code">.cursorrules</code>, <code className="inline-code">SOUL.md</code>.</li>
          <li><strong>Cross-session isolation:</strong> separate sessions &amp; path-traversal-hardened cron job storage (plus per-sender group sessions since v0.23.0).</li>
          <li><strong>Input sanitization:</strong> working-directory allowlist checks on terminal backends to prevent shell injection.</li>
        </ol>
      </DeepDive>

      {/* Autonomy Progression Ladder */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="text-xl sm:text-2xl font-bold m-0">Recommended autonomy progression (don’t jump to step 5!)</h2>
          <VerificationBadge status="recommendation" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5 text-xs">
          {[
            ['Stage 1', 'Read-only chat', '`--toolsets safe`, learn prompt habits & check costs.'],
            ['Stage 2', 'Manual local edits', 'Add `file` inside one workspace folder; `approvals.mode: manual`.'],
            ['Stage 3', 'Isolated profiles', 'Separate roles/clients (`hermes profile create`) + custom skills.'],
            ['Stage 4', 'Sandboxed & remote', 'Turn on `terminal.backend: docker` + messaging gateway with DM pairing.'],
            ['Stage 5', 'Scheduled & Bot Mode', 'Add low-cost pinned Cron routines & Desktop Bot Mode team — still draft-only!'],
          ].map(([stage, title, desc]) => (
            <div key={stage} className="surface-card p-3.5 space-y-1">
              <div className="font-extrabold uppercase tracking-wider text-[10px]" style={{ color: 'var(--accent)' }}>
                {stage}
              </div>
              <div className="font-bold text-sm">{title}</div>
              <p className="m-0 leading-snug" style={{ color: 'var(--ink-secondary)' }}>
                <RichInline text={desc} />
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Model & Tool Selection Guidance (NO fake benchmarks!) */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="text-xl sm:text-2xl font-bold m-0">Choosing models &amp; tools without benchmark hype</h2>
          <VerificationBadge status="recommendation" />
        </div>
        <p className="text-sm m-0 prose-measure" style={{ color: 'var(--ink-secondary)' }}>
          Model lineups and prices shift monthly, so evaluate on <em>your actual tasks</em> rather than marketing charts. A
          practical rule of thumb across five axes:
        </p>
        <div className="overflow-x-auto surface-card">
          <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[580px]">
            <thead>
              <tr style={{ backgroundColor: 'var(--bg-muted)', borderBottom: '1px solid var(--border-subtle)' }}>
                <th className="p-3 font-bold">Need / Task Type</th>
                <th className="p-3 font-bold">Model Tier to Test</th>
                <th className="p-3 font-bold">Cost / Speed / Privacy Tradeoff</th>
              </tr>
            </thead>
            <tbody className="divide-y" style={{ borderColor: 'var(--border-subtle)' }}>
              <tr>
                <td className="p-3 font-semibold">Initial setup, tool-calling &amp; saving memory</td>
                <td className="p-3">Stronger frontier model</td>
                <td className="p-3">Higher per-token cost, far fewer skipped <code className="inline-code">memory</code> or tool calls.<Cite k="docs-memory" /></td>
              </tr>
              <tr>
                <td className="p-3 font-semibold">Drafting, brainstorming &amp; long transcripts</td>
                <td className="p-3">Mid-tier balanced model</td>
                <td className="p-3">Good voice + generous context window at moderate cost.</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold">Scheduled cron digests &amp; group routing</td>
                <td className="p-3">Fast / low-cost pinned model</td>
                <td className="p-3">Pin via <code className="inline-code">cron.model</code> + <code className="inline-code">--reasoning-effort low</code> so unattended runs stay cheap.<Cite k="docs-cron" /></td>
              </tr>
              <tr>
                <td className="p-3 font-semibold">Strict confidentiality / offline work</td>
                <td className="p-3">Self-hosted local OpenAI-compatible model</td>
                <td className="p-3">Keeps data on your hardware; watch tool-calling accuracy &amp; context window size (verify ≥64K requirement for your build).</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold">Deterministic repetitive scripts</td>
                <td className="p-3">No LLM (<code className="inline-code">no-agent</code> cron mode)</td>
                <td className="p-3">$0 inference cost — runs a verified script and delivers stdout verbatim.<Cite k="docs-cron" /></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Memory, Sessions & Frozen Snapshots */}
      <section className="space-y-3 prose-measure">
        <h2 className="text-xl sm:text-2xl font-bold m-0">
          How memory &amp; sessions actually work
          <Cite k="docs-memory" />
        </h2>
        <p className="text-sm sm:text-base m-0" style={{ color: 'var(--ink-secondary)' }}>
          Hermes deliberately keeps memory small and sharp across two Markdown files inside{' '}
          <code className="inline-code">~/.hermes/memories/</code> (entries separated by <code className="inline-code">§</code>):
        </p>
        <ul className="m-0 pl-5 space-y-1.5 text-sm" style={{ color: 'var(--ink-secondary)' }}>
          <li>
            <strong><code className="inline-code">MEMORY.md</code></strong> — agent’s notes about projects, paths &amp;
            conventions (hard cap: <strong>2,200 chars</strong> / ~800 tokens).
          </li>
          <li>
            <strong><code className="inline-code">USER.md</code></strong> — your preferences, communication style &amp;
            expectations (hard cap: <strong>1,375 chars</strong> / ~500 tokens).
          </li>
          <li>
            <strong>No silent auto-dropping:</strong> if a write overflows, the tool returns an error so the agent consolidates
            instead of erasing notes blindly.
          </li>
          <li>
            <strong>Frozen snapshot pattern:</strong> memory is read <em>once</em> at session start so prompt caching stays hot.
            New memories save to disk right away, and show up in the system prompt starting on the <strong>next session</strong>.
          </li>
          <li>
            <strong>Session boundary habit:</strong> On Telegram/Discord/Slack, run <code className="inline-code">/new</code>{' '}
            when switching topics or starting a new day — otherwise one continuous chat runs for weeks and gets expensive.
            (Inside a Desktop Bot Mode <em>canonical Bot Chat</em>, <code className="inline-code">/new</code> safely reroutes to{' '}
            <code className="inline-code">/compact</code> automatically!<Cite k="docs-bot-mode" />)
          </li>
        </ul>
      </section>

      {/* Safe Backups */}
      <section className="space-y-3">
        <h2 className="text-xl sm:text-2xl font-bold m-0">
          Back up before changing anything big
          <CiteGroup keys={['docs-backup', 'docs-recovery']} />
        </h2>
        <CodeSnippet
          title="Safe backup, config check & restore"
          language="bash"
          badge="verified"
          sourceKeys={['docs-backup', 'docs-config']}
          code={`# Save a full zip backup (KEEP PRIVATE — includes .env and auth.json!)
hermes backup -o ~/private-backups/hermes-backup.zip
chmod 600 ~/private-backups/hermes-backup.zip

# Check for missing or stale config keys (especially after hermes update)
hermes config check
hermes config migrate

# Restore later if needed (--keep-host prints an undo point)
hermes import ~/private-backups/hermes-backup.zip --keep-host`}
          metadata={{
            targetFile: 'Creates one zip archive at the path you pass to `-o`',
            prerequisites: 'Create `~/private-backups/` first (`mkdir -p ~/private-backups`).',
            expectedResult: 'Complete snapshot of profiles, config, SOUL.md, memory, skills, sessions, cron, and credentials.',
            rollback: 'Run `hermes import <undo-point> --force --keep-host` if a restore needs reverting.',
            securityNote: 'NEVER copy `state.db` alone or delete `state.db-wal`/`state.db-shm`. NEVER upload your backup zip to a public folder or Git repo.',
          }}
        />
      </section>

      {/* Repeatable Test-Before-Trusting routine */}
      <section className="surface-card p-5 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base sm:text-lg font-bold m-0">Repeatable “Test Before Trusting” Routine (4 steps)</h2>
          <VerificationBadge status="recommendation" />
        </div>
        <p className="text-xs sm:text-sm m-0" style={{ color: 'var(--ink-secondary)' }}>
          Run this anytime you try a new skill, plugin, MCP server, model, or automated workflow:
        </p>
        <ol className="m-0 pl-5 space-y-1.5 text-sm" style={{ color: 'var(--ink-secondary)' }}>
          <li><strong>Isolate:</strong> Create a scratch profile or scratch folder with dummy/sample files — never live client originals.</li>
          <li><strong>Dry-run:</strong> Ask Hermes to print proposed commands/drafts as text first (use <code className="inline-code">/plan</code> or <code className="inline-code">--toolsets safe</code>).</li>
          <li><strong>Verify output &amp; cost:</strong> Spot-check facts/links, verify files on disk directly, and check <code className="inline-code">/usage</code>.</li>
          <li><strong>Promote gradually:</strong> Only after 2–3 clean manual runs should you put a task on a low-cost pinned Cron schedule.</li>
        </ol>
      </section>

      <InteractiveChecklist
        title="Day-1 Setup Checklist"
        subtitle="High-leverage basics — skip optional extras until these feel comfortable."
        items={DAY1_CHECKLIST}
        checkedItems={checkedItems}
        onToggle={onToggleCheck}
        onReset={onResetChecklist}
      />

      <InteractiveChecklist
        title="Calm First-Week Learning Plan (15–25 min/day)"
        subtitle="Skip a day? Totally fine — pick back up on whichever box fits today’s energy. Zero streaks, zero guilt."
        items={WEEK1_PLAN}
        checkedItems={checkedItems}
        onToggle={onToggleCheck}
        onReset={onResetChecklist}
      />

      <SectionFooter
        summaryBullets={[
          'Keep secrets in ~/.hermes/.env and non-secret settings in ~/.hermes/config.yaml; never share backup zips publicly.',
          'Keep approvals.mode on manual or smart, keep unattended modes set to deny, and never point two agent processes at one profile.',
          'Memory uses a frozen snapshot (MEMORY.md 2.2k chars, USER.md 1.375k chars) — use /new at natural topic boundaries on chat apps.',
        ]}
        nextSection="skills"
        nextLabel="4. Skills, Plugins & MCP"
        onNavigate={onNavigate}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
      />
    </article>
  )
}
