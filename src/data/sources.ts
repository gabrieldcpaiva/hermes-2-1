import type { ConflictItem, SourceEntry } from '../types'

export const RESEARCH_DATE = 'December 4, 2026'
export const HERMES_LATEST_VERSION = 'v0.23.6'
export const HERMES_LATEST_COMMIT = 'a6d60ed'
export const HERMES_LATEST_DATE = 'December 1, 2026'
export const HERMES_CURATED_VERSION = 'v0.23.0 (“The Hearth Release”, November 5, 2026)'

export const SOURCES: SourceEntry[] = [
  {
    id: 1,
    key: 'gh-repo',
    title: 'NousResearch/hermes-agent — Official Repository README',
    publisher: 'Nous Research (GitHub)',
    url: 'https://github.com/nousresearch/hermes-agent',
    tier: 'primary',
    dateNote: 'Checked Dec 4, 2026 (MIT License)',
    supports:
      'Project overview, MIT license, self-improving learning loop, core CLI commands, terminal backends (local, Docker, SSH, Modal, Daytona, Vercel Sandbox, plus Singularity/Apptainer plugin), and docs map.',
  },
  {
    id: 2,
    key: 'gh-releases',
    title: 'Hermes Agent Releases (v0.23.6)',
    publisher: 'Nous Research (GitHub Releases)',
    url: 'https://github.com/NousResearch/hermes-agent/releases',
    tier: 'primary',
    dateNote: 'v0.23.6 dated Dec 1, 2026 (published Dec 2, 2026)',
    supports:
      'Latest stable version (v0.23.6, commit a6d60ed), update channels (CLI, Microsoft Store, Docker, Hermes Cloud), messaging platforms moved to plugins (Feishu/Lark, QQ Bot, DingTalk, Weixin), removal of ByteRover/RetainDB memory providers, slash-command consolidation, cron Inbox, and /usage prompt cache indicators.',
  },
  {
    id: 3,
    key: 'docs-install',
    title: 'Install Hermes Agent: Official Guide',
    publisher: 'Nous Research Docs',
    url: 'https://hermes-agent.nousresearch.com/docs/getting-started/installation',
    tier: 'primary',
    dateNote: 'Checked Dec 4, 2026',
    supports:
      'OS requirements (macOS 13+ Apple Silicon for Desktop bundle; Windows 11 22H2+ MSIX/Store; Linux glibc requirements; Termux aarch64 APT), install.sh / install.ps1 one-liners, what PM installs (pinned Python, Node.js, npm, pnpm, ripgrep, FFmpeg, Chromium, cua-driver), file locations, and Intel Mac fallback.',
  },
  {
    id: 4,
    key: 'docs-quickstart',
    title: 'Hermes Agent Quickstart',
    publisher: 'Nous Research Docs',
    url: 'https://hermes-agent.nousresearch.com/docs/getting-started/quickstart',
    tier: 'primary',
    dateNote: 'Checked Dec 4, 2026',
    supports:
      'Fastest setup table, the 5 fresh-install setup modes (Free nous/welcome, Nous Portal, Own API key, Full Setup, Blank Slate), hermes setup --portal, hermes --continue, and beginner troubleshooting order.',
  },
  {
    id: 5,
    key: 'docs-domains',
    title: 'Official Domains & Phishing Safety',
    publisher: 'Nous Research Docs',
    url: 'https://hermes-agent.nousresearch.com/docs/getting-started/official-domains',
    tier: 'primary',
    dateNote: 'Checked Dec 4, 2026',
    supports:
      'Official domains (nousresearch.com subdomains, github.com/NousResearch/hermes-agent, Docker Hub nousresearch/hermes-agent) and phishing warning against lookalike domains.',
  },
  {
    id: 6,
    key: 'docs-bot-mode',
    title: 'Bot Mode User Guide',
    publisher: 'Nous Research Docs',
    url: 'https://hermes-agent.nousresearch.com/docs/user-guide/bot-mode',
    tier: 'primary',
    dateNote: 'Checked Dec 4, 2026',
    supports:
      'Definition of official Bot Mode inside Hermes Desktop (built-in, default-on), “a Bot is a Hermes profile,” canonical Bot Chat (/new rerouted to /compact), sections, hidden bots, Routines, gateway-owned group chats (2–6 bots, 3 rounds / 10 messages cap), and message_agent direct messaging.',
  },
  {
    id: 7,
    key: 'gh-bot-mode-archived',
    title: 'NousResearch/Hermes-Bot-Mode (Archived Plugin Repo)',
    publisher: 'Nous Research (GitHub)',
    url: 'https://github.com/NousResearch/Hermes-Bot-Mode',
    tier: 'primary',
    dateNote: 'Archived after PR #87886',
    supports:
      'Confirms standalone Bot Mode desktop plugin was merged in-tree at apps/desktop/src/plugins/hermes-bots/ and ships default-on in current Hermes Desktop builds (no manual plugin install needed).',
  },
  {
    id: 8,
    key: 'docs-profiles',
    title: 'Profiles: Running Multiple Agents',
    publisher: 'Nous Research Docs',
    url: 'https://hermes-agent.nousresearch.com/docs/user-guide/profiles',
    tier: 'primary',
    dateNote: 'Checked Dec 4, 2026',
    supports:
      'Distinction between Profile, Agent, Bot Mode bot, Messaging bot, and Subagent; hermes profile create / --clone / --isolated-auth / --no-credentials / --no-skills; strict warning never to point two agent processes at the same profile.',
  },
  {
    id: 9,
    key: 'docs-config',
    title: 'Hermes Agent Configuration',
    publisher: 'Nous Research Docs',
    url: 'https://hermes-agent.nousresearch.com/docs/user-guide/configuration',
    tier: 'primary',
    dateNote: 'Checked Dec 4, 2026',
    supports:
      '~/.hermes/ directory structure, hermes config CLI commands, precedence order (CLI > config.yaml > .env > defaults), automatic UPPER_SNAKE routing to .env, ${VAR} credential reference behavior, and runtime.nofile_soft_limit.',
  },
  {
    id: 10,
    key: 'docs-security',
    title: 'Security Model & Approval Gates',
    publisher: 'Nous Research Docs',
    url: 'https://hermes-agent.nousresearch.com/docs/user-guide/security',
    tier: 'primary',
    dateNote: 'Checked Dec 4, 2026',
    supports:
      '8-layer defense-in-depth model, approvals.mode (smart/manual/off), cron_mode, single_query_mode, unattended_mode, approvals.deny glob patterns & quoting rules, YOLO mode risks, file write safety denylist, DM pairing (unauthorized_dm_behavior: pair), Docker uid 10000 (-u hermes), env var stripping, and context file prompt-injection scanning.',
  },
  {
    id: 11,
    key: 'docs-skills',
    title: 'Skills System & Creating Skills',
    publisher: 'Nous Research Docs',
    url: 'https://hermes-agent.nousresearch.com/docs/user-guide/features/skills',
    tier: 'primary',
    dateNote: 'Checked Dec 4, 2026',
    supports:
      'agentskills.io open standard compatibility, progressive disclosure, ~/.hermes/skills/, slash-command stacking (up to 5), /learn, hermes skills opt-out/opt-in, hermes://skill/install links, and SKILL.md directory layout.',
  },
  {
    id: 12,
    key: 'docs-creating-skills',
    title: 'Developer Guide: Creating Skills (SKILL.md Format)',
    publisher: 'Nous Research Docs',
    url: 'https://hermes-agent.nousresearch.com/docs/developer-guide/creating-skills',
    tier: 'primary',
    dateNote: 'Checked Dec 4, 2026',
    supports:
      'Verified YAML frontmatter keys (name, description, version, author, license, platforms, metadata.hermes.tags, requires_toolsets, required_environment_variables, required_credential_files, metadata.hermes.config).',
  },
  {
    id: 13,
    key: 'docs-skills-catalog',
    title: 'Bundled Skills Catalog',
    publisher: 'Nous Research Docs',
    url: 'https://hermes-agent.nousresearch.com/docs/reference/skills-catalog',
    tier: 'primary',
    dateNote: 'Checked Dec 4, 2026',
    supports:
      'Verified names and paths of official bundled skills (humanizer, youtube-content, email-inbox-triage, google-workspace, meeting-action-items, document-to-action-items, pdf, weekly-review-planning, competitor-news-monitor, grounded-citations, product-price-monitor, obsidian, github, dogfood, blocked-page-recovery, etc.).',
  },
  {
    id: 14,
    key: 'docs-tools-ref',
    title: 'Built-in Tools & Toolsets Reference',
    publisher: 'Nous Research Docs',
    url: 'https://hermes-agent.nousresearch.com/docs/reference/tools-reference',
    tier: 'primary',
    dateNote: 'Checked Dec 4, 2026',
    supports:
      '~85 built-in tools across toolsets, opt-in video toolset (video_analyze), opt-in video_gen toolset (video_generate, xai_video_edit, xai_video_extend via xAI, FAL.ai, OpenRouter, DeepInfra plugins), safe read-only toolset, execute_code, delegate_task, and cronjob_manage.',
  },
  {
    id: 15,
    key: 'docs-plugins',
    title: 'Plugins System Overview',
    publisher: 'Nous Research Docs',
    url: 'https://hermes-agent.nousresearch.com/docs/user-guide/features/plugins',
    tier: 'primary',
    dateNote: 'Checked Dec 4, 2026',
    supports:
      'Four plugin types (general, memory providers, context engines, model providers), disabled-by-default safety model (plugins.enabled), and plugin CLI commands.',
  },
  {
    id: 16,
    key: 'docs-mcp',
    title: 'MCP (Model Context Protocol) Integration',
    publisher: 'Nous Research Docs',
    url: 'https://hermes-agent.nousresearch.com/docs/user-guide/features/mcp',
    tier: 'primary',
    dateNote: 'Checked Dec 4, 2026',
    supports:
      'mcp_servers in config.yaml, hermes mcp add / configure / test, OAuth HTTP servers, removal of old MCP catalog (hermes mcp install), per-server tool filtering (include/exclude), ${ENV_VAR} substitution, and official n8n MCP example.',
  },
  {
    id: 17,
    key: 'docs-mcp-serve',
    title: 'mcp-serve Plugin Catalog Entry',
    publisher: 'Nous Research Docs',
    url: 'https://hermes-agent.nousresearch.com/docs/plugins/mcp-serve',
    tier: 'primary',
    dateNote: 'Checked Dec 4, 2026',
    supports:
      'hermes plugins install mcp-serve (renamed from core hermes mcp serve), fixed allowlist excluding terminal/file/code execution tools.',
  },
  {
    id: 18,
    key: 'docs-memory',
    title: 'Persistent Memory Guide',
    publisher: 'Nous Research Docs',
    url: 'https://hermes-agent.nousresearch.com/docs/user-guide/features/memory',
    tier: 'primary',
    dateNote: 'Checked Dec 4, 2026',
    supports:
      'MEMORY.md (2,200 chars / ~800 tokens), USER.md (1,375 chars / ~500 tokens), frozen snapshot pattern, § entry delimiter, no auto-compaction, why /new session boundaries matter on messaging platforms, and 5-step troubleshooting when memory fails to save.',
  },
  {
    id: 19,
    key: 'docs-cron',
    title: 'Scheduled Tasks (Cron)',
    publisher: 'Nous Research Docs',
    url: 'https://hermes-agent.nousresearch.com/docs/user-guide/features/cron',
    tier: 'primary',
    dateNote: 'Checked Dec 4, 2026',
    supports:
      'cronjob_manage tool, /cron add & hermes cron create, per-job model/reasoning pins, no-agent script mode, pre-dispatch validation, and recursion prevention inside cron sessions.',
  },
  {
    id: 20,
    key: 'docs-messaging',
    title: 'Messaging Gateway Guide',
    publisher: 'Nous Research Docs',
    url: 'https://hermes-agent.nousresearch.com/docs/user-guide/messaging',
    tier: 'primary',
    dateNote: 'Checked Dec 4, 2026',
    supports:
      'Supported platforms (Telegram, Discord, Slack, WhatsApp, Signal, SMS, Email, Matrix, Mattermost, MS Teams, LINE, etc.), feature matrix, 60-second cron tick inside gateway, and intentional silence tokens ([SILENT], NO_REPLY).',
  },
  {
    id: 21,
    key: 'docs-providers',
    title: 'LLM and Model Providers (Billing & Subscription Matrix)',
    publisher: 'Nous Research Docs',
    url: 'https://hermes-agent.nousresearch.com/docs/integrations/providers',
    tier: 'primary',
    dateNote: 'Checked Dec 4, 2026',
    supports:
      'Nous Portal overview, Anthropic Claude Max OAuth extra-usage billing caveat, Claude Pro unavailability via OAuth, xAI SuperGrok/X Premium+ OAuth tier notes, and Google Gemini free-tier exhaustion warning.',
  },
  {
    id: 22,
    key: 'docs-portal',
    title: 'Nous Portal & Tool Gateway',
    publisher: 'Nous Research Docs',
    url: 'https://hermes-agent.nousresearch.com/docs/integrations/nous-portal',
    tier: 'primary',
    dateNote: 'Checked Dec 4, 2026',
    supports:
      'hermes setup --portal OAuth flow, 300+ models, Tool Gateway backends (web search/extract, image generation, OpenAI TTS, Browser Use cloud browser, optional Modal sandbox), and config keys.',
  },
  {
    id: 23,
    key: 'docs-backup',
    title: 'Backup & Transfer Guide',
    publisher: 'Nous Research Docs',
    url: 'https://hermes-agent.nousresearch.com/docs/user-guide/backup-and-transfer',
    tier: 'primary',
    dateNote: 'Checked Dec 4, 2026',
    supports:
      'hermes backup -o my-agent.zip (includes .env and auth.json — keep private!), hermes import <zip>, and undo points.',
  },
  {
    id: 24,
    key: 'docs-recovery',
    title: 'Session Storage Recovery',
    publisher: 'Nous Research Docs',
    url: 'https://hermes-agent.nousresearch.com/docs/user-guide/session-storage-recovery',
    tier: 'primary',
    dateNote: 'Checked Dec 4, 2026',
    supports:
      'hermes doctor process lock diagnostics, warnings never to delete state.db-wal / state.db-shm or copy state.db alone, and hermes sessions recover --source ~/.hermes/state.db --inspect-only.',
  },
  {
    id: 25,
    key: 'sec-alphasignal',
    title: "Nous Research's Hermes Agent Unifies Every Client Behind One Gateway (v0.23.0)",
    publisher: 'AlphaSignal',
    url: 'https://alphasignal.ai/news/nous-research-s-hermes-agent-unifies-every-client-behind-one-gateway',
    tier: 'secondary',
    dateNote: 'November 5, 2026',
    supports:
      'Summary of v0.23.0 (“The Hearth Release”): unified gateway across CLI/TUI/Desktop/Webapp/messaging, /rewind & /rewind fork commands, per-sender group sessions, Nous Tool Gateway hard spending limits, and delegation default limits (250 iterations, 10 concurrent subagents).',
  },
  {
    id: 26,
    key: 'sec-crosley',
    title: "Hermes Agent: The Practitioner's Reference (2026)",
    publisher: 'Blake Crosley',
    url: 'https://blakecrosley.com/guides/hermes',
    tier: 'secondary',
    dateNote: 'Updated December 2, 2026',
    supports:
      'Corroborates v0.23.6 release details, notes 27 consolidated slash commands, WeCom plugin status, and reports security advisories CVE-2026-130164 (fixed v0.23.2) and GHSA-8hwc-9vw4-p6q9 (fixed v0.21.1). Check official GitHub Security Advisories to verify current status.',
  },
  {
    id: 27,
    key: 'sec-openclawdc',
    title: 'Hermes Bot Mode (2026): Every Bot Is a Profile',
    publisher: 'OpenClaw DC',
    url: 'https://openclawdc.com/blog/hermes-bot-mode-guide/',
    tier: 'secondary',
    dateNote: 'October 31, 2026',
    supports:
      'Clear comparison matrix of Session vs Profile vs Bot, and notes that direct message_agent tool requires desktop-managed Bot Chats rather than headless CLI sessions.',
  },
  {
    id: 28,
    key: 'sec-faq',
    title: 'Hermes Agent Community FAQ',
    publisher: 'hermesagents.net (Community)',
    url: 'https://hermesagents.net/faq/',
    tier: 'community',
    dateNote: 'Checked Dec 4, 2026',
    supports:
      'Historical note that PyPI releases (pip install hermes-agent) stopped at v0.19.0 (July 20, 2026), reinforcing that Desktop, install.sh/install.ps1, and Docker are the active install channels.',
  },
  {
    id: 29,
    key: 'comm-hermes-bot-pwa',
    title: 'Strugglechen1337/Hermes-Bot (“Hermes Bots” Mobile PWA)',
    publisher: 'Independent Community Author (GitHub)',
    url: 'https://github.com/Strugglechen1337/Hermes-Bot',
    tier: 'community',
    dateNote: 'Checked Dec 4, 2026 — Unofficial Third-Party Project',
    supports:
      'Referenced solely to disambiguate the name “Hermes Bots.” This is an independent community PWA/BFF wrapper for self-hosted Hermes Agent (not built or maintained by Nous Research). Audit code before installing.',
  },
]

