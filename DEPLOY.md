# Palomar Scanner Simple: deploying to ServiceNow

React 19 + TypeScript app (UI Page) built with the **ServiceNow SDK (`now-sdk` 4.15)**, using the Palomar Monitor visual theme (97th Floor).

| Item | Value |
|---|---|
| Instance | `https://dev520494.service-now.com` |
| Scope | `x_2352902_palscan` |
| Scope ID | `125a617f5f844206bb3200c36c8acf31` |
| App name | Palomar Scanner Simple |
| Page URL | `https://dev520494.service-now.com/x_2352902_palscan_palomar_scanner_simple.do` |
| Project folder | `/mnt/linux-storage/projects/97thfloor/ServiceNow/palomar-scanner-simple` |

> ℹ️ **Scope changed because of `service_now_example`.** That project was also called "Palomar Scanner" and used the scope `x_2352902_palomar` on the same instance, so installing this one failed with *"Scope 'x_2352902_palomar' is already taken by another application"*. This project now uses its own scope (`x_2352902_palscan`) and name (Palomar Scanner Simple), so both apps can be installed at the same time.

---

## 1. Requirements

- **Node.js 20 or later** (tested with Node 25) and npm.
- An instance user with the `admin` role. A PDI from developer.servicenow.com works.
- The instance must be **awake**: PDIs go to sleep after several days without use. Sign in at https://developer.servicenow.com first and wake it up if needed.

```bash
node -v
npm -v
```

## 2. Install dependencies (first time only)

```bash
cd /mnt/linux-storage/projects/97thfloor/ServiceNow/palomar-scanner-simple
npm install
```

## 3. Register the instance credentials (first time only)

The SDK stores credentials encrypted on your machine. **Never put them in the code or in this repository.**

```bash
npx now-sdk auth --add https://dev520494.service-now.com --type basic --alias dev
```

The command prompts for the **username** (`admin`) and **password** interactively.

Useful commands:

```bash
npx now-sdk auth --list          # list saved credentials
npx now-sdk auth --use dev       # make "dev" the default credential
npx now-sdk auth --delete dev    # delete the credential
```

## 4. Build

```bash
npx now-sdk clean     # clears dist/ (avoids duplicate assets from earlier builds)
npm run build         # same as: npx now-sdk build
```

It should end with `Build completed successfully`. The build type-checks the TypeScript and bundles React with Rollup ([now.prebuild.mjs](now.prebuild.mjs)) into `dist/static/` (`main.jsdbx`, `palomar-theme.css`, `index.html`).

> ⚠️ If `npm run dev` is running, stop it (Ctrl+C) before building for deployment: dev mode writes to `dist/static/` and the build will show the warning *"Record ... is defined 2 times"*.

## 5. Deploy to the instance

```bash
npm run deploy                         # same as: npx now-sdk install
# or naming the credential and opening the browser when done:
npx now-sdk install --auth dev --open-browser
```

Other options:

```bash
npx now-sdk install --info          # show the result of the last install
npx now-sdk install --reinstall     # uninstall and reinstall (deletes anything created only on the instance)
```

## 6. Check that it works

1. Open **https://dev520494.service-now.com/x_2352902_palscan_palomar_scanner_simple.do** while signed in.
2. You should see the Palomar design:
   - Header with the 97th Floor ribbon and the title **PALOMAR SCANNER SIMPLE** in red.
   - Yellow **"Test mode"** notice: results are simulated in the browser.
   - **Scanner** and **History** tabs.
   - Footer with the night skyline and the 97th Floor logo.
3. On **Scanner**, enter a URL (for example `97thfloor.com`) and, optionally, a keyword, then click **Run scan**. After about 1 s you get three scores (SEO Score, AI Visibility, Technical Health) and the list of checks marked Pass / Warning / Fail.
4. The scan shows up under **History**. Click **View** to open it again. History is kept in the browser's `localStorage` (20 scans at most).

The app also appears under **System Applications → My Company Applications** (or in *Studio*) as **Palomar Scanner Simple**.

### Confirm a new version was deployed

Change something visible, for example the header subtitle in [src/client/app.tsx](src/client/app.tsx), build and deploy again (steps 4 and 5), and reload the page with **Ctrl+Shift+R**.

## 7. Local development with hot reload (optional)

```bash
npm run dev     # same as: npx now-sdk run dev
```

It rebuilds on save and uses the default credential to talk to the instance. Stop it with Ctrl+C before running the deployment build.

## Quick reference (later deployments)

```bash
cd /mnt/linux-storage/projects/97thfloor/ServiceNow/palomar-scanner-simple
npx now-sdk clean
npm run build
npm run deploy
```

---

## Troubleshooting

| Symptom | Cause / fix |
|---|---|
| `401 Unauthorized` when deploying | Wrong credential or the password changed: `npx now-sdk auth --delete dev` and add it again. |
| The install hangs or times out | The PDI is asleep. Wake it up from developer.servicenow.com. |
| `Scope '...' is already taken by another application` | Another app on the instance already uses that scope. Change `scope` in [now.config.json](now.config.json) and the `endpoint` in [incident-manager.now.ts](src/fluent/ui-pages/incident-manager.now.ts) (it must start with the scope), delete `src/fluent/generated/keys.ts`, then clean, build and deploy. |
| The page still shows the old design | Browser cache: reload with Ctrl+Shift+R. |
| The page loads without styles (no Manrope font or colors) | `palomar-theme.css` was not uploaded. Run `npx now-sdk clean`, then build and deploy again. |
| TypeScript error during the build | The build type-checks. Read the message; to check only the client: `npx tsc --noEmit -p src/client/tsconfig.json --jsx react-jsx`. |
| Warning `Record ... is defined 2 times` | Files from `npm run dev` were left in `dist/`. Run `npx now-sdk clean` and build again. |

## Project structure

```
now.config.json                       # scope, scopeId and app name
now.prebuild.mjs                      # React bundle with Rollup (runs during the build)
now.dev.mjs                           # watch mode for `npm run dev`
src/fluent/ui-pages/
  incident-manager.now.ts             # defines the UI Page and its .do endpoint
src/client/
  index.html                          # entry HTML (includes the ServiceNow globals)
  main.tsx / app.tsx                  # React app: header, tabs, footer
  palomar-theme.css                   # Palomar Monitor theme (copy of palomar-dvi/frontend/src/app.css)
  app.css                             # scanner-specific styles (form, checks, history)
  services/ScannerService.ts          # SIMULATED scan + history in localStorage
  components/scanner/                 # ScanForm, ScanResults, ScanHistory, ScoreDisplay, brandAssets
  components/Incident*, services/IncidentService.ts   # original SDK template (unused)
```

To connect a real backend, replace `ScannerService.scan()` with a call to the instance (for example a Scripted REST API, using `fetch` with the `X-UserToken: window.g_ck` header).
