import { useState } from 'react'
import {
  Cite,
  CiteGroup,
  CodeSnippet,
  DeepDive,
  ExternalDocLink,
  InteractiveChecklist,
  RichInline,
  SafetyCallout,
  SectionFooter,
  SectionHeader,
} from '../components/ui'
import type { ChecklistItemData, SectionId } from '../types'

interface InstallViewProps {
  checkedItems: Record<string, boolean>
  onToggleCheck: (id: string) => void
  onResetChecklist: (ids: string[]) => void
  isCompleted: boolean
  onToggleComplete: () => void
  onNavigate: (section: SectionId) => void
}

type PlatformKey = 'macos' | 'windows' | 'linux' | 'docker' | 'termux'

const FIRST_RUN_CHECKS: ChecklistItemData[] = [
  {
    id: 'inst-1',
    label: 'Verified I downloaded ONLY from nousresearch.com, github.com/NousResearch/hermes-agent, or Docker Hub nousresearch/hermes-agent',
    critical: true,
  },
  {
    id: 'inst-2',
    label: 'Installed Hermes and reloaded my shell (`source ~/.bashrc` or `source ~/.zshrc` if using CLI)',
  },
  {
    id: 'inst-3',
    label: '`hermes --version` prints a current stable version (v0.23.6+ recommended)',
  },
  {
    id: 'inst-4',
    label: '`hermes doctor` completed with no blocking storage or PATH errors',
  },
  {
    id: 'inst-5',
    label: 'Selected a model provider AND set a budget / spending cap in my provider dashboard',
    critical: true,
  },
  {
    id: 'inst-6',
    label: 'Completed one read-only test chat (`hermes chat --toolsets safe -q "Reply with: ready."`)',
  },
  {
    id: 'inst-7',
    label: 'Confirmed session resume works (`hermes --continue`)',
  },
]