export const SOURCE_BY_KEY: Record<string, SourceEntry> = Object.fromEntries(
  SOURCES.map((s) => [s.key, s]),
)

export const CONFLICTS_AND_CAVEATS: ConflictItem[] = [
  {
    topic: 'Current version number (v0.23.6 vs. third-party typo “v0.42.5”)',
    finding:
      'Official GitHub Releases confirm v0.23.6 (commit a6d60ed, dated Dec 1, 2026) is the latest stable release. At least one third-party blog (Dexio, Nov 2026) cited “v0.42.5” — treat the official GitHub Releases page as the single source of truth.',
    status: 'verified',
    sourceKeys: ['gh-releases'],
  },
  {
    topic: '“Hermes Bots” naming ambiguity',
    finding:
      '“Hermes Bots” refers to three distinct things in the wild: (1) official Bot Mode built into Hermes Desktop (in-tree plugin apps/desktop/src/plugins/hermes-bots/), (2) messaging platform bots bridged via hermes gateway, and (3) an unofficial community PWA repository named Strugglechen1337/Hermes-Bot. This guide explains all three so you never mix up official features and third-party software.',
    status: 'verified',
    sourceKeys: ['docs-bot-mode', 'gh-bot-mode-archived', 'docs-profiles', 'comm-hermes-bot-pwa'],
  },
  {
    topic: 'License note in third-party docs',
    finding:
      'Some community translations/guides mistakenly describe Hermes Agent as Apache 2.0. The official NousResearch/hermes-agent repository explicitly states the MIT License.',
    status: 'verified',
    sourceKeys: ['gh-repo'],
  },
  {
    topic: 'Messaging platforms & memory providers moved in v0.23.6',
    finding:
      'In v0.23.6, Feishu/Lark, QQ Bot, DingTalk, and Weixin moved out of core into plugins (a secondary reference also notes WeCom). ByteRover and RetainDB memory providers were removed from core. Older tutorials showing them as built-in core features are outdated.',
    status: 'version-dependent',
    sourceKeys: ['gh-releases', 'sec-crosley'],
  },
  {
    topic: 'Removed MCP catalog & renamed mcp-serve command',
    finding:
      'Older guides show `hermes mcp install <name>` (the MCP catalog was removed; use `hermes mcp add` instead) and `hermes mcp serve` (renamed to the installable `mcp-serve` plugin run as `hermes mcp-serve`).',
    status: 'version-dependent',
    sourceKeys: ['docs-mcp', 'docs-mcp-serve'],
  },
  {
    topic: 'PyPI package discontinuation',
    finding:
      'Community FAQ reports `pip install hermes-agent` stopped updating at v0.19.0 (July 20, 2026). Prefer the official Desktop installers, `install.sh` / `install.ps1`, Docker (`nousresearch/hermes-agent:stable`), or Termux APT.',
    status: 'version-dependent',
    sourceKeys: ['docs-install', 'sec-faq'],
  },
  {
    topic: 'CVE numbers from secondary practitioner guide',
    finding:
      'A reputable secondary reference reports CVE-2026-130164 (fixed in v0.23.2, affecting Bot Screen in docker/ssh backends on v0.21.6–v0.23.1) and GHSA-8hwc-9vw4-p6q9 (fixed in v0.21.1, affecting gateway on v0.20.1–v0.21.0). We did not fetch the raw advisory JSON directly; verify directly on the GitHub Security tab and stay on v0.23.6+.',
    status: 'version-dependent',
    sourceKeys: ['sec-crosley', 'gh-releases'],
  },
  {
    topic: 'Local model 64K context-window minimum',
    finding:
      'Secondary setup guides note Hermes expects at least a 64,000-token context window for local models (`--ctx-size 65536` in llama.cpp). Verify current minimum in the official provider docs for your exact installed version before allocating hardware.',
    status: 'version-dependent',
    sourceKeys: ['docs-providers'],
  },
  {
    topic: 'Unverified live execution of custom SKILL.md files in this guide',
    finding:
      'The 6 custom SKILL.md files and workflow templates in this guide use verified Hermes / agentskills.io YAML frontmatter keys from official docs, but Hermes Agent itself was NOT installed or executed inside this build sandbox. Always run the included safe dry-run test first.',
    status: 'recommendation',
    sourceKeys: ['docs-skills', 'docs-creating-skills'],
  },
]
