// Reading order. Pages are listed by slug; upstream pages keep their upstream slug.
const page = slug => ({ slug });
const group = (label, slugs, collapsed = true) => ({ label, collapsed, items: slugs.map(page) });

export const sidebar = [
  group("Get started", ["what-is-silo", "moving-from-emby", "join-discord", "sign-in", "choose-an-app", "connect-and-watch", "tv-sign-in"], false),
  group("Your Fluxx login", ["forgot-password", "sign-in-security"], false),
  group("Watch", ["watch-movies-and-series", "subtitles", "missing-subtitles", "tv-remote", "downloads", "watch-together"]),
  group("Find and organize", ["home-and-calendar", "find-something", "saved-titles", "collections", "requests"]),
  group("Books", ["listen-to-audiobooks", "audiobook-app", "audiobook-api-key", "ebooks"]),
  group("Profiles and settings", ["accounts", "profiles", "preferences", "notification-inbox", "your-data"]),
  group("Watch history", ["watch-history", "import-watch-history", "simkl", "watch-sync"]),
  group("Help", ["help", "playback-problems", "issues"], false),
];
