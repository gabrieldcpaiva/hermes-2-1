import type { DiagnosticFlow } from '../types'

export const DIAGNOSTIC_FLOWS: DiagnosticFlow[] = [
  {
    id: 'install-path',
    symptom: '“hermes: command not found” or installer stops mid-way',
    category: 'Installation',
    severity: 'routine',
    quickSummary: 'Usually just a shell PATH refresh needed after install, or an unsupported OS bundle.',
    steps: [
      {
        title: 'Reload your shell configuration',
        action: 'Open a brand-new terminal window or reload your shell profile so ~/.local/bin is added to PATH.',
        command: 'source ~/.bashrc   # or: source ~/.zshrc',
        ifItFails: 'Check if ~/.local/bin/hermes exists on disk and export PATH manually.',
      },
      {
        title: 'Verify PATH and launcher path',
        action: 'Add ~/.local/bin to your current session and check the installed version.',
        command: 'export PATH="$HOME/.local/bin:$PATH" && hermes --version',
        ifItFails: 'On macOS Intel or Windows 10, remember the Desktop bundle is unsupported — use install.sh / install.ps1 instead.',
      },
      {
        title: 'Run Hermes Doctor',
        action: 'Let the built-in diagnostic check binaries, Python/Node runtimes, and storage paths.',
        command: 'hermes doctor',
        ifItFails: 'If a Chromium or cua-driver download failed during install, note the retry command printed by the installer, or re-run the official installer from hermes-agent.nousresearch.com.',
      },
    ],
    whenToStop: 'Stop immediately if an installer URL is NOT on nousresearch.com or github.com/NousResearch/hermes-agent — close it and check the Official Domains page.',
    sourceKeys: ['docs-install', 'docs-quickstart', 'docs-domains'],
  },
  {
    id: 'auth-billing',
    symptom: 'Empty replies, HTTP 401/403 errors, or surprise API billing',
    category: 'Provider & Auth',
    severity: 'cost',
    quickSummary: 'Check provider auth and watch consumer subscription caveats (Claude Max, xAI SuperGrok, Gemini free tier).',
    steps: [
      {
        title: 'Re-check active provider and model',
        action: 'Run the interactive model picker and inspect your resolved config.',
        command: 'hermes model\nhermes config get model',
        ifItFails: 'Verify your key lives in ~/.hermes/.env (not hardcoded carelessly in config.yaml).',
      },
      {
        title: 'Check consumer subscription rules',
        action:
          'Verify whether your subscription actually covers Hermes usage: Claude Pro cannot use Anthropic OAuth; Claude Max OAuth consumes purchased extra/overage credits (not base Max allowance); xAI SuperGrok OAuth can return HTTP 403 on restricted tiers; Gemini free-tier API keys exhaust rapidly on multi-turn agent loops.',
        ifItFails: 'Switch to a standard pay-per-token API key (e.g., OpenRouter, Anthropic API) or Nous Portal OAuth (`hermes setup --portal`).',
      },
      {
        title: 'Test a single plain text chat before enabling tools',
        action: 'Isolate provider health with a minimal read-only query.',
        command: 'hermes chat --toolsets safe -q "Reply with the single word: ready."',
        ifItFails: 'For custom endpoints, confirm the exact base URL and OpenAI-compatible format in a separate client before debugging Hermes.',
      },
    ],
    whenToStop: 'If you see unexpected charges or repeated failed retries on a metered API key, immediately pause cron jobs (`hermes cron list`) and set a billing cap in your provider dashboard.',
    sourceKeys: ['docs-providers', 'docs-quickstart', 'docs-config'],
  },
  {
    id: 'permissions-approvals',
    symptom: 'Blocked writes, timed-out approval prompts, or Docker approvals ignored',
    category: 'Permissions & Approvals',
    severity: 'routine',
    quickSummary: 'Hermes fails closed by design. Never turn on YOLO mode just to silence an error.',
    steps: [
      {
        title: 'Check whether a write hit the built-in denylist',
        action:
          'Before write_file or patch touches disk, Hermes blocks restricted paths with NO approval prompt and NO chat override. Always check the file-mutation verifier footer rather than trusting the model’s summary if it claims a write worked.',
        ifItFails: 'Move your working files into a normal project folder inside your user directory rather than system paths.',
      },
      {
        title: 'Check if an approval prompt timed out (default 300s)',
        action:
          'Expired approval cards are discarded and cannot be reopened. Send a fresh message (e.g., “go ahead and run that now”) to generate a new approval prompt, or raise `approvals.timeout` modestly if needed.',
        command: 'hermes config get approvals',
        ifItFails: 'For cron, `-q`, or webhook runs, remember `cron_mode`, `single_query_mode`, and `unattended_mode` default to `deny` for safety.',
      },
      {
        title: 'Using Docker? Check the uid 10000 gotcha',
        action:
          'The official Docker image runs as unprivileged user `hermes` (uid 10000). Running `docker exec` as root writes approval files as `0600 root:root` which the gateway silently ignores. Always pass `-u hermes`.',
        command: 'docker exec -u hermes -it <container-name> hermes doctor',
        ifItFails: 'Inspect `~/.hermes/config.yaml` for a too-broad `approvals.deny` glob pattern blocking your command.',
      },
    ],
    whenToStop: 'If a command is asking to write to `/etc/`, `~/.ssh/`, or `~/.hermes/.env` unexpectedly, click Deny — you may be looking at prompt injection or a misbehaving third-party skill.',
    sourceKeys: ['docs-security'],
  },
  {
    id: 'missing-tools-mcp',
    symptom: 'Tool, video toolset, skill, or MCP server is missing in chat',
    category: 'Tools, Skills & MCP',
    severity: 'routine',
    quickSummary: 'Some toolsets are opt-in (`video`, `video_gen`), plugins default to disabled, and Blank Slate turns extras off.',
    steps: [
      {
        title: 'Inspect enabled tools and toolsets',
        action: 'Check whether `video`, `video_gen`, `web`, or `memory` is enabled for the active platform.',
        command: 'hermes tools',
        ifItFails: 'Test explicitly with `--toolsets`, e.g., `hermes chat --toolsets web,file,video`.',
      },
      {
        title: 'Verify skill and plugin status',
        action: 'User plugins stay disabled until enabled in `plugins.enabled`. Installed skills load in new sessions (or after `/reload skills`).',
        command: 'hermes skills list\nhermes plugins',
        ifItFails: 'Confirm you are inspecting the same profile (`-p <name>`) you are chatting in.',
      },
      {
        title: 'Test & reload MCP servers',
        action: 'If you just ran `hermes mcp add`, run `hermes mcp test <name>` and either start a new session or run `/reload mcp`. Note: legacy `hermes mcp install` was removed.',
        command: 'hermes mcp test <server-name>',
        ifItFails: 'Check if `mcp_servers.<name>.tools.include` filtered out the specific tool you wanted (`hermes mcp configure <name>`).',
      },
    ],
    whenToStop: 'If an untrusted MCP server exposes destructive write/delete tools you do not need, uncheck them immediately via `hermes mcp configure <name>`.',
    sourceKeys: ['docs-tools-ref', 'docs-skills', 'docs-plugins', 'docs-mcp'],
  },
  {
    id: 'memory-forgot',
    symptom: '“I told Hermes to remember something, and next session it forgot”',
    category: 'Memory',
    severity: 'routine',
    quickSummary: 'Work through the official 5-point memory checklist in order — #1 causes most cases.',
    steps: [
      {
        title: '1. Confirm the write actually happened on disk',
        action: 'Saying “I’ll remember that” is just text unless the model called the `memory` tool. Check both files directly:',
        command: 'cat ~/.hermes/memories/MEMORY.md\ncat ~/.hermes/memories/USER.md',
        ifItFails: 'Smaller local models (<30B) often skip tool calls. Ask explicitly: “Use the memory tool to save …” or use a stronger model during setup.',
      },
      {
        title: '2. Check if writes are staged for approval',
        action: 'With `write_approval: true`, non-CLI memory writes wait in a pending queue. Run `/memory pending` and `/memory approve all` inside chat.',
        ifItFails: 'Proceed to step 3.',
      },
      {
        title: '3. Verify you are in the exact same profile',
        action: 'Default `~/.hermes/memories/` is completely separate from `~/.hermes/profiles/<name>/memories/`.',
        command: 'hermes profile list',
        ifItFails: 'Check `memory.memory_enabled` is not `false` and `memory` is not in `agent.disabled_toolsets`.',
      },
      {
        title: '4. Remember the frozen snapshot & character cap',
        action:
          'New memory entries appear in the system prompt starting on the NEXT session (not mid-session). Also remember MEMORY.md caps at 2,200 chars and USER.md at 1,375 chars without auto-compacting.',
        ifItFails: 'On Telegram/Discord, run `/new` at natural boundaries so the session reloads the fresh snapshot.',
      },
    ],
    whenToStop: 'If memory contains strange blended notes you never wrote, check whether two agent processes were accidentally pointed at the same profile — stop one immediately!',
    sourceKeys: ['docs-memory', 'docs-profiles'],
  },
  {
    id: 'gateway-bot-mode',
    symptom: 'Messaging bot is silent, or Bot Mode `message_agent` isn’t working',
    category: 'Gateway & Bot Mode',
    severity: 'routine',
    quickSummary: 'Saved credentials do not mean the gateway is running; `message_agent` requires Desktop Bot Chats.',
    steps: [
      {
        title: 'Verify the gateway is actually running',
        action: 'Remember: Desktop showing “Saved” only means credentials exist in `.env`, not that the gateway is started.',
        command: 'hermes gateway status',
        ifItFails: 'Re-run `hermes gateway setup` for missing bot tokens or allowlists, then start with `hermes gateway start`.',
      },
      {
        title: 'Check DM pairing & allowlists',
        action: 'If nobody can message the bot, approve their 8-character pairing code rather than opening access to the world.',
        command: 'hermes pairing approve <platform> <8-char-code>',
        ifItFails: 'Check platform-specific notes: in v0.23.6, Feishu/Lark, QQ Bot, DingTalk, and Weixin run as plugins (not core).',
      },
      {
        title: 'Check Bot Mode vs headless limits',
        action:
          'Direct Bot-to-Bot messaging (`message_agent`) appears in canonical Bot Chats on Desktop-managed installs, not in headless CLI-only sessions. For group chats, bots only reply when they have something new to add (up to 3 rounds / 10 messages per send).',
        ifItFails: 'Check if a bot emitted an intentional silence token (`[SILENT]` / `NO_REPLY`) in a group message not addressed to it.',
      },
    ],
    whenToStop: 'Never set `GATEWAY_ALLOW_ALL_USERS=true` on a public-facing bot to debug silence — it lets strangers run your agent on your API bill.',
    sourceKeys: ['docs-messaging', 'docs-security', 'docs-bot-mode', 'sec-openclawdc', 'gh-releases'],
  },
  {
    id: 'bad-outputs-loops',
    symptom: 'Agent went down the wrong path, got stuck, or hallucinated steps',
    category: 'Unexpected Output',
    severity: 'routine',
    quickSummary: 'Interrupt immediately, rewind cleanly, and narrow the scope instead of arguing in a polluted thread.',
    steps: [
      {
        title: 'Interrupt the active turn',
        action: 'In CLI/TUI press `Ctrl+C` (or send a new steer message). On messaging platforms send `/stop`.',
        ifItFails: 'Stop the gateway process (`hermes gateway stop`) if an unattended task keeps running.',
      },
      {
        title: 'Use /rewind or /rewind fork (v0.23.0+)',
        action:
          'Press `Esc` twice on an empty CLI prompt or run `/rewind N` to jump back before prompt N and edit it. Use `/rewind fork N` to branch without erasing history.',
        ifItFails: 'In ordinary chats run `/new` (or `/compact` inside a canonical Bot Chat) to clear polluted context.',
      },
      {
        title: 'Shrink the task & add a verification check',
        action: 'Break multi-step tasks into one bounded deliverable and ask Hermes to inspect real files/sources before editing (e.g., use `/plan` first).',
        ifItFails: 'Switch to a stronger reasoning model for the planning step via `/model`.',
      },
    ],
    whenToStop: 'If outputs reference files you never sent or tell you to run unfamiliar shell scripts copied from a web page, treat the input as suspected prompt injection.',
    sourceKeys: ['gh-repo', 'sec-alphasignal', 'docs-skills'],
  },
  {
    id: 'excessive-costs',
    symptom: 'Token bills climbing faster than expected',
    category: 'Cost Control',
    severity: 'cost',
    quickSummary: 'Long never-reset chats, cold prompt caches, high reasoning effort on cron jobs, and big web/browser loops drive most spend.',
    steps: [
      {
        title: 'Inspect session usage and prompt cache status',
        action: 'Run `/usage` inside chat (v0.23.6 window shows live vs. cold prompt cache + time remaining) or `/insights`.',
        ifItFails: 'Check your provider dashboard (Nous Portal breaks usage down per tool).',
      },
      {
        title: 'Reset long messaging sessions',
        action: 'A single Telegram/Discord thread running for weeks forces repeated compaction over huge context. Run `/new` after finishing a task or topic.',
        ifItFails: 'Avoid repeatedly running `/reload mcp` mid-session — rebuilding MCP schemas invalidates the prompt cache.',
      },
      {
        title: 'Audit cron jobs & pin cheaper models / effort levels',
        action: 'List scheduled jobs and move simple recurring tasks to a smaller model, lower reasoning effort (`minimal`/`low`), or zero-LLM `no-agent` scripts.',
        command: 'hermes cron list\nhermes config set cron.model <lower-cost-model>',
        ifItFails: 'Set hard spending limits in Nous Tool Gateway (added in v0.23.0) and monthly caps at your API provider.',
      },
    ],
    whenToStop: 'If spend is spiking right now and you aren’t actively chatting, run `hermes gateway stop` and check running cron jobs or revoke the API key at your provider immediately.',
    sourceKeys: ['gh-releases', 'docs-memory', 'docs-cron', 'docs-portal', 'sec-alphasignal'],
  },
  {
    id: 'unsafe-or-db-lock',
    symptom: 'Database lock error, suspected unsafe behavior, or exposed secret',
    category: 'Emergency & Recovery',
    severity: 'urgent',
    quickSummary: 'Stop all Hermes processes first. Never delete state.db-wal/-shm. Rotate leaked secrets at the provider right away.',
    steps: [
      {
        title: 'Stop every Hermes process touching that profile',
        action: 'Quit Hermes Desktop from its menu, stop any running gateway, and stop any dashboard (`hermes dashboard --stop`). Do NOT ask the agent itself to fix its own DB.',
        command: 'hermes gateway stop\nhermes dashboard --stop',
        ifItFails: 'Run `hermes doctor` (or `hermes doctor -p <profile>`) to list every PID still holding the database log, and stop those processes.',
      },
      {
        title: 'Inspect session storage safely (read-only)',
        action: 'NEVER delete `state.db-wal` or `state.db-shm`, and NEVER copy `state.db` alone. Inspect first without writing:',
        command: 'hermes sessions recover --source ~/.hermes/state.db --inspect-only',
        ifItFails: 'Restore your newest verified archive with `hermes import <backup.zip>` (or follow the exact recovery command printed by `--inspect-only`).',
      },
      {
        title: 'If a secret leaked or unsafe command ran',
        action:
          'Revoke and regenerate the affected API key, OAuth session, or messaging bot token at the provider dashboard FIRST, then update `~/.hermes/.env` via `hermes config set`. Inspect `~/.hermes/logs/` (errors.log, gateway.log) for what executed.',
        ifItFails: 'If running on a shared/compromised host, isolate the machine from the network and rotate SSH keys and cloud tokens.',
      },
    ],
    whenToStop: 'Never run `hermes doctor --fix` while another Hermes process is still running on that profile.',
    sourceKeys: ['docs-recovery', 'docs-backup', 'docs-security', 'docs-config'],
  },
]
