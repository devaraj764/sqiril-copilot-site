// Which file of a GitHub release is the installer for which system, and which system a visitor is on.
// File names come from Tauri's bundler (for example "Sqiril.Copilot_0.1.0_aarch64.dmg", "..._x64-setup.exe", "..._amd64.AppImage").
// Matching is by extension and an architecture word, so a small change in the naming does not break a button. The updater's own files
// (.sig, .tar.gz, latest.json) and the old command-line package (.tgz) are never offered as a download.
export const PLATFORMS = [
  { id: 'mac-arm', os: 'mac', name: 'macOS', title: 'macOS · Apple silicon', sub: 'M1 or newer' },
  { id: 'mac-intel', os: 'mac', name: 'macOS', title: 'macOS · Intel', sub: 'Older Macs' },
  { id: 'windows', os: 'windows', name: 'Windows', title: 'Windows', sub: '64-bit' },
  { id: 'linux', os: 'linux', name: 'Linux', title: 'Linux', sub: '64-bit, choose a package' },
];

const OFFER = (n) => !/\.(sig|json|tgz|zip|sha256|txt)$|\.tar\.gz$/i.test(n);
const ARM = /(aarch64|arm64)/i;
const arm = (n) => ARM.test(n);
const notArm = (n) => !ARM.test(n);
const intel = (n) => !ARM.test(n) && /(x64|x86_64|amd64|intel)/i.test(n);

// [file pattern, what to call it, architecture test]; the first kind that has a file comes first.
const KINDS = {
  'mac-arm': [[/\.dmg$/i, 'Disk image (.dmg)', arm]],
  'mac-intel': [[/\.dmg$/i, 'Disk image (.dmg)', intel]],
  windows: [[/-setup\.exe$/i, 'Installer (.exe)', notArm], [/\.msi$/i, 'Installer (.msi)', notArm]],
  linux: [[/\.AppImage$/i, 'AppImage', notArm], [/\.deb$/i, 'Debian or Ubuntu (.deb)', notArm], [/\.rpm$/i, 'Fedora or openSUSE (.rpm)', notArm]],
};

/** The downloads of one platform, best first: [{ name, url, size, label }]. Only https://github.com/ addresses are ever returned. */
export function pickAssets(assets, id) {
  const out = [];
  for (const [re, label, arch] of KINDS[id] || []) {
    for (const a of Array.isArray(assets) ? assets : []) {
      const name = String(a?.name || ''), url = String(a?.url || '');
      if (!OFFER(name) || !re.test(name) || !arch(name) || !/^https:\/\/github\.com\//.test(url) || out.some((o) => o.url === url)) continue;
      out.push({ name, url, size: Number(a.size) || 0, label });
    }
  }
  return out;
}

/** 'mac', 'windows' or 'linux' for a desktop browser; null for a phone, a tablet, ChromeOS or anything unknown (there is no app for those). */
export function detectOs(ua) {
  const s = String(ua || '');
  if (/Android|iPhone|iPad|iPod|CrOS/.test(s)) return null;
  if (/Macintosh|Mac OS X/.test(s)) return 'mac';
  if (/Windows/.test(s)) return 'windows';
  if (/Linux|X11/.test(s)) return 'linux';
  return null;
}

export const humanSize = (n) => (n >= 1048576 ? `${(n / 1048576).toFixed(n >= 104857600 ? 0 : 1)} MB` : n >= 1024 ? `${Math.round(n / 1024)} KB` : n ? `${n} B` : '');
