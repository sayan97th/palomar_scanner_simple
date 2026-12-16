# Prepare a simple upload for ServiceNow: done ✅

I uploaded **Palomar Scanner Simple** (React 19 + TypeScript UI Page with the Palomar Monitor theme) to our ServiceNow developer instance using the **ServiceNow SDK (`now-sdk` 4.15)**.

## Where it is

| Item | Value |
|---|---|
| **App URL** | https://dev520494.service-now.com/x_2352902_palscan_palomar_scanner_simple.do |
| Instance | https://dev520494.service-now.com |
| App name | Palomar Scanner Simple |
| Scope | `x_2352902_palscan` |

You need to be signed in to the instance to open the page. The app also appears under **System Applications → My Company Applications** (or in Studio).

> **Note:** the PDI goes to sleep after a few days without use. If the page doesn't load, wake it up from https://developer.servicenow.com first.

## 1. Install the ServiceNow SDK

Requirements: Node.js 20 or later, plus an instance user with the `admin` role.

```bash
node -v && npm -v

# The SDK is a devDependency of the project (@servicenow/sdk 4.15.0)
cd palomar-scanner
npm install

# Optional: install the CLI globally
npm install -g @servicenow/sdk
```

## 2. Register the instance credentials (one time only)

The credentials are stored encrypted on your machine, never in the repo:

```bash
npx now-sdk auth --add https://dev520494.service-now.com --type basic --alias dev
# it prompts for the username and password

npx now-sdk auth --list        # list saved credentials
npx now-sdk auth --use dev     # make "dev" the default credential
```

## 3. Build and upload the project

**`npm run deploy` is the command that uploads the project to ServiceNow.** It runs `now-sdk install`, which takes the build output in `dist/`, sends it to the instance using the default credential from step 2, and installs or updates the app in the `x_2352902_palscan` scope. Run `npm run build` first so the upload has the latest changes.

```bash
npx now-sdk clean      # clears dist/
npm run build          # = npx now-sdk build
npm run deploy         # = npx now-sdk install

# or naming the credential and opening the browser when it finishes:
npx now-sdk install --auth dev --open-browser
```

Other useful commands:

```bash
npx now-sdk install --info        # show the result of the last install
npx now-sdk install --reinstall   # uninstall and reinstall the app
npm run dev                       # local development with hot reload
```

