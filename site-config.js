// Where the download page finds the installers: the public GitHub repo whose releases hold them (the same repo
// tools/set_release_feeds.py points the app's update check at). Change `repository` when the repo exists; nothing else.
// The page reads the latest release from GitHub's public API and picks the files by name: *-Setup.exe for Windows,
// *.dmg for macOS (the names .github/workflows/release.yml and tools/mac_release.sh give them).
window.SITE_CONFIG = {
  comingSoon: false,                  // true: the page says "Coming soon" and does not look for releases. false at launch
  repository: 'Lap-CoPilot/downloads',
  api: 'https://api.github.com',
  fallbackVersion: '0.2.37',          // shown while GitHub answers, or when it cannot be reached
};
