// What the landing and install pages show: the version (content/version.json, see scripts/sync-docs.mjs) and the install commands.
export const VERSION = import.meta.env.SQIRIL_VERSION || '0.0.0';
export const REPO = 'https://github.com/devaraj764/SqirilCopilot';
export const NPM = '@sqiril/copilot';
export const REQUIREMENTS = [
  ['Chrome or Chromium', 'The extension is Chrome only, so your Google and other sign-ins keep working.'],
  ['Node.js 24 or newer', 'With npm. It runs the local core; check with node --version.'],
  ['A coding agent', 'Claude Code, Codex, Antigravity or OpenCode, signed in once. Sqiril uses its sign-in; it never asks for an API key.'],
  ['Windows, macOS or Linux', '64-bit. About 130 MB more if you turn on Hybrid Brain.'],
];
export const STEPS = [
  { title: 'Install and start', cmd: 'npm install -g @sqiril/copilot@beta\nsqiril-copilot start', text: 'Or run it once with npx @sqiril/copilot@beta. It starts the core on your computer and opens the control panel on an install guide.' },
  { title: 'Add the extension', cmd: 'sqiril-copilot extension', text: 'That prints a folder. In Chrome open chrome://extensions, turn on Developer mode, press Load unpacked and choose the folder.' },
  { title: 'Pair it', cmd: '', text: 'Click the Sqiril icon in Chrome, paste the pairing token shown in the control panel, and press Pair. The panel then says connected.' },
  { title: 'Ask for something', cmd: '', text: 'Open the side panel and type what you want done, for example "find the cheapest direct flight to Lisbon on the 14th".' },
];
