import { useState } from 'react'
import { AlertOctagon, LifeBuoy, Scale, Wrench } from 'lucide-react'
import { DIAGNOSTIC_FLOWS } from '../data/troubleshooting'
import {
  CiteGroup,
  CodeSnippet,
  ExternalDocLink,
  RichInline,
  SafetyCallout,
  SectionFooter,
  SectionHeader,
} from '../components/ui'
import type { SectionId } from '../types'

interface TroubleshootingViewProps {
  isCompleted: boolean
  onToggleComplete: () => void
  onNavigate: (section: SectionId) => void
}

export function TroubleshootingView({
  isCompleted,
  onToggleComplete,
  onNavigate,
}: TroubleshootingViewProps) {
  const [selectedId, setSelectedId] = useState<string>(DIAGNOSTIC_FLOWS[0].id)
  const active = DIAGNOSTIC_FLOWS.find((d) => d.id === selectedId) ?? DIAGNOSTIC_FLOWS[0]

  return (
    <article className="space-y-8">
      <SectionHeader
        moduleTag="Module 7 · Troubleshooting & Responsible Operation"
        title="Calm Diagnostic Flows, Emergency Recovery & Ethics"
        whyItMatters="When an agent breaks or surprises you, panic causes bad fixes (like deleting database log files or flipping on YOLO mode). Follow these numbered flows one step at a time."
        estMinutes={8}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        status="verified"
      />

      {/* ALWAYS-VISIBLE Emergency Stop Card */}
      <SafetyCallout variant="danger" title="Emergency Stop — Suspected unsafe behavior or leaked API key">
        <ol className="m-0 pl-5 space-y-1">
          <li><strong>Stop active runs immediately:</strong> press <code className="inline-code">Ctrl+C</code> in CLI, send <code className="inline-code">/stop</code> in chat, quit Hermes Desktop, and run <code className="inline-code">hermes gateway stop</code>.</li>
          <li><strong>Revoke &amp; rotate exposed secrets FIRST</strong> at the provider dashboard (OpenRouter, Anthropic, OpenAI, Nous Portal, Telegram BotFather, etc.), then update <code className="inline-code">~/.hermes/.env</code>.</li>
          <li><strong>Inspect logs:</strong> read <code className="inline-code">~/.hermes/logs/errors.log</code> and <code className="inline-code">gateway.log</code> (secrets auto-redacted).</li>
          <li><strong>Do NOT delete</strong> <code className="inline-code">state.db-wal</code> or <code className="inline-code">state.db-shm</code>, and do NOT ask the agent itself to repair a locked database.</li>
        </ol>
      </SafetyCallout>

      {/* Interactive Symptom Diagnostic Picker */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Wrench className="w-5 h-5" style={{ color: 'var(--accent)' }} />
          <h2 className="text-xl sm:text-2xl font-bold m-0">Interactive diagnostic picker — choose your symptom</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Symptom list */}
          <div className="lg:col-span-5 space-y-1.5" role="tablist" aria-label="Troubleshooting symptoms">
            {DIAGNOSTIC_FLOWS.map((flow) => {
              const isSelected = flow.id === active.id
              return (
                <button
                  key={flow.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(flow.id)}
                  className="w-full text-left p-3 rounded-xl cursor-pointer transition-colors"
                  style={{
                    backgroundColor: isSelected ? 'var(--accent-soft)' : 'var(--bg-surface)',
                    border: `1.5px solid ${isSelected ? 'var(--accent)' : 'var(--border-subtle)'}`,
                  }}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider" style={{ color: isSelected ? 'var(--accent)' : 'var(--ink-muted)' }}>
                      {flow.category}
                    </span>
                    {flow.severity === 'urgent' && (
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded" style={{ backgroundColor: 'var(--danger-soft)', color: 'var(--danger)' }}>
                        Urgent
                      </span>
                    )}
                    {flow.severity === 'cost' && (
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded" style={{ backgroundColor: 'var(--caution-soft)', color: 'var(--caution)' }}>
                        Billing / Cost
                      </span>
                    )}
                  </div>
                  <span className="text-xs sm:text-sm font-semibold block leading-snug" style={{ color: 'var(--ink-primary)' }}>
                    {flow.symptom}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Active flow walkthrough */}
          <div className="lg:col-span-7 surface-card p-5 space-y-4 h-fit" role="tabpanel">
            <div className="space-y-1 pb-3 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
              <div className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
                {active.category}
                <CiteGroup keys={active.sourceKeys} />
              </div>
              <h3 className="text-lg font-bold m-0">{active.symptom}</h3>
              <p className="text-sm m-0" style={{ color: 'var(--ink-secondary)' }}>
                {active.quickSummary}
              </p>
            </div>

            <ol className="list-none m-0 p-0 space-y-3.5">
              {active.steps.map((st, idx) => (
                <li key={idx} className="muted-card p-3.5 space-y-2 text-sm">
                  <div className="flex items-center gap-2 font-bold">
                    <span
                      className="w-6 h-6 rounded-full inline-flex items-center justify-center text-xs text-white shrink-0"
                      style={{ backgroundColor: 'var(--accent)' }}
                    >
                      {idx + 1}
                    </span>
                    {st.title}
                  </div>
                  <p className="m-0 text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    <RichInline text={st.action} />
                  </p>
                  {st.command && <CodeSnippet language="bash" code={st.command} />}
                  <p className="m-0 text-xs" style={{ color: 'var(--ink-muted)' }}>
                    <strong>Still not working?</strong> <RichInline text={st.ifItFails} />
                  </p>
                </li>
              ))}
            </ol>

            <div
              className="rounded-xl p-3.5 text-xs flex items-start gap-2.5"
              style={{
                backgroundColor: 'var(--danger-soft)',
                border: '1px solid var(--danger-border)',
                color: 'var(--danger)',
              }}
            >
              <AlertOctagon className="w-4 h-4 shrink-0 mt-0.5" />
              <div>
                <strong>When to stop:</strong> <RichInline text={active.whenToStop} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Legal, Platform, Privacy, Copyright & Disclosure */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Scale className="w-5 h-5" style={{ color: 'var(--accent)' }} />
          <h2 className="text-xl sm:text-2xl font-bold m-0">Responsible operation: copyright, privacy, ToS &amp; disclosures</h2>
        </div>
        <p className="text-xs m-0" style={{ color: 'var(--ink-muted)' }}>
          Educational hygiene overview — NOT legal advice. Consult a qualified attorney in your jurisdiction for binding contracts,
          regulated products, or privacy compliance audits.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="surface-card p-4 space-y-1.5">
            <h3 className="text-base font-bold m-0">Sponsorship &amp; ad disclosures</h3>
            <p className="text-xs sm:text-sm m-0 leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              Paid UGC, gifted products, sponsored newsletter sections, and affiliate links require clear, conspicuous disclosure
              in plain language (for example under US FTC Endorsement Guides, UK ASA rules, or Brazil’s CONAR guidelines). Never
              bury disclosures in a pile of hashtags or hide commercial ties.
            </p>
          </div>
          <div className="surface-card p-4 space-y-1.5">
            <h3 className="text-base font-bold m-0">Copyright, likeness &amp; asset rights</h3>
            <p className="text-xs sm:text-sm m-0 leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              Verify commercial licenses for stock video, photos, fonts, sound effects, and music (personal TikTok/Instagram audio
              often cannot be used in paid ads). Never impersonate a real person’s voice or likeness, and never copy competitor
              articles or product descriptions verbatim.
            </p>
          </div>
          <div className="surface-card p-4 space-y-1.5">
            <h3 className="text-base font-bold m-0">Client data, NDAs &amp; privacy laws</h3>
            <p className="text-xs sm:text-sm m-0 leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              Respect GDPR, CCPA, and LGPD data-minimization principles: scrub customer PII before pasting support tickets or
              transcripts into AI tools, isolate every client inside their own Hermes profile, verify provider data-retention/no-training
              terms before sending NDA materials, and delete client exports when the project ends.
            </p>
          </div>
          <div className="surface-card p-4 space-y-1.5">
            <h3 className="text-base font-bold m-0">Platform terms of service</h3>
            <p className="text-xs sm:text-sm m-0 leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              Respect messaging platform rules, rate limits, and anti-spam rules. Do not bypass paywalls, scrape private profiles
              behind logins without permission, or run unsolicited automated DM/email blasts. Check current platform disclosure rules
              for realistic AI-generated media.
            </p>
          </div>
        </div>
      </section>

      {/* Official Support Channels */}
      <section className="muted-card p-5 space-y-2.5 text-sm">
        <h2 className="text-base font-bold m-0 flex items-center gap-2">
          <LifeBuoy className="w-4 h-4" style={{ color: 'var(--accent)' }} />
          Where to get official help (without leaking secrets!)
        </h2>
        <p className="text-xs sm:text-sm m-0" style={{ color: 'var(--ink-secondary)' }}>
          Always strip API keys, OAuth tokens, personal IDs, and private file paths before posting logs or screenshots publicly:
        </p>
        <ul className="m-0 pl-5 space-y-1 text-xs sm:text-sm">
          <li>
            <ExternalDocLink href="https://hermes-agent.nousresearch.com/docs">Official Hermes Agent Documentation</ExternalDocLink>{' '}
            — canonical source of truth.
          </li>
          <li>
            <ExternalDocLink href="https://github.com/NousResearch/hermes-agent/issues">GitHub Issues</ExternalDocLink>{' '}
            — reproducible bug reports (include <code className="inline-code">hermes --version</code> &amp; OS).
          </li>
          <li>
            <ExternalDocLink href="https://github.com/NousResearch/hermes-agent/discussions">GitHub Discussions</ExternalDocLink>{' '}
            — workflow questions and skill recipes.
          </li>
          <li>
            <ExternalDocLink href="https://github.com/NousResearch/hermes-agent/releases">GitHub Releases</ExternalDocLink>{' '}
            — check changelogs and latest patched versions before troubleshooting old bugs.
          </li>
        </ul>
      </section>

      <SectionFooter
        summaryBullets={[
          'When stuck, start with `hermes doctor`, check which profile you are in, and never enable YOLO mode to silence an error.',
          'For storage locks: stop ALL Hermes processes first, never delete `state.db-wal`/`-shm`, and inspect with `--inspect-only`.',
          'For leaked secrets: stop the gateway, revoke & rotate the key at your provider FIRST, then update `~/.hermes/.env`.',
        ]}
        nextSection="sources"
        nextLabel="Sources & Verification Ledger"
        onNavigate={onNavigate}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
      />
    </article>
  )
}
