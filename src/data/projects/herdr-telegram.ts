import type { ProjectTypes } from "./types";

const herdrTelegram: ProjectTypes = {
  id: "HerdrTelegram",
  importance: 2,
  featured: false,
  slug: "herdr-telegram",
  images: ["/projects/herdrTelegram/telegram-preview.png"],
  name: "herdr-telegram",
  cardDescription:
    "Open-source two-way Telegram bridge for Herdr terminal coding agents. Agents text you when they finish or get blocked, and your swipe-replies, screenshots, and voice notes go back into the right pane. Zero-dependency Python, listed in the Herdr plugin directory.",
  features: [
    "Debounced turn digests when an agent finishes, and tap-to-approve buttons when it is blocked on a choice",
    "Swipe-replies and Telegram Quote Reply route a message back into the exact agent pane it came from",
    "Two-way screenshots, plus opt-in voice notes transcribed offline with faster-whisper or by a cloud service",
    "Live / menus and inline pickers for switching the target workspace from the phone",
    "Multi-bot routing from one TOML config, so different workspaces can text different bots",
    "ts-preview exposes a local dev server to the phone over Tailscale in one command",
    "Setup wizard and doctor command, running as a systemd user service on Linux or a launchd agent on macOS",
  ],
  overview: `herdr-telegram connects Herdr, a terminal multiplexer for coding agents, to Telegram. When an agent such as Claude Code, Codex, Gemini, or Antigravity finishes a turn unattended or stops to ask something, the bridge sends a short digest to my phone, and whatever I reply goes back into that agent's pane.

    It is MIT-licensed, written in pure Python with no required dependencies, and installs either with one command or as a Herdr plugin from herdr.dev/plugins. My team at ElcanoTek also uses it as an opt-in alert channel for production support.`,
  problem: `Coding agents run for minutes at a time and then wait, either because they are done or because they need a decision. Away from the laptop there was no way to know, so agents sat idle until I came back, and answering one meant walking back to the terminal.`,
  solution: `I built a small daemon that watches Herdr's agent states and turns each transition into a Telegram message: a debounced digest when a turn ends, buttons when a prompt is blocked on a choice. Replies carry enough context to find their pane again, so a swipe-reply, a quoted sentence, a screenshot, or a voice note lands in the right place.

    Because it runs unattended on a work machine, it keeps its footprint small: standard library only, a user-level service instead of root, and voice transcription that is off unless turned on.`,
  architecture: [
    "Python standard-library daemon (tomllib config, no required pip packages), run as a systemd user service or launchd agent",
    "Herdr agent-state events in, Telegram Bot API out, with per-workspace routing across one or more bots",
    "Reply routing that maps each Telegram message back to the workspace and pane it describes",
    "Optional faster-whisper for offline voice transcription, loaded only when a voice note arrives",
    "Herdr plugin manifest that adds setup, doctor, and voice-setup panes inside Herdr",
  ],
  challenges: [
    "Avoiding notification spam from agents that pause briefly between steps, by waiting for a quiet period before sending a digest",
    "Making approval buttons safe when the prompt may have changed between the message and the tap",
    "Keeping the default install dependency-free while still offering voice notes as an add-on",
  ],
  skills: ["Python"],
  githubLink: "https://github.com/jzhao234/herdr-telegram",
};

export default herdrTelegram;
