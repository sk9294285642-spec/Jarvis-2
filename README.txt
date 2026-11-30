JARVIS AI V2 - INSTALL NOTES

This is a Progressive Web App (PWA) prototype, not a native Play Store APK.\n
Features:
- Futuristic animated UI
- Text chat and quick command buttons
- Browser speech recognition (supported browsers only)
- Tamil/English voice language setting
- Speech output toggle
- Simple local commands: greetings, time, date, help, fun fact, arithmetic
- PWA manifest and service worker for install/offline shell

IMPORTANT:
- The app does not have a real AI API/backend connected. Replies are a small local demo set.
- Microphone permission and speech recognition usually require HTTPS and a supported browser (Chrome recommended).
- To install on Android, host the files on an HTTPS site, open the site in Chrome, and choose Install app / Add to Home Screen.
- Opening index.html directly from a ZIP/file manager may prevent install and voice features from working.
- Never put private API keys in front-end JavaScript. A proper AI connection should use a secure backend.
