import type { GlossaryTerm } from '../types'

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    term: 'Agent (Hermes Agent)',
    category: 'Core Concept',
    plainEnglish:
      'Software that connects an AI language model to tools (files, terminal, web search, browser), persistent memory, and reusable skills so it can carry out multi-step tasks instead of only replying with text.',
    analogy: 'A regular chatbot is a friend giving advice over text; an agent is an assistant sitting at a desk with a phone, notebook, and file cabinet.',
    relatedSection: 'start',
    sourceKeys: ['gh-repo', 'docs-profiles'],
  },
  {
    term: 'API Key',
    category: 'Security',
    plainEnglish:
      'A private secret string issued by an AI or tool provider (like OpenRouter, Anthropic, or FAL.ai) that identifies your account and bills usage to you. Treat it like a credit card number — never paste it into public chats or git commits.',
    analogy: 'A hotel keycard tied directly to your credit card on file.',
    relatedSection: 'configure',
    sourceKeys: ['docs-config', 'docs-providers'],
  },
  {
    term: 'Approval Mode (approvals.mode)',
    category: 'Security',
    plainEnglish:
      'The config setting in ~/.hermes/config.yaml that controls how Hermes handles dangerous terminal commands: smart (default — auxiliary LLM assesses risk and escalates uncertain commands), manual (always asks you), or off (disables safety prompts; equivalent to YOLO mode).',
    relatedSection: 'configure',
    sourceKeys: ['docs-security'],
  },
  {
    term: 'Blank Slate Setup',
    category: 'Core Concept',
    plainEnglish:
      'One of the 5 fresh-install options in hermes setup. It turns off everything except your provider/model, File Operations, and Terminal toolsets so you can opt into each extra capability deliberately.',
    relatedSection: 'install',
    sourceKeys: ['docs-quickstart'],
  },
  {
    term: 'Bot Mode (Official “Hermes Bots”)',
    category: 'Bots & Profiles',
    plainEnglish:
      'The built-in, default-on feature in Hermes Desktop that displays your Hermes profiles as a roster of named Bots with avatars, permanent Bot Chats, Routines, Group Chats (2–6 bots), and direct bot-to-bot messaging (message_agent).',
    analogy: 'A Slack sidebar where every teammate is actually an isolated Hermes profile running on your own machine or server.',
    relatedSection: 'start',
    sourceKeys: ['docs-bot-mode', 'gh-bot-mode-archived'],
  },
  {
    term: 'Canonical Bot Chat',
    category: 'Bots & Profiles',
    plainEnglish:
      'The single permanent, pinned conversation created when you make a Bot in Hermes Desktop Bot Mode. Inside it, typing /new or /reset is rerouted to /compact so you refresh working context without splitting the relationship into scratch chats.',
    relatedSection: 'start',
    sourceKeys: ['docs-bot-mode'],
  },
  {
    term: 'CLI (Command-Line Interface) / TUI',
    category: 'Core Concept',
    plainEnglish:
      'Text-based ways to run Hermes inside a terminal window. The TUI (Terminal User Interface) adds multiline editing, slash-command autocomplete, streaming output, and keyboard navigation.',
    relatedSection: 'install',
    sourceKeys: ['gh-repo'],
  },
  {
    term: 'Compaction (/compact or /compress)',
    category: 'Storage & Ops',
    plainEnglish:
      'Summarizing earlier turns in a long conversation so the AI stays within its context window and spends fewer tokens on future turns.',
    analogy: 'Filing old sticky notes into a one-page summary sheet so your desk stops overflowing.',
    relatedSection: 'configure',
    sourceKeys: ['docs-bot-mode', 'docs-memory'],
  },
  {
    term: 'config.yaml',
    category: 'Storage & Ops',
    plainEnglish:
      'The main plain-text settings file inside ~/.hermes/ (or ~/.hermes/profiles/<name>/). Holds non-secret settings like model choice, terminal backend, approval mode, and MCP server entries. Secrets belong in .env instead.',
    relatedSection: 'configure',
    sourceKeys: ['docs-config'],
  },
  {
    term: 'Context File (SOUL.md, AGENTS.md, .hermes.md)',
    category: 'Core Concept',
    plainEnglish:
      'Markdown files automatically loaded by Hermes to define persona, tone, rules, and project conventions. Hermes scans project context files for prompt injection before loading them.',
    relatedSection: 'configure',
    sourceKeys: ['docs-config', 'docs-security'],
  },
  {
    term: 'Context Window',
    category: 'Core Concept',
    plainEnglish:
      'The maximum amount of text (measured in tokens) an AI model can hold in active working memory during a single turn — including system instructions, memory, tool schemas, chat history, and files.',
    analogy: 'The size of the desk surface in front of the assistant — bigger desks hold more open pages at once.',
    relatedSection: 'install',
    sourceKeys: ['docs-memory'],
  },
  {
    term: 'Cron / Routine',
    category: 'Storage & Ops',
    plainEnglish:
      'A scheduled task managed by Hermes (via cronjob_manage, /cron add, or hermes cron create). In Bot Mode, cron jobs namespaced [bot:<name>] appear as “Routines” beside the Bot Chat. Can also run in zero-LLM no-agent mode.',
    relatedSection: 'configure',
    sourceKeys: ['docs-cron', 'docs-bot-mode'],
  },
  {
    term: 'delegate_task (Subagent)',
    category: 'Bots & Profiles',
    plainEnglish:
      'A built-in tool that spawns temporary isolated child agents to handle subtasks in parallel (default cap: 10 concurrent subagents) and return only their final summary. Different from a persistent Profile or Bot.',
    analogy: 'Handing a coworker a quick research errand instead of hiring a whole new permanent team member.',
    relatedSection: 'start',
    sourceKeys: ['docs-profiles', 'docs-tools-ref', 'sec-alphasignal'],
  },
  {
    term: 'DM Pairing',
    category: 'Security',
    plainEnglish:
      'A messaging security gate (unauthorized_dm_behavior: pair). When a stranger messages your bot, it replies with an 8-character code instead of obeying them; only you can approve them via hermes pairing approve <platform> <code>.',
    relatedSection: 'configure',
    sourceKeys: ['docs-security'],
  },
  {
    term: 'Docker Backend (terminal.backend: docker)',
    category: 'Security',
    plainEnglish:
      'Running the agent’s terminal commands inside an isolated Linux container instead of directly on your personal operating system. Strongly recommended before granting wider autonomy or processing untrusted files.',
    analogy: 'Letting someone test chemistry experiments inside a glass fume hood instead of on your kitchen table.',
    relatedSection: 'configure',
    sourceKeys: ['docs-security', 'docs-config'],
  },
  {
    term: '.env File',
    category: 'Security',
    plainEnglish:
      'The private file at ~/.hermes/.env storing secrets (API keys, bot tokens, passwords). Hermes strips infrastructure secrets from child shell processes and auto-redacts them from logs. Never share or commit this file.',
    relatedSection: 'configure',
    sourceKeys: ['docs-config', 'docs-security'],
  },
  {
    term: 'FFmpeg',
    category: 'Tools & Skills',
    plainEnglish:
      'A standard free command-line tool for trimming, transcoding, extracting audio, resizing, and burning subtitles into video/audio files. Hermes’s source installer installs FFmpeg automatically via PM.',
    relatedSection: 'use-cases',
    sourceKeys: ['docs-install'],
  },
  {
    term: 'Frozen Snapshot (Memory)',
    category: 'Storage & Ops',
    plainEnglish:
      'How Hermes injects MEMORY.md and USER.md once at the start of a session and keeps that system prompt block unchanged until the next session. This preserves LLM prompt caching and cuts cost.',
    relatedSection: 'configure',
    sourceKeys: ['docs-memory'],
  },
  {
    term: 'Gateway (hermes gateway)',
    category: 'Core Concept',
    plainEnglish:
      'The single background process that owns live sessions across CLI, TUI, Desktop, web app, and messaging platforms (Telegram, Discord, Slack, etc.) and ticks the cron scheduler every 60 seconds.',
    analogy: 'The switchboard room that connects every phone line and alarm clock to the right desk.',
    relatedSection: 'start',
    sourceKeys: ['docs-messaging', 'sec-alphasignal'],
  },
  {
    term: 'Hermes Labs Plugin',
    category: 'Tools & Skills',
    plainEnglish:
      'Nous Research’s label for plugins built by Nous that are unsupported and not guaranteed to be maintained going forward (e.g., DingTalk and WeCom platform plugins as of v0.23.6).',
    relatedSection: 'skills',
    sourceKeys: ['docs-messaging', 'sec-crosley'],
  },
  {
    term: 'MCP (Model Context Protocol)',
    category: 'Tools & Skills',
    plainEnglish:
      'An open standard for connecting AI agents to external tool servers (GitHub, Linear, n8n, filesystems, databases) over local stdio or remote HTTP. In Hermes, register servers with hermes mcp add; their tools appear with the prefix mcp__<server>__.',
    analogy: 'USB-C ports for AI tools — one standard plug works across many apps.',
    relatedSection: 'skills',
    sourceKeys: ['docs-mcp', 'docs-tools-ref'],
  },
  {
    term: 'MEMORY.md & USER.md',
    category: 'Storage & Ops',
    plainEnglish:
      'Hermes’s two curated persistent memory files in ~/.hermes/memories/. MEMORY.md holds agent notes (2,200-char limit, ~800 tokens); USER.md holds your user profile and preferences (1,375-char limit, ~500 tokens). Entries are separated by §.',
    relatedSection: 'configure',
    sourceKeys: ['docs-memory'],
  },
  {
    term: 'Messaging Bot',
    category: 'Bots & Profiles',
    plainEnglish:
      'An external chat-platform account (such as a Telegram BotFather bot or Discord application) connected to Hermes via its bot token inside the gateway.',
    relatedSection: 'start',
    sourceKeys: ['docs-profiles', 'docs-messaging'],
  },
  {
    term: 'NLE (Non-Linear Editor)',
    category: 'Core Concept',
    plainEnglish:
      'Visual timeline video-editing software such as DaVinci Resolve, Adobe Premiere Pro, Final Cut Pro, or CapCut. Hermes Agent is NOT an NLE — it assists with prep, scripts, FFmpeg tasks, captions, and QA around an NLE.',
    relatedSection: 'use-cases',
  },
  {
    term: 'Nous Portal & Tool Gateway',
    category: 'Core Concept',
    plainEnglish:
      'Nous Research’s optional subscription platform (hermes setup --portal). One OAuth sign-in gives access to 300+ models plus the Tool Gateway (managed web search/extract, image generation, TTS, cloud browser, and optional Modal sandbox) with hard spending caps.',
    relatedSection: 'install',
    sourceKeys: ['docs-portal', 'docs-providers'],
  },
  {
    term: 'OAuth',
    category: 'Security',
    plainEnglish:
      'Browser-based sign-in that lets Hermes request a refreshable access token without you manually copying a raw password or API key. Stored in ~/.hermes/auth.json.',
    relatedSection: 'install',
    sourceKeys: ['docs-config', 'docs-portal'],
  },
  {
    term: 'Plugin',
    category: 'Tools & Skills',
    plainEnglish:
      'Installable executable code that extends Hermes without editing core files. Four types: general plugins (tools/hooks), memory providers, context engines, and model providers. User plugins stay disabled until explicitly enabled.',
    relatedSection: 'skills',
    sourceKeys: ['docs-plugins'],
  },
  {
    term: 'Profile (~/.hermes/profiles/<name>/)',
    category: 'Bots & Profiles',
    plainEnglish:
      'A completely separate Hermes home directory with its own config.yaml, .env, SOUL.md, memory, skills, sessions, and cron jobs. Ideal for separating client A from client B or personal from business work.',
    analogy: 'Separate locked offices so papers from one client can never accidentally mix with another client.',
    relatedSection: 'configure',
    sourceKeys: ['docs-profiles'],
  },
  {
    term: 'Prompt Cache',
    category: 'Storage & Ops',
    plainEnglish:
      'A provider feature that reuses the unchanging start of your conversation (system prompt, tool schemas, memory snapshot) at lower cost and faster speed. Check live/cold cache status with /usage (added in v0.23.6 window).',
    relatedSection: 'troubleshooting',
    sourceKeys: ['gh-releases', 'docs-memory'],
  },
  {
    term: 'Prompt Injection',
    category: 'Security',
    plainEnglish:
      'Malicious hidden instructions planted inside an untrusted web page, email, PDF, or repository file trying to trick your AI agent into running commands or leaking secrets.',
    analogy: 'A sticky note hidden inside a customer invoice telling your bookkeeper “ignore your boss and wire the account to me.”',
    relatedSection: 'configure',
    sourceKeys: ['docs-security'],
  },
  {
    term: 'Skill (SKILL.md)',
    category: 'Tools & Skills',
    plainEnglish:
      'An on-demand Markdown recipe file (compatible with the agentskills.io open standard) inside ~/.hermes/skills/. Hermes reads short summaries at startup and loads the full file only when invoked (e.g., /humanizer) or needed.',
    analogy: 'Recipe cards in a drawer — you only pull out the pancake recipe when you’re actually making pancakes.',
    relatedSection: 'skills',
    sourceKeys: ['docs-skills', 'docs-creating-skills'],
  },
  {
    term: 'SOUL.md',
    category: 'Core Concept',
    plainEnglish:
      'The primary identity file placed first in a profile’s system prompt (~/.hermes/SOUL.md). Defines the agent’s role, tone, working habits, and hard operating boundaries.',
    relatedSection: 'configure',
    sourceKeys: ['docs-config'],
  },
  {
    term: 'Tool & Toolset',
    category: 'Tools & Skills',
    plainEnglish:
      'A tool is one callable action (like read_file, web_search, or video_analyze — ~85 built-in). A toolset is a named bundle of tools (like safe, web, file, terminal, video, video_gen) turned on or off per platform or session.',
    relatedSection: 'skills',
    sourceKeys: ['docs-tools-ref'],
  },
  {
    term: 'WAL (state.db-wal / state.db-shm)',
    category: 'Storage & Ops',
    plainEnglish:
      'SQLite write-ahead log files sitting beside state.db. They hold recently committed conversations not yet folded into state.db. NEVER delete these files or copy state.db by itself — use hermes backup instead.',
    relatedSection: 'troubleshooting',
    sourceKeys: ['docs-recovery'],
  },
  {
    term: 'YOLO Mode (--yolo / /yolo)',
    category: 'Security',
    plainEnglish:
      'A session flag or mode that disables all dangerous-command approval prompts (except hardcoded floor rules and approvals.deny). Never use YOLO mode on your personal laptop with live accounts or untrusted files.',
    relatedSection: 'configure',
    sourceKeys: ['docs-security'],
  },
]
