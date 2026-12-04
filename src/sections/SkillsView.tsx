import { useState } from 'react'
import { ChevronDown, ChevronRight, ShieldCheck } from 'lucide-react'
import { CUSTOM_SKILLS, OFFICIAL_SKILLS_HIGHLIGHTS, SKILL_TRUST_CRITERIA } from '../data/skills'
import {
  Cite,
  CiteGroup,
  CodeSnippet,
  DeepDive,
  SafetyCallout,
  SectionFooter,
  SectionHeader,
  VerificationBadge,
} from '../components/ui'
import type { SectionId } from '../types'

interface SkillsViewProps {
  checkedItems: Record<string, boolean>
  onToggleCheck: (id: string) => void
  isCompleted: boolean
  onToggleComplete: () => void
  onNavigate: (section: SectionId) => void
}

export function SkillsView({
  checkedItems,
  onToggleCheck,
  isCompleted,
  onToggleComplete,
  onNavigate,
}: SkillsViewProps) {
  const [skillFilter, setSkillFilter] = useState<'all' | 'Bundled' | 'Official Optional'>('all')
  const [expandedSkill, setExpandedSkill] = useState<string>(CUSTOM_SKILLS[0].id)

  const passedCriteria = SKILL_TRUST_CRITERIA.filter((c) => checkedItems[`trust-${c.id}`]).length
  const filteredOfficial = OFFICIAL_SKILLS_HIGHLIGHTS.filter((s) =>
    skillFilter === 'all' ? true : s.tier === skillFilter,
  )

  return (
    <article className="space-y-8">
      <SectionHeader
        moduleTag="Module 4 · Extensibility"
        title="Skills, Plugins, Tools, MCP & Integrations"
        whyItMatters="Knowing the difference between a plain Markdown skill and an executable plugin protects both your wallet and your security—plus you get 6 copy-ready SKILL.md files below."
        estMinutes={12}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        status="verified"
      />

      {/* Terminology Decoder Table */}
      <section className="space-y-3">
        <h2 className="text-xl sm:text-2xl font-bold m-0">Official Hermes terminology — decoded in plain English</h2>
        <div className="overflow-x-auto surface-card">
          <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[640px]">
            <thead>
              <tr style={{ backgroundColor: 'var(--bg-muted)', borderBottom: '1px solid var(--border-subtle)' }}>
                <th className="p-3 font-bold">Term</th>
                <th className="p-3 font-bold">What it actually is</th>
                <th className="p-3 font-bold">Runs code?</th>
                <th className="p-3 font-bold">Manage via</th>
              </tr>
            </thead>
            <tbody className="divide-y" style={{ borderColor: 'var(--border-subtle)' }}>
              <tr>
                <td className="p-3 font-semibold">Model <Cite k="docs-providers" /></td>
                <td className="p-3">The underlying AI reasoning engine (Claude, GPT, Hermes 4, Gemini, local LLM).</td>
                <td className="p-3">No (text/tool calls)</td>
                <td className="p-3"><code className="inline-code">hermes model</code></td>
              </tr>
              <tr>
                <td className="p-3 font-semibold">Tool &amp; Toolset <Cite k="docs-tools-ref" /></td>
                <td className="p-3">~85 built-in callable actions grouped into bundles (<code className="inline-code">safe</code>, <code className="inline-code">web</code>, <code className="inline-code">file</code>, <code className="inline-code">terminal</code>, opt-in <code className="inline-code">video</code> &amp; <code className="inline-code">video_gen</code>).</td>
                <td className="p-3">Yes (gated)</td>
                <td className="p-3"><code className="inline-code">hermes tools</code></td>
              </tr>
              <tr>
                <td className="p-3 font-semibold">Skill (<code className="inline-code">SKILL.md</code>) <Cite k="docs-skills" /></td>
                <td className="p-3">On-demand Markdown guide (<code className="inline-code">agentskills.io</code> standard) in <code className="inline-code">~/.hermes/skills/</code> with optional <code className="inline-code">scripts/</code> &amp; <code className="inline-code">references/</code>.</td>
                <td className="p-3">Text (+ optional scripts)</td>
                <td className="p-3"><code className="inline-code">hermes skills</code></td>
              </tr>
              <tr>
                <td className="p-3 font-semibold">Plugin <Cite k="docs-plugins" /></td>
                <td className="p-3">4 types: general (tools/hooks), memory provider, context engine, or model provider. <strong>Disabled by default</strong> until enabled.</td>
                <td className="p-3">Yes (Python/JS)</td>
                <td className="p-3"><code className="inline-code">hermes plugins</code></td>
              </tr>
              <tr>
                <td className="p-3 font-semibold">MCP Server <Cite k="docs-mcp" /></td>
                <td className="p-3">External Model Context Protocol tool server (stdio or HTTP OAuth); tools appear prefixed <code className="inline-code">mcp__&lt;server&gt;__</code>.</td>
                <td className="p-3">Yes (external server)</td>
                <td className="p-3"><code className="inline-code">hermes mcp add</code></td>
              </tr>
              <tr>
                <td className="p-3 font-semibold">Bot / Integration <CiteGroup keys={['docs-bot-mode', 'docs-messaging']} /></td>
                <td className="p-3">Either a Desktop Bot Mode roster profile OR a messaging platform adapter connected via the gateway.</td>
                <td className="p-3">Routes messages</td>
                <td className="p-3">Desktop Bots tab / <code className="inline-code">hermes gateway</code></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* How Skills Work + Key CLI commands */}
      <section className="space-y-3">
        <h2 className="text-xl sm:text-2xl font-bold m-0">
          Verified skill commands &amp; progressive disclosure
          <CiteGroup keys={['docs-skills', 'docs-creating-skills']} />
        </h2>
        <p className="text-sm m-0 prose-measure" style={{ color: 'var(--ink-secondary)' }}>
          Hermes reads only short skill descriptions at startup (~3k tokens total) and loads the full{' '}
          <code className="inline-code">SKILL.md</code> only when needed — saving tokens on every conversation. You can even stack
          up to <strong>5 skills</strong> in one message, or turn existing docs/notes into a skill with{' '}
          <code className="inline-code">/learn</code>!
        </p>

        <CodeSnippet
          title="Essential skills commands (verified v0.23.x)"
          language="bash"
          badge="verified"
          sourceKeys={['docs-skills']}
          code={`# List installed skills or search/browse the hub
hermes skills list
hermes skills browse
hermes skills search pdf

# Install an official optional skill (runs security scan automatically)
hermes skills install official/security/1password

# Stack multiple skills in ONE chat message (up to 5 leading /skills):
/grounded-citations /humanizer Summarize these notes clearly

# Turn a doc page or folder into a reusable skill inside chat:
/learn https://docs.example.com/api/quickstart

# Prefer a profile with ZERO bundled skills?
hermes profile create minimal-bot --no-skills
hermes skills opt-out          # stops future seeding without deleting edits
hermes skills opt-in --sync    # re-enable & re-seed bundled skills`}
        />
      </section>

      {/* Official Bundled & Optional Skills Table */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold m-0">
              Verified official skills worth knowing
              <Cite k="docs-skills-catalog" />
            </h2>
            <p className="text-xs m-0 mt-1" style={{ color: 'var(--ink-muted)' }}>
              Selected highlights from the official Bundled &amp; Optional Skills Catalogs (Dec 4, 2026).
            </p>
          </div>
          <div className="flex items-center gap-1.5 no-print">
            {(['all', 'Bundled', 'Official Optional'] as const).map((tier) => (
              <button
                key={tier}
                type="button"
                onClick={() => setSkillFilter(tier)}
                className="text-xs px-2.5 py-1 rounded-lg font-semibold cursor-pointer"
                style={{
                  backgroundColor: skillFilter === tier ? 'var(--accent)' : 'var(--bg-muted)',
                  color: skillFilter === tier ? '#ffffff' : 'var(--ink-secondary)',
                }}
              >
                {tier === 'all' ? 'All' : tier}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm">
          {filteredOfficial.map((sk) => (
            <div key={sk.path} className="surface-card p-3.5 space-y-1">
              <div className="flex items-center justify-between gap-2">
                <code className="font-mono font-bold text-xs" style={{ color: 'var(--accent)' }}>
                  /{sk.name}
                </code>
                <span
                  className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                  style={{
                    backgroundColor: sk.tier === 'Bundled' ? 'var(--success-soft)' : 'var(--accent-soft)',
                    color: sk.tier === 'Bundled' ? 'var(--success)' : 'var(--accent)',
                  }}
                >
                  {sk.tier} · {sk.category}
                </span>
              </div>
              <p className="text-xs m-0 leading-snug" style={{ color: 'var(--ink-secondary)' }}>
                {sk.summary}
              </p>
              <p className="text-[11px] font-mono m-0 pt-0.5" style={{ color: 'var(--ink-muted)' }}>
                {sk.installHint}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Recent Plugin & MCP Changes */}
      <DeepDive
        title="Important v0.23.x plugin & MCP ecosystem notes (avoid outdated tutorials!)"
        subtitle="What moved to plugins, removed commands, and third-party trust notes"
      >
        <ul className="m-0 pl-5 space-y-2 text-sm">
          <li>
            <strong>Messaging platforms moved to plugins (v0.23.6):</strong> Feishu/Lark, QQ Bot, and Weixin moved to official
            catalog plugins; DingTalk (and WeCom per secondary ref) moved to unsupported <strong>Hermes Labs</strong> plugins.<CiteGroup keys={['gh-releases', 'sec-crosley']} />
          </li>
          <li>
            <strong>Memory providers removed from core (v0.23.6):</strong> ByteRover and RetainDB were removed from core.
            External memory plugins (like <code className="inline-code">honcho</code> or <code className="inline-code">conxt</code>)
            send conversation text to external vendor APIs — read their privacy docs before enabling!<CiteGroup keys={['gh-releases', 'docs-plugins']} />
          </li>
          <li>
            <strong><code className="inline-code">mcp-serve</code> plugin renamed (v0.23.0+):</strong> Old{' '}
            <code className="inline-code">hermes mcp serve</code> is now installed via{' '}
            <code className="inline-code">hermes plugins install mcp-serve</code> and exposes conversations to MCP clients with a
            hard allowlist blocking terminal, file, and code-execution tools.<Cite k="docs-mcp-serve" />
          </li>
          <li>
            <strong>Old MCP catalog removed:</strong> <code className="inline-code">hermes mcp install</code> no longer installs
            servers. Use <code className="inline-code">hermes mcp add</code> + choose <code className="inline-code">select</code>{' '}
            to enable only the specific tools you need.<Cite k="docs-mcp" />
          </li>
          <li>
            <strong>Community plugins require manual vetting:</strong> Third-party plugins exist in the ecosystem (for example,
            community plugin <code className="inline-code">Adolanium/hermes-nous-prices</code> for viewing Nous Portal model
            prices inside Desktop), but third-party plugins are <em>not</em> maintained by Nous Research. Always run the 8-point
            audit below first.
          </li>
        </ul>
      </DeepDive>

      {/* Interactive 8-Point Skill & Plugin Trust Evaluation Checklist */}
      <section className="surface-card p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold m-0 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5" style={{ color: 'var(--accent)' }} />
              Interactive 8-Point Trust Audit (use before installing any third-party skill/plugin)
            </h2>
            <p className="text-xs m-0 mt-1" style={{ color: 'var(--ink-muted)' }}>
              Check each safeguard you confirmed for the third-party skill or plugin you are reviewing.
            </p>
          </div>
          <span
            className="text-xs font-bold px-3 py-1 rounded-full"
            style={{
              backgroundColor:
                passedCriteria === 8
                  ? 'var(--success-soft)'
                  : passedCriteria >= 5
                    ? 'var(--caution-soft)'
                    : 'var(--bg-muted)',
              color:
                passedCriteria === 8
                  ? 'var(--success)'
                  : passedCriteria >= 5
                    ? 'var(--caution)'
                    : 'var(--ink-secondary)',
            }}
          >
            {passedCriteria}/8 verified —{' '}
            {passedCriteria === 8
              ? 'Ready for scratch test'
              : passedCriteria >= 5
                ? 'Review remaining checks'
                : 'Do not install yet'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {SKILL_TRUST_CRITERIA.map((c) => {
            const checked = Boolean(checkedItems[`trust-${c.id}`])
            return (
              <label
                key={c.id}
                className="flex items-start gap-2.5 p-3 rounded-xl cursor-pointer text-xs"
                style={{
                  backgroundColor: checked ? 'var(--success-soft)' : 'var(--bg-page)',
                  border: `1px solid ${checked ? 'var(--success-border)' : 'var(--border-subtle)'}`,
                }}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => onToggleCheck(`trust-${c.id}`)}
                  className="mt-0.5 w-4 h-4 shrink-0 accent-[#0f6e6e]"
                />
                <span className="space-y-1">
                  <strong className="block text-sm" style={{ color: 'var(--ink-primary)' }}>
                    {c.title}
                  </strong>
                  <span className="block" style={{ color: 'var(--ink-secondary)' }}>
                    {c.question}
                  </span>
                  <span className="block text-[11px]" style={{ color: 'var(--danger)' }}>
                    Red flag: {c.redFlag}
                  </span>
                </span>
              </label>
            )
          })}
        </div>
      </section>

      {/* Curated Copy-Ready Custom SKILL.md Collection */}
      <section className="space-y-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-xl sm:text-2xl font-bold m-0">Curated Copy-Ready Skills Pack (6 SKILL.md files)</h2>
            <VerificationBadge status="recommendation" customLabel="Custom author skills" />
          </div>
          <p className="text-sm m-0 prose-measure" style={{ color: 'var(--ink-secondary)' }}>
            Written using verified Hermes / <code className="inline-code">agentskills.io</code> YAML frontmatter keys (
            <code className="inline-code">name</code>, <code className="inline-code">description</code>,{' '}
            <code className="inline-code">version</code>, <code className="inline-code">license</code>,{' '}
            <code className="inline-code">metadata.hermes.tags/category/requires_toolsets</code>).<Cite k="docs-creating-skills" />{' '}
            Also downloadable as a ready-to-unzip <code className="inline-code">.zip</code> in Module 6!
          </p>
        </div>

        <SafetyCallout variant="info" title="Transparency note on testing">
          <p className="m-0">
            These 6 custom <code className="inline-code">SKILL.md</code> files were written against official documentation but{' '}
            <strong>have NOT been executed inside a live Hermes Agent binary inside this build environment</strong>. Always drop
            one into a scratch profile first and run the safe dry-run test included below.
          </p>
        </SafetyCallout>

        <div className="space-y-3">
          {CUSTOM_SKILLS.map((skill) => {
            const isOpen = expandedSkill === skill.id
            return (
              <div key={skill.id} className="surface-card overflow-hidden">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setExpandedSkill(isOpen ? '' : skill.id)}
                  className="w-full flex items-start justify-between gap-3 p-4 sm:p-5 text-left cursor-pointer"
                  style={{ backgroundColor: isOpen ? 'var(--bg-muted)' : 'transparent' }}
                >
                  <div className="flex items-start gap-2.5 min-w-0">
                    {isOpen ? (
                      <ChevronDown className="w-5 h-5 shrink-0 mt-0.5" style={{ color: 'var(--accent)' }} />
                    ) : (
                      <ChevronRight className="w-5 h-5 shrink-0 mt-0.5" style={{ color: 'var(--accent)' }} />
                    )}
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <code className="font-mono font-bold text-sm" style={{ color: 'var(--accent)' }}>
                          /{skill.name}
                        </code>
                        <span className="font-bold text-base">{skill.title}</span>
                      </div>
                      <p className="text-xs sm:text-sm m-0 mt-1" style={{ color: 'var(--ink-secondary)' }}>
                        {skill.summary}
                      </p>
                    </div>
                  </div>
                  <span
                    className="text-[11px] font-semibold px-2.5 py-1 rounded-full shrink-0 no-print"
                    style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--ink-secondary)' }}
                  >
                    {isOpen ? 'Hide' : 'View SKILL.md'}
                  </span>
                </button>

                {isOpen && (
                  <div
                    className="p-4 sm:p-5 space-y-4 border-t text-sm"
                    style={{ borderColor: 'var(--border-subtle)' }}
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm">
                      <div className="muted-card p-3 space-y-1">
                        <strong>Purpose:</strong>
                        <p className="m-0" style={{ color: 'var(--ink-secondary)' }}>{skill.purpose}</p>
                      </div>
                      <div className="muted-card p-3 space-y-1">
                        <strong>When to use:</strong>
                        <p className="m-0" style={{ color: 'var(--ink-secondary)' }}>{skill.whenToUse}</p>
                      </div>
                      <div className="muted-card p-3 space-y-1">
                        <strong>Expected input → output:</strong>
                        <p className="m-0" style={{ color: 'var(--ink-secondary)' }}>
                          <em>In:</em> {skill.expectedInput}
                        </p>
                        <p className="m-0 mt-1" style={{ color: 'var(--ink-secondary)' }}>
                          <em>Out:</em> {skill.expectedOutput}
                        </p>
                      </div>
                      <div className="muted-card p-3 space-y-1">
                        <strong>Required toolsets &amp; permissions:</strong>
                        <p className="m-0 font-mono text-xs" style={{ color: 'var(--accent)' }}>
                          [{skill.requiredToolsets.join(', ')}]
                        </p>
                        <p className="m-0 mt-1" style={{ color: 'var(--ink-secondary)' }}>{skill.permissionsNote}</p>
                      </div>
                    </div>

                    <div className="text-xs space-y-1" style={{ color: 'var(--ink-secondary)' }}>
                      <strong style={{ color: 'var(--ink-primary)' }}>Limitations:</strong>
                      <ul className="m-0 pl-5 space-y-0.5">
                        {skill.limitations.map((l, idx) => (
                          <li key={idx}>{l}</li>
                        ))}
                      </ul>
                    </div>

                    <CodeSnippet
                      title={skill.targetPath}
                      language="markdown"
                      badge="recommendation"
                      sourceKeys={['docs-creating-skills']}
                      code={skill.skillMarkdown}
                      maxHeightClass="max-h-80"
                      metadata={{
                        targetFile: skill.targetPath,
                        prerequisites: `Run \`mkdir -p ~/.hermes/skills/${skill.category}/${skill.name}\`, then save this file as SKILL.md. Start a new session (or run /reload skills).`,
                        expectedResult: `Appears in \`hermes skills list\` and becomes slash command \`/${skill.name}\` automatically.`,
                        rollback: skill.rollbackCommand,
                        securityNote: 'Markdown instructions only (zero bundled executable scripts). Always keep human review gates on outputs.',
                      }}
                    />

                    <CodeSnippet
                      title={`Safe dry-run test for /${skill.name}`}
                      language="bash"
                      code={`# Create folder first:
mkdir -p ~/.hermes/skills/${skill.category}/${skill.name}
# After pasting SKILL.md into that folder, run a safe test:
${skill.safeTestCommand}`}
                    />
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </section>

      <SectionFooter
        summaryBullets={[
          'Skills are on-demand Markdown recipe files (~/.hermes/skills/); plugins are executable Python/JS code disabled until opted in.',
          'Use `hermes mcp add` (not removed `hermes mcp install`) and pick `select` to limit tools to what you actually need.',
          'Vet every third-party skill or plugin with the 8-point checklist and test custom SKILL.md files in a scratch profile first.',
        ]}
        nextSection="use-cases"
        nextLabel="5. Ten Practical Use Cases"
        onNavigate={onNavigate}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
      />
    </article>
  )
}
