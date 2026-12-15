// What the landing and install pages show: the version (content/version.json, see scripts/sync-docs.mjs) and the install commands.
export const VERSION = import.meta.env.SQIRIL_VERSION || '0.0.0';
export const REPO = 'https://github.com/devaraj764/SqirilCopilot';
export const NPM = '@sqiril/copilot';
export const REQUIREMENTS = [
  ['Chrome or Chromium', 'The extension is Chrome only, so your Google and other sign-ins keep working.'],
  ['Nothing else to install first', 'The installer fetches Node.js for you if your computer does not have it.'],
  ['A coding agent', 'Claude Code, Codex, Gemini CLI, Antigravity or OpenCode, signed in once. Sqiril uses its sign-in; it never asks for an API key.'],
  ['Windows, macOS or Linux', '64-bit. About 130 MB more if you turn on Hybrid Brain.'],
];
export const KEEP = [
  { t: 'Check or stop it', cmd: 'sqiril-copilot status\nsqiril-copilot stop', d: 'Status shows whether it runs, the port and whether Chrome is connected.' },
  { t: 'Start at login', cmd: 'sqiril-copilot autostart on', d: 'Uses your system\'s own way, with no admin rights. Turn it off the same way.' },
  { t: 'Update to the newest beta', cmd: 'sqiril-copilot update', d: 'It installs the newest version and restarts it, keeping your data and settings. Then reload the extension in chrome://extensions. The control panel and Chrome\'s side panel show a bar when one is out. See what changed on the Updates page.' },
  { t: 'Uninstall', cmd: 'curl -fsSL https://devaraj764.github.io/sqiril-copilot-site/install.sh | sh -s -- --uninstall', d: 'Mac and Linux. On Windows, run sqiril-copilot stop, then delete the folder %LOCALAPPDATA%\\Sqiril. Your data in ~/.sqiril-copilot stays until you delete that folder. Remove the extension in chrome://extensions.' },
];
export const FIRST = [
  'What is this page about?',
  'Turn this PDF into Word (add a file in Files first)',
  'Tell me when this price drops below 2,000',
  'Remember that Priya is my lawyer',
];
export const STEPS = [
  { title: 'Install and start', cmds: [
      { label: 'Mac or Linux: open Terminal, paste this, press Enter', cmd: 'curl -fsSL https://devaraj764.github.io/sqiril-copilot-site/install.sh | sh' },
      { label: 'Windows: open PowerShell (Start menu, type PowerShell), paste this, press Enter', cmd: 'irm https://devaraj764.github.io/sqiril-copilot-site/install.ps1 | iex' },
    ], text: 'It gets everything it needs, including Node.js, in a folder of its own: no administrator password and nothing system-wide. When it finishes, the control panel opens in your browser. You should see a "Get started" page. Run the same command again any time to update.' },
  { title: 'Add the extension', cmds: [{ label: 'The Get started page shows the folder. Or, in a new terminal window:', cmd: 'sqiril-copilot extension' }], text: 'In Chrome, type chrome://extensions in the address bar and press Enter. Turn on Developer mode (top right), press Load unpacked, and choose that folder. A Sqiril icon appears in Chrome\'s toolbar.' },
  { title: 'Pair it', cmd: '', text: 'Usually automatic: keep the control panel open in Chrome while you load the extension, and its guide step turns green (Paired). If it does not, reload the panel page, or click the Sqiril icon, paste the pairing token and press Pair.' },
  { title: 'Ask for something', cmd: '', text: 'Open the side panel and type what you want done, for example "find the cheapest direct flight to Lisbon on the 14th".' },
];
