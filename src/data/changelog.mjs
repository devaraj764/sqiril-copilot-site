// What changed in each version, newest first. Add an entry here for every release (the Updates page and its "latest" check read this).
export const CHANGELOG = [
  {
    version: '0.1.0-beta.5', date: '17 December 2026',
    summary: 'Sqiril Copilot is now a desktop app you download and open, and it can have apps added to it.',
    groups: [
      { t: 'New', items: [
        'Installers for Windows, macOS (Apple silicon and Intel) and Linux. Download one from the install page, open it, and follow the setup guide. There is no command to run.',
        'An Apps page in the control panel. Add-ons such as Word documents and Excel spreadsheets can be installed, turned off and removed there. An app only works in the folders you choose, and anything that changes a file asks first.',
        'The Apps list on this site, and a guide for writing your own app.',
      ] },
      { t: 'Changed', items: [
        'The one-line install scripts and `sqiril-copilot update` are gone. Download the newest installer instead; the app tells you when a new version is out.',
      ] },
    ],
  },
  {
    version: '0.1.0-beta.3', date: '15 December 2026',
    summary: 'More services to connect, and a one-step way to connect them.',
    groups: [
      { t: 'New', items: [
        'Nine more ready-made connectors: Resend, Netlify, DigitalOcean, Supabase, Render, Brevo, Mistral, Groq and OpenRouter (33 in all). If you already have a key, paste it in the connector\'s guide window and press Save and test: one step, no chat needed.',
      ] },
    ],
  },
  {
    version: '0.1.0-beta.2', date: '15 December 2026',
    summary: 'Updating is now one command, the app tells you when there is a new version, and the installer opens the setup guide.',
    groups: [
      { t: 'New', items: [
        '`sqiril-copilot update` installs the newest version from GitHub and restarts it. Your data and settings are kept.',
        '`sqiril-copilot start --guide` opens the setup guide at any time.',
        'A bar at the top of the control panel and of Chrome\'s side panel tells you as soon as a newer version is out, with a Copy button and a link to what changed. "Later" hides it for that version.',
      ] },
      { t: 'Fixed', items: [
        'A list of replies or posts no longer stops after each one. The Copilot shows the whole list once, you approve it once, and it does them all in a row.',
        'The approval for a site now stays open while a long run is still working there (up to 30 minutes), instead of asking again after 5.',
        'The control panel no longer says "Checking npm" when it checks for updates.',
        'If a Sqiril Copilot you started some other way (in a terminal, or an older copy) is holding the port, `start`, `restart` and `stop` now stop it and take its place. It never moves to a new port, and it leaves any other program on that port alone.',
        'Heads-up on sites that limit automation. X, LinkedIn, Reddit and other social networks get a warning in Chrome\'s side panel, in the work log and on approval cards. For every other site, the Copilot reads its robots.txt and Terms page once (on your computer, without your cookies) and warns you if they forbid bots. Turn the check off in Settings.',
        'The address in Chrome is clean (just the setup guide, no sign-in code). If Chrome asks for the page twice, you now land on the page, not on "Open Sqiril from the app".',
        'After installing, the setup guide opens in Chrome again. If an older copy was already running, the installer restarts it first, so the new version is the one you use.',
        'The control panel opens signed in. It no longer lands on the "Open Sqiril from the app" page. If it cannot sign in, it says so and tells you to use the side panel instead.',
      ] },
    ],
  },
  {
    version: '0.1.0-beta.1', date: '15 December 2026',
    summary: 'The first public beta, installed from GitHub with one command.',
    groups: [
      { t: 'New', items: [
        'One-line installers for Windows, macOS and Linux. They fetch Node.js for you and start the Copilot when they finish.',
        'The Copilot starts when you log in. Turn it off with `sqiril-copilot autostart off`, or install with `SQIRIL_NO_AUTOSTART=1`.',
        'Memory you can set aside: keep a fact but stop using it, bring it back later, or set aside everything about a person, company or project.',
        'One-value facts such as where you live or work now replace the old value. If a pinned fact disagrees, you pick which to keep.',
        '`/memory off` turns memory off for one chat, and `/memory on` turns it back on.',
        'Approving the Copilot\'s own question on a site also covers sending, posting and deleting there, so you are not asked twice for the same thing. Spending always asks.',
      ] },
      { t: 'Also', items: [
        'Open, edit and convert Word, Excel, PowerPoint, PDF, Markdown and CSV files in the control panel.',
        'The source is public under the MIT license. Problem reports are welcome as GitHub issues; the app sends nothing by itself.',
      ] },
    ],
  },
];
