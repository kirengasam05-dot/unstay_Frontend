# UniStay+ Ultimate Frontend

React + Vite + TypeScript + Tailwind CSS frontend for UniStay+.

## Run

```powershell
npm config set registry https://registry.npmjs.org/
npm install --legacy-peer-deps
copy .env.example .env
npm run dev
```

If install fails on Windows because some files are locked, close VS Code and all terminals, reopen PowerShell as Administrator, then run:

```powershell
.\install-clean.ps1
```

## Dummy login credentials

- student@unistay.com / password123
- host@unistay.com / password123
- employer@unistay.com / password123
- admin@unistay.com / password123

## Notes

This frontend uses dummy data now and keeps API files ready for backend integration later.
