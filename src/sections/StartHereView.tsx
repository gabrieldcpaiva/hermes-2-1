import { ArchitectureDiagram } from '../components/ArchitectureDiagram'
import {
  Cite,
  CiteGroup,
  DeepDive,
  RichInline,
  SafetyCallout,
  SectionFooter,
  SectionHeader,
  VerificationBadge,
} from '../components/ui'
import { GLOSSARY_TERMS } from '../data/glossary'
import { HERMES_CURATED_VERSION, HERMES_LATEST_DATE, HERMES_LATEST_VERSION } from '../data/sources'
import type { SectionId } from '../types'

interface StartHereViewProps {
  isCompleted: boolean
  onToggleComplete: () => void
  onNavigate: (section: SectionId) => void
}

export function StartHereView({ isCompleted, onToggleComplete, onNavigate }: StartHereViewProps) {
  return (
    <article className="space-y-8">
      <SectionHeader
        moduleTag="Module 1 · Start Here"
        title="What Hermes Agent & “Hermes Bots” Actually Are"
        whyItMatters="Knowing the difference between an agent, a profile, a Bot Mode bot, a messaging bot, and unofficial third-party projects saves hours of confusion—and keeps you from installing the wrong thing."
        estMinutes={6}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        status="verified"
      />

      {/* Plain-English overview */}
      <section className="space-y-4 prose-measure">
        <h2 className="text-xl sm:text-2xl font-bold m-0">The 30-second plain-English answer</h2>
        <p className="m-0">
          <strong>Hermes Agent</strong> is a free, open-source (MIT-licensed) AI agent built by{' '}
          <strong>Nous Research</strong>.<Cite k="gh-repo" /> Unlike a plain chat box that forgets everything when you close the
          tab, Hermes connects an AI language model to real tools on your computer or cloud sandbox, keeps curated memory across
          sessions, learns reusable <strong>skills</strong> (Markdown recipe files), and runs scheduled tasks—all controllable
          from your terminal, <strong>Hermes Desktop</strong>, a browser workspace, or messaging apps like Telegram, Discord, and
          Slack.<CiteGroup keys={['gh-repo', 'docs-messaging', 'sec-alphasignal']} />
        </p>
        <p className="text-sm m-0" style={{ color: 'var(--ink-muted)' }}>
          Current stable version verified in this guide: <strong>{HERMES_LATEST_VERSION}</strong> ({HERMES_LATEST_DATE}); last
          major curated release: {HERMES_CURATED_VERSION}.<CiteGroup keys={['gh-releases', 'sec-alphasignal']} />
        </p>
      </section>

      {/* What it IS vs IS NOT */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="surface-card p-5 space-y-2.5">
          <h3 className="text-base font-bold m-0" style={{ color: 'var(--success)' }}>
            What Hermes Agent IS
          </h3>
          <ul className="m-0 pl-5 space-y-1.5 text-sm" style={{ color: 'var(--ink-secondary)' }}>
            <li>Open-source agent framework (MIT license) you run on your machine, server, Docker, or Hermes Cloud.<Cite k="gh-repo" /></li>
            <li>Model-agnostic: use Nous Portal, OpenRouter, Anthropic, OpenAI, xAI, Google, or local OpenAI-compatible models.<Cite k="docs-providers" /></li>
            <li>Persistent across sessions via bounded memory files (<code className="inline-code">MEMORY.md</code> / <code className="inline-code">USER.md</code>) and <code className="inline-code">session_search</code>.<Cite k="docs-memory" /></li>
            <li>Extensible with on-demand <code className="inline-code">SKILL.md</code> files, plugins, and MCP servers.<CiteGroup keys={['docs-skills', 'docs-plugins', 'docs-mcp']} /></li>
          </ul>
        </div>
        <div className="surface-card p-5 space-y-2.5">
          <h3 className="text-base font-bold m-0" style={{ color: 'var(--danger)' }}>
            What Hermes Agent is NOT
          </h3>
          <ul className="m-0 pl-5 space-y-1.5 text-sm" style={{ color: 'var(--ink-secondary)' }}>
            <li><strong>Not free unlimited AI inference:</strong> Hermes software is free, but you pay your chosen model/tool provider (aside from any trial/free tier).<Cite k="docs-quickstart" /></li>
            <li><strong>Not a visual video editor (NLE):</strong> It cannot replace DaVinci Resolve, Premiere Pro, or CapCut timelines (though it runs FFmpeg &amp; opt-in video tools).</li>
            <li><strong>Not “set it and print money”:</strong> Client work still demands human judgment, taste, fact-checking, rights checks, and communication.</li>
            <li><strong>Not safe to run blind with full permissions:</strong> Always keep approval gates active and isolate untrusted files.</li>
          </ul>
        </div>
      </div>

      {/* Simple Analogy */}
      <section className="surface-card p-5 sm:p-6 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg sm:text-xl font-bold m-0">The Desk Analogy (easy way to remember everything)</h2>
          <VerificationBadge status="recommendation" customLabel="Learning analogy" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-sm pt-1">
          {[
            ['Model Provider', 'The brain', 'Does the reasoning and writing (you can swap brains anytime with `hermes model`).'],
            ['Tools & Toolsets', 'The hands', 'File editor, web search, browser, terminal, FFmpeg (~85 built-in tools).'],
            ['Skills (SKILL.md)', 'Recipe cards', 'Stay tucked in a drawer until needed—then opened as `/skill-name`.'],
            ['MEMORY.md / USER.md', 'Sticky-note board', 'Short pinned reminders read once at the start of every session.'],
            ['Profile', 'A separate locked desk', 'Isolated folder for one role or client—keys and memories never mix.'],
            ['Gateway & Bot Mode', 'Switchboard + team sidebar', 'Connects Telegram/Discord/cron and displays profiles as named Bots in Desktop.'],
          ].map(([term, metaphor, desc]) => (
            <div key={term} className="muted-card p-3.5 space-y-1">
              <div className="font-bold text-xs uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
                {term}
              </div>
              <div className="font-bold text-sm">{metaphor}</div>
              <p className="text-xs m-0 leading-snug" style={{ color: 'var(--ink-secondary)' }}>
                <RichInline text={desc} />
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive SVG Architecture */}
      <ArchitectureDiagram />

      {/* CRITICAL DISAMBIGUATION: What does "Hermes Bots" mean? */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="text-xl sm:text-2xl font-bold m-0">Wait — what does “Hermes Bots” actually mean?</h2>
          <VerificationBadge status="verified" customLabel="3-way disambiguation" />
        </div>
        <p className="text-sm sm:text-base m-0 prose-measure" style={{ color: 'var(--ink-secondary)' }}>
          People use the phrase <strong>“Hermes Bots”</strong> for three different things in late 2026. Knowing which one a tutorial
          means prevents installing third-party software by mistake:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="surface-card p-4 sm:p-5 space-y-2" style={{ borderTop: '3px solid var(--accent)' }}>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold" style={{ color: 'var(--accent)' }}>Meaning #1 · Official</span>
              <VerificationBadge status="verified" customLabel="Built-in" />
            </div>
            <h3 className="text-base font-bold m-0">
              Hermes Desktop Bot Mode
              <CiteGroup keys={['docs-bot-mode', 'gh-bot-mode-archived']} />
            </h3>
            <p className="text-xs sm:text-sm m-0 leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              Built directly into <strong>Hermes Desktop</strong> and <strong>on by default</strong> (in-tree plugin{' '}
              <code className="inline-code">apps/desktop/src/plugins/hermes-bots/</code>; the old standalone{' '}
              <code className="inline-code">Hermes-Bot-Mode</code> repo is now archived). Turns your Hermes profiles into a roster
              of named <strong>Bots</strong> with avatars, permanent Bot Chats, Routines, Group Chats (2–6 bots), and direct{' '}
              <code className="inline-code">message_agent</code> messaging.
            </p>
          </div>

          <div className="surface-card p-4 sm:p-5 space-y-2" style={{ borderTop: '3px solid var(--success)' }}>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold" style={{ color: 'var(--success)' }}>Meaning #2 · Official</span>
              <VerificationBadge status="verified" customLabel="Core Gateway" />
            </div>
            <h3 className="text-base font-bold m-0">
              Messaging Gateway Bots
              <CiteGroup keys={['docs-profiles', 'docs-messaging']} />
            </h3>
            <p className="text-xs sm:text-sm m-0 leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              Platform bot accounts (on Telegram, Discord, Slack, WhatsApp, Signal, Email, Matrix, Microsoft Teams, etc.)
              connected to Hermes through <code className="inline-code">hermes gateway</code> using each platform’s bot token so
              you can chat from your phone.
            </p>
          </div>

          <div className="surface-card p-4 sm:p-5 space-y-2" style={{ borderTop: '3px solid var(--warm)' }}>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold" style={{ color: 'var(--warm)' }}>Meaning #3 · Unofficial</span>
              <VerificationBadge status="community" />
            </div>
            <h3 className="text-base font-bold m-0">
              Strugglechen1337/Hermes-Bot PWA
              <Cite k="comm-hermes-bot-pwa" />
            </h3>
            <p className="text-xs sm:text-sm m-0 leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              An independent, community-built mobile web app (PWA + Node BFF) also branded “Hermes Bots” designed to sit behind
              Tailscale for iPhone/iPad. It is <strong>NOT built or maintained by Nous Research</strong>—audit its code before
              ever installing it.
            </p>
          </div>
        </div>

        {/* Comparison Table */}
        <div className="overflow-x-auto surface-card">
          <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[620px]">
            <thead>
              <tr style={{ backgroundColor: 'var(--bg-muted)', borderBottom: '1px solid var(--border-subtle)' }}>
                <th className="p-3 font-bold">Concept</th>
                <th className="p-3 font-bold">What it actually is</th>
                <th className="p-3 font-bold">Own memory &amp; keys?</th>
                <th className="p-3 font-bold">CLI equivalent</th>
              </tr>
            </thead>
            <tbody className="divide-y" style={{ borderColor: 'var(--border-subtle)' }}>
              <tr>
                <td className="p-3 font-semibold">Session</td>
                <td className="p-3">One single conversation thread</td>
                <td className="p-3">Shares its profile’s</td>
                <td className="p-3"><code className="inline-code">hermes chat</code></td>
              </tr>
              <tr>
                <td className="p-3 font-semibold">Profile <Cite k="docs-profiles" /></td>
                <td className="p-3">Isolated home folder (<code className="inline-code">~/.hermes/profiles/&lt;name&gt;/</code>)</td>
                <td className="p-3">Yes — fully isolated</td>
                <td className="p-3"><code className="inline-code">hermes -p &lt;name&gt; chat</code></td>
              </tr>
              <tr>
                <td className="p-3 font-semibold">Bot Mode Bot <Cite k="docs-bot-mode" /></td>
                <td className="p-3">A profile displayed in Desktop’s Bots roster with a permanent Bot Chat</td>
                <td className="p-3">Yes (it <em>is</em> the profile!)</td>
                <td className="p-3"><code className="inline-code">hermes -p &lt;bot&gt; chat -c "Bot Chat"</code></td>
              </tr>
              <tr>
                <td className="p-3 font-semibold">Messaging Bot <Cite k="docs-profiles" /></td>
                <td className="p-3">Chat account (e.g. Telegram/Discord) linked via bot token</td>
                <td className="p-3">Uses its gateway’s profile</td>
                <td className="p-3"><code className="inline-code">hermes gateway start</code></td>
              </tr>
              <tr>
                <td className="p-3 font-semibold">Subagent <Cite k="docs-tools-ref" /></td>
                <td className="p-3">Temporary child assistant spawned by <code className="inline-code">delegate_task</code></td>
                <td className="p-3">Temporary fresh thread only</td>
                <td className="p-3">Spawned automatically in chat</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Honest expectations & Safety */}
      <SafetyCallout variant="caution" title="Important reality check before you start">
        <p className="m-0">
          <strong>AI agents multiply both clarity and sloppiness.</strong> When you give Hermes a crisp brief, verified facts,
          and human review gates, it saves real time. When you ask it to work autonomously on vague goals with live credentials,
          it can burn API credits, invent claims, or run risky commands. Start small: <em>one clean local chat first</em>.<Cite k="docs-quickstart" />
        </p>
      </SafetyCallout>

      <DeepDive
        title="Go deeper: Realistic costs, setup effort & common misconceptions"
        subtitle="Optional 2-minute breakdown of what actually costs money and what stays free"
      >
        <ul className="m-0 pl-5 space-y-2">
          <li>
            <strong>Software cost:</strong> $0 (MIT License).<Cite k="gh-repo" />
          </li>
          <li>
            <strong>Model &amp; tool cost:</strong> Variable pay-per-token API (OpenRouter, Anthropic, OpenAI, etc.) or a unified{' '}
            <strong>Nous Portal</strong> subscription covering 300+ models plus the Tool Gateway (web search, image gen, TTS,
            cloud browser).<Cite k="docs-portal" /> Fresh interactive installs also offer a free{' '}
            <code className="inline-code">nous/welcome</code> starter option when available.<Cite k="docs-quickstart" />
          </li>
          <li>
            <strong>Typical first setup time:</strong> ~10–15 minutes for Desktop/CLI install + first working chat; expect 1–2
            weeks of light daily use before scheduling unattended cron routines or multi-bot rosters.
          </li>
          <li>
            <strong>Common misconception #1:</strong> “My Claude Pro subscription plugs straight into Hermes.”{' '}
            <em>False</em> — official docs confirm Claude Pro cannot use Anthropic OAuth.<Cite k="docs-providers" />
          </li>
          <li>
            <strong>Common misconception #2:</strong> “Two terminals on the same profile is faster.”{' '}
            <em>Dangerous</em> — official docs warn never to point two agent processes at the same profile because both write
            memory automatically and corrupt state.<Cite k="docs-profiles" />
          </li>
          <li>
            <strong>Need a quick term lookup?</strong>{' '}
            <button
              type="button"
              onClick={() => onNavigate('glossary')}
              className="underline font-semibold cursor-pointer"
              style={{ color: 'var(--accent)' }}
            >
              Open the plain-English Glossary ({GLOSSARY_TERMS.length} terms) →
            </button>
          </li>
        </ul>
      </DeepDive>

      <SectionFooter
        summaryBullets={[
          'Hermes Agent (Nous Research, MIT, v0.23.6) connects AI models to tools, memory, skills, and messaging gateways.',
          '“Every Bot is a profile, but not every profile is a Bot.” Official Bot Mode ships built-in and default-on inside Hermes Desktop.',
          'Always distinguish official Bot Mode & messaging bots from unofficial community repos like Strugglechen1337/Hermes-Bot.',
        ]}
        nextSection="install"
        nextLabel="2. Install & First Run"
        onNavigate={onNavigate}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
      />
    </article>
  )
}
