// What the landing and install pages show: the version (content/version.json, see scripts/sync-docs.mjs) and the install commands.
export const VERSION = import.meta.env.SQIRIL_VERSION || '0.0.0';
export const REPO = 'https://github.com/devaraj764/SqirilCopilot';
export const NPM = '@sqiril/copilot';
export const REQUIREMENTS = [
  ['Chrome or Chromium', 'The extension is Chrome only, so your Google and other sign-ins keep working.'],
  ['Nothing else to install first', 'The app brings its own runtime. There is no terminal step and no account to make.'],
  ['A coding agent', 'Claude Code, Codex, Gemini CLI, Antigravity or OpenCode, signed in once. Sqiril uses its sign-in; it never asks for an API key. Or use any model with your own key.'],
  ['Windows, macOS or Linux', '64-bit: Windows, a Mac with Apple silicon or Intel, or Linux with WebKitGTK 4.1 (most current distributions have it). About 130 MB more if you turn on Hybrid Brain.'],
];
export const KEEP = [
  { t: 'Close the window, it keeps working', cmd: '', d: 'Closing the window hides it; Sqiril Copilot keeps running in the tray (the menu bar on a Mac), so reminders and watchers still work. To stop it, choose Quit from the tray icon.' },
  { t: 'Start at login', cmd: '', d: 'A switch on the last screen of the setup. Turn it on and the chat is ready whenever Chrome is open.' },
  { t: 'Update', cmd: '', d: 'The app checks for a newer version and asks before it installs: Install and restart, or Later. To check by hand, choose Check for updates from the tray icon. Your data and settings are kept.' },
  { t: 'Uninstall', cmd: '', d: 'Quit the app, then remove it the usual way for your system (drag it to the Trash on a Mac, Apps and features on Windows, your package manager or delete the AppImage on Linux). Your data stays in the .sqiril-copilot folder in your home folder until you delete that folder.' },
];
export const FIRST = [
  'What is this page about?',
  'Turn this PDF into Word (add a file in Files first)',
  'Tell me when this price drops below 2,000',
  'Remember that Priya is my lawyer',
];
export const STEPS = [
  { title: 'Download and open it', text: 'Choose your system above. On a Mac, open the .dmg and drag Sqiril Copilot to Applications. On Windows, run the installer. On Linux, use the Copy button next to your package: it downloads the file and installs it (.deb or .rpm) or runs it (AppImage). The first time, macOS and Windows may warn that the app is from an unknown developer: the installers are not signed with an Apple or Microsoft certificate yet. On a Mac, Control-click the app and choose Open. On Windows, choose More info, then Run anyway.' },
  { title: 'Add the extension to Chrome', cmds: [{ label: 'The setup shows this folder and has a Show the folder button. On a Mac or Linux computer it is:', cmd: '~/.sqiril-copilot/extension' }], text: 'The setup walks you through five clicks: open chrome://extensions, turn on Developer mode, press Load unpacked and choose that folder. It moves on by itself when the extension connects. Chrome 156 ignores the command-line flag that would load it for you, so this step is manual for now.' },
  { title: 'Choose your AI', cmds: [], text: 'Pick the coding agent you already use, or any model with your own key. The setup also adds Sqiril\'s browser tools to the coding agents it finds on your computer, so they can use your Chrome too. Sending, buying and deleting still wait for your yes, and you can turn this off on the same screen.' },
  { title: 'Ask for something', text: 'Click the Sqiril icon in Chrome to open the side panel and type what you want done, for example "find the cheapest direct flight to Lisbon on the 14th".' },
];
