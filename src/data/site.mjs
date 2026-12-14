// What the landing and install pages show: the version (content/version.json, see scripts/sync-docs.mjs) and the install commands.
export const VERSION = import.meta.env.SQIRIL_VERSION || '0.0.0';
export const REPO = 'https://github.com/devaraj764/SqirilCopilot';
export const NPM = '@sqiril/copilot';
export const REQUIREMENTS = [
  ['Chrome or Chromium', 'The extension is Chrome only, so your Google and other sign-ins keep working.'],
  ['Node.js 24 or newer', 'With npm. It runs the local core; check with node --version.'],
  ['A coding agent', 'Claude Code, Codex, Gemini CLI, Antigravity or OpenCode, signed in once. Sqiril uses its sign-in; it never asks for an API key.'],
  ['Windows, macOS or Linux', '64-bit. About 130 MB more if you turn on Hybrid Brain.'],
];
export const KEEP = [
  { t: 'Check or stop it', cmd: 'sqiril-copilot status\nsqiril-copilot stop', d: 'Status shows whether it runs, the port and whether Chrome is connected.' },
  { t: 'Start at login', cmd: 'sqiril-copilot autostart on', d: 'Uses your system\'s own way, with no admin rights. Turn it off the same way.' },
  { t: 'Update to the newest beta', cmd: 'sqiril-copilot stop\nnpm install -g @sqiril/copilot@beta\nsqiril-copilot start', d: 'Then reload the extension in chrome://extensions. Updates & data in the control panel tells you when one is out.' },
  { t: 'Uninstall', cmd: 'sqiril-copilot autostart off\nsqiril-copilot stop\nnpm uninstall -g @sqiril/copilot', d: 'Your data in ~/.sqiril-copilot stays until you delete that folder. Remove the extension in chrome://extensions.' },
];
export const FIRST = [
  'What is this page about?',
  'Turn this PDF into Word (add a file in Files first)',
  'Tell me when this price drops below 2,000',
  'Remember that Priya is my lawyer',
];
export const STEPS = [
  { title: 'Install and start', cmd: 'npm install -g @sqiril/copilot@beta\nsqiril-copilot start', text: 'Or run it once with npx @sqiril/copilot@beta. It starts the core on your computer and opens the control panel on an install guide.' },
  { title: 'Add the extension', cmd: 'sqiril-copilot extension', text: 'That prints a folder. In Chrome open chrome://extensions, turn on Developer mode, press Load unpacked and choose the folder.' },
  { title: 'Pair it', cmd: '', text: 'Usually automatic: keep the control panel open in Chrome while you load the extension, and its guide step turns green (Paired). If it does not, reload the panel page, or click the Sqiril icon, paste the pairing token and press Pair.' },
  { title: 'Ask for something', cmd: '', text: 'Open the side panel and type what you want done, for example "find the cheapest direct flight to Lisbon on the 14th".' },
];
