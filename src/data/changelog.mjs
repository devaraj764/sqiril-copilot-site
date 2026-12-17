// What changed in each version, newest first. Add an entry here for every release (the Updates page and its "latest" check read this).
export const CHANGELOG = [
  {
    version: '0.1.0-beta.1', date: '17 December 2026',
    summary: 'The first release of the Sqiril Copilot desktop app: download it, open it, and it sets itself up.',
    groups: [
      { t: 'New', items: [
        'Installers for Windows, macOS (Apple silicon and Intel) and Linux. Download one from the install page, open it, and follow the setup guide. There is no command to run, and the app tells you when a newer version is out.',
        'Tasks you do once become maps. After a task finishes, Sqiril writes down its steps as a map for the site, and next time the same task can run by code, with the AI asked only for the choices that change (which chat to open, which result to click). Anything that sends, buys, posts or deletes still asks first. When no map can be made, the chat says why.',
        'An Apps page in the control panel. Add-ons such as Word documents and Excel spreadsheets can be installed, turned off and removed there. An app only works in the folders you choose, and anything that changes a file asks first. This site lists the apps and has a guide for writing your own.',
        'Chat and mail apps made of plain page elements, such as chat rows in a message list, can now be used in a map.',
      ] },
      { t: 'Fixed', items: [
        'A long, several-line message typed into a chat box goes in with one call, as new lines and never as a send, and the Copilot no longer wipes and retypes it when the app turns "- " or "1. " at the start of a line into a list.',
        'The site packs page shows only Overview, Maps and Permissions, with Shortcuts and Files behind "More".',
      ] },
      { t: 'Changed', items: [
        'The release numbers start over at 0.1.0-beta.1, replacing the earlier numbered betas. If you installed one of those, download this installer yourself: the app does not offer it as an update, because its number is lower.',
        'The one-line install scripts and the `sqiril-copilot update` command are gone. Download the newest installer instead.',
      ] },
    ],
  },
];