export function InstallView({
  checkedItems,
  onToggleCheck,
  onResetChecklist,
  isCompleted,
  onToggleComplete,
  onNavigate,
}: InstallViewProps) {
  const [platform, setPlatform] = useState<PlatformKey>('macos')

  return (
    <article className="space-y-8">
      <SectionHeader
        moduleTag="Module 2 · Installation"
        title="Install Hermes Agent & Complete One Safe First Run"
        whyItMatters="The #1 rule from the official quickstart: if Hermes cannot finish one normal plain chat, do not add gateways, bots, or cron yet. Nail the clean foundation first."
        estMinutes={10}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        status="verified"
      />

      {/* ALWAYS-VISIBLE Phishing & Official Domains Security Warning */}
      <SafetyCallout variant="danger" title="Verify official domains BEFORE running any installer">
        <p className="m-0">
          Lookalike domains using <code className="inline-code">.icu</code>, <code className="inline-code">.org</code>, or{' '}
          <code className="inline-code">.ai</code> have copied Hermes branding.<Cite k="docs-domains" /> Official Nous Research
          sources are <strong>ONLY</strong>:
        </p>
        <ul className="m-0 pl-5 space-y-1">
          <li>
            <strong>Website, docs &amp; installers:</strong>{' '}
            <ExternalDocLink href="https://hermes-agent.nousresearch.com">hermes-agent.nousresearch.com</ExternalDocLink>{' '}
            (must end in <code className="inline-code">.nousresearch.com</code>!)
          </li>
          <li>
            <strong>Source code &amp; releases:</strong>{' '}
            <ExternalDocLink href="https://github.com/NousResearch/hermes-agent">github.com/NousResearch/hermes-agent</ExternalDocLink>
          </li>
          <li>
            <strong>Docker Hub image:</strong> <code className="inline-code">nousresearch/hermes-agent</code>
          </li>
        </ul>
        <p className="m-0 text-xs">
          <strong>Version security note:</strong> Stay updated to <strong>v0.23.6+</strong>. Secondary practitioner documentation
          reports two prior high-severity advisories (CVE-2026-130164 fixed in v0.23.2; GHSA-8hwc-9vw4-p6q9 fixed in v0.21.1) —
          verify directly on GitHub Security Advisories if upgrading an older machine.<CiteGroup keys={['gh-releases', 'sec-crosley']} />
        </p>
      </SafetyCallout>

      {/* Step 1: Pick your OS */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold m-0">Step 1 — Pick your operating system</h2>
        <p className="text-sm m-0" style={{ color: 'var(--ink-secondary)' }}>
          For most beginners on macOS (Apple Silicon) or Windows 11, the <strong>Hermes Desktop bundle</strong> is the lowest-friction
          choice because it includes Python, dependencies, the CLI, and built-in Bot Mode.<CiteGroup keys={['docs-install', 'docs-quickstart']} />
          {' '}Note: community FAQ reports PyPI (<code className="inline-code">pip install hermes-agent</code>) stopped updating at v0.19.0 — use the active paths below instead.<Cite k="sec-faq" />
        </p>

        <div className="flex flex-wrap gap-2 no-print" role="tablist" aria-label="Operating system selector">
          {(
            [
              ['macos', 'macOS'],
              ['windows', 'Windows'],
              ['linux', 'Linux / WSL2'],
              ['docker', 'Docker'],
              ['termux', 'Android (Termux)'],
            ] as [PlatformKey, string][]
          ).map(([key, label]) => (
            <button
              key={key}
              role="tab"
              type="button"
              aria-selected={platform === key}
              onClick={() => setPlatform(key)}
              className="px-3.5 py-2 rounded-xl text-sm font-semibold cursor-pointer transition-colors"
              style={{
                backgroundColor: platform === key ? 'var(--accent)' : 'var(--bg-surface)',
                color: platform === key ? '#ffffff' : 'var(--ink-secondary)',
                border: `1px solid ${platform === key ? 'var(--accent)' : 'var(--border-strong)'}`,
              }}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="surface-card p-5 space-y-4" role="tabpanel">
          {platform === 'macos' && (
            <>
              <h3 className="text-lg font-bold m-0">
                macOS (Apple Silicon vs. Intel)
                <Cite k="docs-install" />
              </h3>
              <ul className="m-0 pl-5 text-sm space-y-1.5" style={{ color: 'var(--ink-secondary)' }}>
                <li>
                  <strong>Apple Silicon (<code className="inline-code">arm64</code>, macOS 13 Ventura or later):</strong>{' '}
                  Recommended path — download the official DMG from{' '}
                  <ExternalDocLink href="https://hermes-agent.nousresearch.com/">hermes-agent.nousresearch.com</ExternalDocLink>,
                  open it, and drag <strong>Hermes Agent.app</strong> into Applications.
                </li>
                <li>
                  <strong>Intel Macs (<code className="inline-code">x86_64</code>) or macOS 12 and older:</strong> The Desktop
                  bundle is <strong>not supported</strong>. Use the CLI source installer below instead (requires Git + curl).
                </li>
              </ul>
              <CodeSnippet
                title="macOS CLI source installer (inspect first recommended)"
                language="bash"
                badge="verified"
                sourceKeys={['docs-install']}
                code={`# Safer habit: download & skim the script first if you prefer
curl -fsSL https://hermes-agent.nousresearch.com/install.sh -o install-hermes.sh
less install-hermes.sh   # press 'q' when done inspecting
bash install-hermes.sh

# Or the official one-liner directly:
curl -fsSL https://hermes-agent.nousresearch.com/install.sh | bash

# Reload your shell (zsh is default on modern macOS)
source ~/.zshrc
hermes --version`}
                metadata={{
                  targetFile: 'Clones to ~/.hermes/hermes-agent/, launcher at ~/.local/bin/hermes, data at ~/.hermes/',
                  prerequisites: 'macOS with curl, git, tar, and SHA-256 tools. Installer fetches pinned Python, Node.js, ripgrep, FFmpeg, Chromium, and cua-driver automatically.',
                  expectedResult: 'Prints your installed Hermes version (e.g., v0.23.6).',
                  rollback: 'Remove install-hermes.sh after install. Back up ~/.hermes/ before removing ~/.hermes/ and ~/.local/bin/hermes.',
                  securityNote: 'Never run curl|bash from any URL outside nousresearch.com or github.com/NousResearch/hermes-agent.',
                }}
              />
            </>
          )}

          {platform === 'windows' && (
            <>
              <h3 className="text-lg font-bold m-0">
                Windows (Native — No WSL Required)
                <CiteGroup keys={['gh-repo', 'docs-install']} />
              </h3>
              <ul className="m-0 pl-5 text-sm space-y-1.5" style={{ color: 'var(--ink-secondary)' }}>
                <li>
                  <strong>Windows 11 22H2+ (<code className="inline-code">10.0.22621.0</code>+, x64 or ARM64):</strong> Install
                  from the <strong>Microsoft Store</strong>, or download the signed <code className="inline-code">.appinstaller</code>{' '}
                  file from{' '}
                  <ExternalDocLink href="https://hermes-agent.nousresearch.com/">hermes-agent.nousresearch.com</ExternalDocLink>.
                  (Note: Store installs update through the Store.)
                </li>
                <li>
                  <strong>Windows 10 or older Windows 11:</strong> The MSIX Desktop bundle is unsupported — use the native
                  PowerShell installer below (or WSL2 with the Linux tab).
                </li>
              </ul>
              <CodeSnippet
                title="Windows native PowerShell CLI installer"
                language="powershell"
                badge="verified"
                sourceKeys={['docs-install']}
                code={`# Run inside Windows PowerShell (official one-liner):
iex (irm https://hermes-agent.nousresearch.com/install.ps1)

# Optional: add Hermes Desktop later after CLI install:
hermes desktop

# Open a fresh PowerShell window, then verify:
hermes --version`}
                metadata={{
                  targetFile: 'Installs Hermes CLI, runtime, and user data under your user profile .hermes directory.',
                  prerequisites: 'PowerShell + Git + internet access to download pinned Python, Node.js, ripgrep, FFmpeg, Chromium, and cua-driver.',
                  expectedResult: 'CLI, gateway, TUI, and tools work natively without WSL.',
                  rollback: 'Uninstall Microsoft Store app via Windows Settings → Apps, or remove the local .hermes install directory after backing up config/.env.',
                  securityNote: 'You can inspect the script first with `irm https://hermes-agent.nousresearch.com/install.ps1 -OutFile install.ps1; notepad install.ps1`.',
                }}
              />
            </>
          )}

          {platform === 'linux' && (
            <>
              <h3 className="text-lg font-bold m-0">
                Linux &amp; WSL2 (Desktop or Server)
                <Cite k="docs-install" />
              </h3>
              <p className="text-sm m-0" style={{ color: 'var(--ink-secondary)' }}>
                The official <code className="inline-code">install.sh</code> script is the standard Linux &amp; headless-server
                path. Linux AppImages exist for canary and opt-in <code className="inline-code">--with linux</code> releases
                (requiring Ubuntu 22.04/Debian 12 <code className="inline-code">glibc 2.35+</code> on x86_64, or Ubuntu
                24.04/Debian 13 <code className="inline-code">glibc 2.39+</code> on arm64), though no download page lists them yet.<Cite k="docs-install" />
              </p>
              <CodeSnippet
                title="Linux / WSL2 CLI source installer"
                language="bash"
                badge="verified"
                sourceKeys={['docs-install']}
                code={`# Official Linux / WSL2 installer
curl -fsSL https://hermes-agent.nousresearch.com/install.sh | bash

# Reload shell profile & confirm launcher on PATH
source ~/.bashrc
hermes --version

# Optional: install & launch Desktop UI later (where supported)
hermes desktop`}
                metadata={{
                  targetFile: 'Code: ~/.hermes/hermes-agent/ · Wrapper: ~/.local/bin/hermes · Data: ~/.hermes/',
                  prerequisites: 'git, curl, tar, SHA-256 tools. For non-sudo service users, run as that user and export PATH="$HOME/.local/bin:$PATH".',
                  expectedResult: 'Prints installed version. On musl Linux (e.g., Alpine), Hermes uses system `chromium` on PATH instead of PM Chromium.',
                  rollback: 'Stop running gateway (`hermes gateway stop`), back up `~/.hermes/`, then remove installed files.',
                  securityNote: 'For a remote VPS, never expose raw gateway web listeners to the public internet without authentication, TLS, and firewall/Tailscale rules.',
                }}
              />
            </>
          )}

          {platform === 'docker' && (
            <>
              <h3 className="text-lg font-bold m-0">
                Official Docker Container
                <CiteGroup keys={['gh-releases', 'docs-install', 'docs-security']} />
              </h3>
              <p className="text-sm m-0" style={{ color: 'var(--ink-secondary)' }}>
                Official images are published <strong>only</strong> under the Docker Hub namespace{' '}
                <code className="inline-code">nousresearch/hermes-agent</code> (use <code className="inline-code">:stable</code>{' '}
                or <code className="inline-code">:latest</code>). Code lives in <code className="inline-code">/opt/hermes/</code>{' '}
                and persistent data mounts at <code className="inline-code">/opt/data/</code>.
              </p>
              <CodeSnippet
                title="Pull official image & remember -u hermes!"
                language="bash"
                badge="verified"
                sourceKeys={['gh-releases', 'docs-security']}
                code={`# Pull latest stable official image
docker pull nousresearch/hermes-agent:stable

# IMPORTANT: Official container runs as unprivileged user 'hermes' (uid 10000).
# Whenever running docker exec for approvals or diagnostics, ALWAYS pass -u hermes:
docker exec -u hermes -it <your-container-name> hermes doctor`}
                metadata={{
                  targetFile: 'Container mounts user data at /opt/data/ (select location with HERMES_HOME)',
                  prerequisites: 'Docker Engine or Docker Desktop installed.',
                  whatToReplace: 'Replace `<your-container-name>` with your running container name; consult official Docker docs page for the full compose file matching your OS.',
                  expectedResult: 'Clean isolated container environment without cluttering host runtimes.',
                  rollback: 'Stop and remove container (`docker rm -f <name>`); mounted `/opt/data/` persists until you remove it.',
                  securityNote: 'Running `docker exec` as default root creates approval files owned `0600 root:root` which the gateway silently ignores! Always pass `-u hermes`.',
                }}
              />
            </>
          )}

          {platform === 'termux' && (
            <>
              <h3 className="text-lg font-bold m-0">
                Android via Termux (aarch64 only)
                <CiteGroup keys={['docs-install', 'docs-domains']} />
              </h3>
              <p className="text-sm m-0" style={{ color: 'var(--ink-secondary)' }}>
                The desktop/server <code className="inline-code">install.sh</code> script is <strong>NOT</strong> the supported
                Termux installation path. On <code className="inline-code">aarch64</code> Android devices, follow the official{' '}
                <ExternalDocLink href="https://hermes-agent.nousresearch.com/docs/getting-started/termux">
                  Termux APT guide
                </ExternalDocLink>{' '}
                to configure the signed APT repository hosted on <code className="inline-code">hermes-assets.nousresearch.com</code>{' '}
                before running:
              </p>
              <CodeSnippet
                title="After configuring the official signed Termux APT repo"
                language="bash"
                badge="verified"
                sourceKeys={['docs-install']}
                code={`pkg install hermes-agent`}
                metadata={{
                  targetFile: 'Termux package installation (configure signed repo from official Termux docs first)',
                  prerequisites: 'aarch64 Android device with Termux and signed APT repo configured per official guide.',
                  expectedResult: 'Installs hermes-agent cleanly inside Termux.',
                  rollback: '`pkg uninstall hermes-agent`',
                  securityNote: 'Verify the APT source URL points strictly to `hermes-assets.nousresearch.com`.',
                }}
              />
            </>
          )}
        </div>

        <DeepDive
          title="What did the source installer actually download?"
          subtitle="Transparency check: Python, Node.js, FFmpeg, ripgrep, Chromium & cua-driver"
        >
          <p className="m-0">
            The official <code className="inline-code">install.sh</code> / <code className="inline-code">install.ps1</code> scripts
            clone the repository, bootstrap <code className="inline-code">uv</code>, and delegate dependency preparation to PM,
            which installs pinned versions of <strong>Python</strong>, <strong>Node.js</strong>, <strong>npm</strong>,{' '}
            <strong>pnpm</strong>, <strong>ripgrep</strong>, and <strong>FFmpeg</strong>—plus a pinned{' '}
            <strong>Chromium (Chrome for Testing)</strong> for local browsing and <code className="inline-code">cua-driver</code>{' '}
            for computer use.<Cite k="docs-install" /> If an optional browser download fails, installation still completes and prints
            a retry command.
          </p>
        </DeepDive>
      </section>

      {/* Step 2: Run Setup & Pick a Provider */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold m-0">Step 2 — Run setup &amp; pick a provider</h2>
        <p className="text-sm sm:text-base m-0 prose-measure" style={{ color: 'var(--ink-secondary)' }}>
          Fresh interactive runs of <code className="inline-code">hermes setup</code> ask one simple question (
          <em>“How do you want to power Hermes?”</em>) and offer five official modes:<Cite k="docs-quickstart" />
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-sm">
          {[
            ['1. Free, start now', 'No account or API key — uses `nous/welcome` once per OS user in an interactive terminal (shown when available).'],
            ['2. Nous Portal (easiest paid)', 'One OAuth login for 300+ models + Tool Gateway (web, images, TTS, cloud browser). Shortcut: `hermes setup --portal`.'],
            ['3. Own API key / sub', 'Pick OpenRouter, Anthropic, OpenAI/Codex, xAI, Google Gemini, Fireworks, or a local OpenAI-compatible endpoint.'],
            ['4. Full Setup', 'Walk through every single provider, toolset, terminal backend, and messaging screen manually.'],
            ['5. Blank Slate (strictest)', 'Starts with ONLY model + File Operations + Terminal enabled. Everything else (web, memory, skills, cron, MCP) stays OFF until opted in.'],
          ].map(([title, desc]) => (
            <div key={title} className="muted-card p-3.5 space-y-1">
              <div className="font-bold text-sm">{title}</div>
              <p className="text-xs m-0 leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                <RichInline text={desc} />
              </p>
            </div>
          ))}
        </div>

        <CodeSnippet
          title="Setup & provider commands"
          language="bash"
          badge="verified"
          sourceKeys={['docs-quickstart', 'docs-portal']}
          code={`# Recommended guided wizard (asks 1 question on fresh install):
hermes setup

# Fastest one-shot path if subscribing to Nous Portal (OAuth + Tool Gateway):
hermes setup --portal

# Or switch model/provider any time later:
hermes model`}
        />

        {/* Provider Billing Surprise Table */}
        <SafetyCallout variant="caution" title="Avoid the 4 biggest provider billing surprises">
          <div className="overflow-x-auto mt-2">
            <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[580px]">
              <thead>
                <tr style={{ borderBottom: '1px solid var(--caution-border)' }}>
                  <th className="py-2 pr-3 font-bold">Provider / Plan</th>
                  <th className="py-2 pr-3 font-bold">Works?</th>
                  <th className="py-2 font-bold">Important Billing Caveat (Official Docs <Cite k="docs-providers" />)</th>
                </tr>
              </thead>
              <tbody className="divide-y" style={{ borderColor: 'var(--caution-border)' }}>
                <tr>
                  <td className="py-2 pr-3 font-semibold">Nous Portal</td>
                  <td className="py-2 pr-3">Yes (OAuth)</td>
                  <td className="py-2">Unified subscription covering 300+ models + Tool Gateway with hard spend caps (v0.23.0+).<CiteGroup keys={['docs-portal', 'sec-alphasignal']} /></td>
                </tr>
                <tr>
                  <td className="py-2 pr-3 font-semibold">Anthropic — Claude Pro</td>
                  <td className="py-2 pr-3 font-bold" style={{ color: 'var(--danger)' }}>No (OAuth)</td>
                  <td className="py-2">Claude Pro cannot use OAuth. Use a separate pay-per-token <code className="inline-code">ANTHROPIC_API_KEY</code> instead.</td>
                </tr>
                <tr>
                  <td className="py-2 pr-3 font-semibold">Anthropic — Claude Max</td>
                  <td className="py-2 pr-3">Yes (extra credits)</td>
                  <td className="py-2"><strong>Does NOT spend your base Max allowance</strong> — bills against purchased extra/overage credits on top!</td>
                </tr>
                <tr>
                  <td className="py-2 pr-3 font-semibold">xAI SuperGrok / X Premium+</td>
                  <td className="py-2 pr-3">Yes (tier-gated)</td>
                  <td className="py-2">Browser OAuth may return HTTP 403 on restricted tiers despite an active in-app subscription.</td>
                </tr>
                <tr>
                  <td className="py-2 pr-3 font-semibold">Google Gemini free tier</td>
                  <td className="py-2 pr-3">API key only</td>
                  <td className="py-2">Consumer AI Pro/Ultra has no documented OAuth path. Free API tier runs out quickly on multi-turn agent loops.</td>
                </tr>
                <tr>
                  <td className="py-2 pr-3 font-semibold">OpenRouter</td>
                  <td className="py-2 pr-3">Yes (API key)</td>
                  <td className="py-2">Easy prepaid credit cap — set a low limit (e.g., $5–$10) while learning so surprises are capped.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </SafetyCallout>
      </section>

      {/* Step 3: Safe first test */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold m-0">Step 3 — Run your safe first test chat</h2>
        <p className="text-sm m-0 prose-measure" style={{ color: 'var(--ink-secondary)' }}>
          The built-in <code className="inline-code">safe</code> toolset allows read-only research/media with{' '}
          <strong>no file writes, no terminal, and no code execution</strong>.<Cite k="docs-tools-ref" /> Use it for your very
          first health check:
        </p>

        <CodeSnippet
          title="Safe read-only first run + resume verification"
          language="bash"
          badge="verified"
          sourceKeys={['docs-quickstart', 'docs-tools-ref']}
          code={`# 1. Run built-in health diagnostics
hermes doctor

# 2. Send a harmless read-only single prompt (no file writes, no terminal)
hermes chat --toolsets safe -q "Explain in 2 short sentences what a Hermes profile is."

# 3. Verify interactive chat & session resume work
hermes --continue`}
          metadata={{
            targetFile: 'Terminal command only — creates a normal session in ~/.hermes/state.db',
            prerequisites: 'Steps 1 and 2 completed (Hermes installed + provider configured).',
            expectedResult: '`hermes doctor` passes, Hermes answers cleanly in 2 sentences, and `hermes --continue` reopens that exact thread.',
            rollback: 'Start a fresh thread anytime with `/new`, or close with `Ctrl+C` / exit.',
            securityNote: 'Using `--toolsets safe` ensures no accidental shell commands or file writes occur during your initial test.',
          }}
        />
      </section>

      <InteractiveChecklist
        title="First-Run Verification Checklist"
        subtitle="Check these off as you go. Stored strictly inside your browser."
        items={FIRST_RUN_CHECKS}
        checkedItems={checkedItems}
        onToggle={onToggleCheck}
        onReset={onResetChecklist}
      />

      <DeepDive title="Hit a snag during setup? Quick 6-command diagnostic order" subtitle="From the official Quickstart troubleshooting checklist">
        <ol className="m-0 pl-5 space-y-1 text-sm">
          <li><code className="inline-code">hermes doctor</code> — checks install, paths, and config.<Cite k="docs-quickstart" /></li>
          <li><code className="inline-code">hermes model</code> — confirm provider, model name, and auth.</li>
          <li><code className="inline-code">hermes setup</code> — rerun wizard if initial setup exited early.</li>
          <li><code className="inline-code">hermes sessions list</code> — verify sessions are saving in the active profile.</li>
          <li><code className="inline-code">hermes --continue</code> — test resuming the latest session.</li>
          <li><code className="inline-code">hermes gateway status</code> — check only after CLI chat already works!</li>
        </ol>
        <p className="text-xs m-0 pt-2">
          Need step-by-step error fixes?{' '}
          <button
            type="button"
            onClick={() => onNavigate('troubleshooting')}
            className="underline font-semibold cursor-pointer"
            style={{ color: 'var(--accent)' }}
          >
            Jump to Module 7: Interactive Troubleshooting →
          </button>
        </p>
      </DeepDive>

      <SectionFooter
        summaryBullets={[
          'Download ONLY from nousresearch.com, github.com/NousResearch/hermes-agent, or Docker Hub nousresearch/hermes-agent.',
          'Check provider billing caveats (especially Claude Pro/Max and Gemini free tier) and set a monthly spending cap.',
          'Test one read-only chat (`--toolsets safe`) and `hermes --continue` before adding bots, skills, or cron.',
        ]}
        nextSection="configure"
        nextLabel="3. Safe Configuration"
        onNavigate={onNavigate}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
      />
    </article>
  )
}
