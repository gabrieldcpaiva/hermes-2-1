# Hermes Agent — Quick-Start & First-Week Companion Guide

**Research Date:** December 4, 2026  
**Latest Verified Stable Release:** `v0.23.6` (commit `a6d60ed`, dated December 1, 2026)  
**Last Curated Release:** `v0.23.0` (“The Hearth Release”, November 5, 2026)  
**License of Hermes Agent:** MIT License (built by Nous Research)  
**Canonical Docs:** <https://hermes-agent.nousresearch.com/docs>  
**Official Repo:** <https://github.com/NousResearch/hermes-agent>  
**Official Releases:** <https://github.com/NousResearch/hermes-agent/releases>

---

## 1. Official Domains & Phishing Safety (Read First!)

Only download Hermes Agent from official Nous Research addresses (<https://hermes-agent.nousresearch.com/docs/getting-started/official-domains>):

- Website, docs, Desktop downloads & scripts: `https://hermes-agent.nousresearch.com` (and other `*.nousresearch.com` subdomains)
- GitHub source & releases: `https://github.com/NousResearch/hermes-agent`
- Docker Hub image: `nousresearch/hermes-agent` (`:stable` or `:latest`)

Treat any lookalike domain (`.icu`, `.org`, `.ai`, etc.) as untrusted.

---

## 2. What Does “Hermes Bots” Mean? (3-Way Disambiguation)

1. **Official Bot Mode (Hermes Desktop — built-in, default-on):** Turns your Hermes profiles (`~/.hermes/profiles/<name>/`) into a roster of named Bots with avatars, one permanent canonical **Bot Chat** (`/new` reroutes to `/compact`), Routines (`[bot:<name>]`), Group Chats (2–6 bots, max 3 rounds / 10 messages per send), and direct `message_agent` messaging. Standalone `NousResearch/Hermes-Bot-Mode` repo is archived because Bot Mode now ships in-tree.  
   Source: <https://hermes-agent.nousresearch.com/docs/user-guide/bot-mode>
2. **Official Messaging Gateway Bots:** Platform bot accounts (Telegram, Discord, Slack, WhatsApp, Signal, Email, Matrix, MS Teams, etc.) bridged via `hermes gateway`.  
   Source: <https://hermes-agent.nousresearch.com/docs/user-guide/messaging>
3. **Unofficial Community Project (`Strugglechen1337/Hermes-Bot`):** A third-party mobile PWA also branded “Hermes Bots.” **Not** maintained by Nous Research — audit before installing.  
   Source: <https://github.com/Strugglechen1337/Hermes-Bot>

---

## 3. Verified Installation Paths

Source: <https://hermes-agent.nousresearch.com/docs/getting-started/installation>

- **macOS (Apple Silicon `arm64`, macOS 13 Ventura+):** Download the official DMG from <https://hermes-agent.nousresearch.com/> and drag `Hermes Agent.app` to Applications. *(Intel Macs are NOT supported by the Desktop bundle — use `install.sh` below.)*
- **Windows 11 (22H2+ / `10.0.22621.0`+, x64 or ARM64):** Install from the Microsoft Store or download the signed `.appinstaller` from <https://hermes-agent.nousresearch.com/>. *(Windows 10 uses `install.ps1` below or WSL2.)*
- **Linux / macOS / WSL2 (CLI source installer):**
  ```bash
  curl -fsSL https://hermes-agent.nousresearch.com/install.sh | bash
  source ~/.bashrc   # or: source ~/.zshrc
  hermes --version
  ```
- **Windows Native PowerShell (no WSL required):**
  ```powershell
  iex (irm https://hermes-agent.nousresearch.com/install.ps1)
  hermes --version
  ```
- **Docker:**
  ```bash
  docker pull nousresearch/hermes-agent:stable
  # Official container runs as uid 10000 ('hermes'). Always pass -u hermes on docker exec:
  docker exec -u hermes -it <container-name> hermes doctor
  ```
- **Android / Termux (`aarch64`):** Follow the official signed APT guide (`hermes-assets.nousresearch.com`) and run `pkg install hermes-agent`. *(Do not run `install.sh` in Termux.)*

> *Note:* PyPI releases (`pip install hermes-agent`) stopped at v0.19.0 per the community FAQ (<https://hermesagents.net/faq/>). Use Desktop, `install.sh` / `install.ps1`, Docker, or Termux APT.

---

## 4. Provider Setup & Billing Caveats

Run `hermes setup` (or `hermes setup --portal` for Nous Portal OAuth + Tool Gateway).  
Source: <https://hermes-agent.nousresearch.com/docs/integrations/providers>

- **Nous Portal:** Unified subscription covering 300+ models + Tool Gateway (web search, image gen, TTS, cloud browser) with hard spend limits (v0.23.0+).
- **Anthropic Claude Pro:** Cannot use Anthropic OAuth — use a separate pay-per-token `ANTHROPIC_API_KEY`.
- **Anthropic Claude Max OAuth:** Consumes purchased **extra/overage credits**, NOT your base Max allowance.
- **xAI SuperGrok / X Premium+ OAuth:** May return HTTP 403 on restricted tiers.
- **Google Gemini:** API-key only (`GOOGLE_API_KEY` / `GEMINI_API_KEY`); free tier exhausts rapidly on multi-turn agent loops.
- **Always set a monthly spending cap / alert** inside your provider dashboard before experimenting.

---

## 5. Safe First Test

```bash
hermes doctor
hermes chat --toolsets safe -q "Explain in 2 short sentences what a Hermes profile is."
hermes --continue
```

---

## 6. Minimal Safe `~/.hermes/config.yaml` Excerpt

Source: <https://hermes-agent.nousresearch.com/docs/user-guide/security>

```yaml
approvals:
  mode: manual                    # manual (strictest beginner) | smart (default) | off
  timeout: 300
  cron_mode: deny
  single_query_mode: deny
  unattended_mode: deny
  mcp_reload_confirm: true
  destructive_slash_confirm: true
  deny:                           # Always quote glob patterns!
    - 'git push --force*'
    - '*curl*|*sh*'
    - '*wget*|*sh*'
    - 'dd if=* of=/dev/*'

unauthorized_dm_behavior: pair
```

**Critical rules:**
- Secrets belong in `~/.hermes/.env` (never commit or share).
- Never point two agent processes at the same profile (<https://hermes-agent.nousresearch.com/docs/user-guide/profiles>).
- Never copy `state.db` alone or delete `state.db-wal` / `state.db-shm` (<https://hermes-agent.nousresearch.com/docs/user-guide/session-storage-recovery>).
- Back up with `hermes backup -o ~/private-backups/hermes.zip` (note: contains `.env` & `auth.json` — keep private!).

---

## 7. Calm First-Week Plan (15–25 min/day, zero guilt if you skip days)

- [ ] **Day 1:** Plain chat only — install, run `hermes doctor`, finish 1 `--toolsets safe` chat.
- [ ] **Day 2:** Add minimal safe `config.yaml` + drop operating policy into `~/.hermes/SOUL.md`.
- [ ] **Day 3:** Test memory (`MEMORY.md` 2,200 chars / `USER.md` 1,375 chars); confirm saved on disk with `cat ~/.hermes/memories/USER.md`.
- [ ] **Day 4:** Try 2 bundled skills (`/humanizer` and `/grounded-citations`).
- [ ] **Day 5:** Create 1 isolated profile (`hermes profile create sandbox-test`) and run a 20-minute test project.
- [ ] **Day 6:** Optional — enable `terminal.backend: docker` OR explore Hermes Desktop Bot Mode.
- [ ] **Day 7:** Inspect `/usage`, check provider dashboard spend, take a fresh `hermes backup` zip.

---

*Independent educational companion guide. Not affiliated with Nous Research. No business outcome or income is guaranteed.*
