# Changelog

## [3.0.0] - 2026-11-27

### Security & Reliability
- Replaced `innerHTML` interpolation in Saved Profiles (`#historyList`) with safe `document.createElement` + `textContent` DOM rendering to eliminate XSS risk.
- Added strict calendar date validation (leap years, exact days per month, 1900–present bounds).
- Added individual saved-profile delete buttons.

### Added
- **Live Birthday Countdown Card**: Real-time `Days : Hours : Minutes : Seconds` countdown and upcoming age display.
- **Visual Life Timeline**: Milestones for Birth, 1,000th Day, 5,000th Day, 10,000th Day, Next 5,000-Day Milestone, and Next Birthday.
- **Shareable Exports**: One-click **Download Card (.png)** rendered via Canvas, **Export (.txt)** summary download, and **Copy Card** to clipboard.
- **Expanded Time Counters**: Added Weeks Lived and Moon Cycles Lived alongside Days, Hours, Heartbeats, and live Seconds.
- Added `SECURITY.md`, `CHANGELOG.md`, and `package.json`.

## [2.0.0] - 2026-11-27
- Added Zodiac Compatibility matcher, Elemental Balance bars, 3 themes, and Copy Card button.

## [1.0.0] - 2026-11-27
- Initial release of Life Stats & Cosmic Profile.
