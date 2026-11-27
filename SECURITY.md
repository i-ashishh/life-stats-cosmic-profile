# Security Policy

## Local-Only Privacy
- All personal inputs (name, date of birth, birth time, birth city) are processed **100% client-side** in your browser.
- No data is transmitted to external servers, analytics, or third-party APIs.
- Saved profiles are stored strictly in browser `localStorage` and can be cleared anytime from **Settings → Clear All**.

## Safe DOM Rendering
- User-supplied strings (such as profile names and birthplaces) are rendered exclusively via `textContent` and safe DOM node creation (`document.createElement`), preventing HTML/script injection (XSS).

## Reporting Issues
If you discover a security issue, please open a private issue or pull request in the repository.
