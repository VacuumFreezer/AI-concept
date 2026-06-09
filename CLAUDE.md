# AI-concept

An Expo / React Native app scaffolded with `npx create-expo-app`. Targets iOS, Android, and Web from a single TypeScript codebase using Expo Router's file-based routing.

## Tech Stack

- **Runtime:** Expo SDK 54 on React Native 0.81, React 19 (new architecture + React Compiler enabled)
- **Language:** TypeScript (strict), path alias `@/*` → project root
- **Routing:** [expo-router](https://docs.expo.dev/router/introduction/) v6 with typed routes; entry point is `expo-router/entry`
- **Navigation:** `@react-navigation/native` + `@react-navigation/bottom-tabs` (wrapped by expo-router)
- **UI / Animation:** `react-native-reanimated` v4, `react-native-gesture-handler`, `react-native-worklets`, `react-native-safe-area-context`, `react-native-screens`, `expo-image`, `expo-symbols`, `@expo/vector-icons`
- **Platform modules:** `expo-haptics`, `expo-splash-screen`, `expo-status-bar`, `expo-system-ui`, `expo-font`, `expo-constants`, `expo-linking`, `expo-web-browser`
- **Web:** `react-native-web` with static output
- **Lint:** ESLint 9 + `eslint-config-expo`

## Project Structure

```
AI-concept/
├── app/                    # expo-router routes (file-based)
│   ├── _layout.tsx         # Root stack layout
│   ├── modal.tsx           # Modal route
│   └── (tabs)/             # Tab group
│       ├── _layout.tsx     # Tab bar layout
│       ├── index.tsx       # Home tab
│       └── explore.tsx     # Explore tab
├── components/             # Reusable components
│   ├── themed-text.tsx
│   ├── themed-view.tsx
│   ├── parallax-scroll-view.tsx
│   ├── haptic-tab.tsx
│   ├── hello-wave.tsx
│   ├── external-link.tsx
│   └── ui/                 # Low-level UI primitives
│       ├── collapsible.tsx
│       ├── icon-symbol.tsx
│       └── icon-symbol.ios.tsx   # iOS-specific variant
├── hooks/                  # Custom hooks
│   ├── use-color-scheme.ts
│   ├── use-color-scheme.web.ts   # Web-specific variant
│   └── use-theme-color.ts
├── constants/
│   └── theme.ts            # Colors, fonts, theme tokens
├── assets/
│   └── images/             # Icons, splash, favicon
├── scripts/
│   └── reset-project.js    # Resets app/ to a blank starter
├── app.json                # Expo config (plugins, icons, scheme: "aiconcept")
├── tsconfig.json
├── eslint.config.js
└── package.json
```

### Conventions

- **File naming:** kebab-case for components, hooks, and routes.
- **Platform-specific files:** `.ios.tsx` / `.web.ts` suffixes are resolved automatically by Metro (see [components/ui/icon-symbol.ios.tsx](components/ui/icon-symbol.ios.tsx), [hooks/use-color-scheme.web.ts](hooks/use-color-scheme.web.ts)).
- **Theming:** Use `ThemedText` / `ThemedView` and the `useThemeColor` hook; color tokens live in [constants/theme.ts](constants/theme.ts). `userInterfaceStyle` is `automatic` (follows system light/dark).
- **Routes:** Add a file under [app/](app/) to create a route. Groups in parentheses (e.g. `(tabs)`) do not affect the URL. Typed routes are enabled, so `router.push` is type-checked.

## Commands

| Command | Description |
| --- | --- |
| `npm start` | Start the Expo dev server |
| `npm run ios` | Open in the iOS simulator |
| `npm run android` | Open in an Android emulator |
| `npm run web` | Run the web build |
| `npm run lint` | Run ESLint |
| `npm run reset-project` | Move the starter `app/` to `app-example/` and create a blank `app/` |


## ⛔ Prohibited Actions (Important)

### Cost Control
- Do NOT install any paid third-party services or SDKs
- Do NOT call any external APIs (all data must be offline in P0)
- Do NOT integrate Claude API, OpenAI API, or any LLM API
  unless I explicitly request it
- Do NOT use Firebase, Supabase, AWS, or any cloud services
- Before adding any new npm dependency, tell me the package name
  and its purpose first, and wait for my confirmation before installing

### Security
- Do NOT hardcode any API keys or secrets in the code
- Do NOT add any analytics or tracking SDKs
- Do NOT introduce any features that require network permissions (P0)
- Do NOT generate .env files or environment variable configs
  unless I request it

### Preventing Over-Engineering
- Do NOT build user authentication systems


## Development Workflow
- Before modifying any existing file, explain what you plan to change
  and why
- Work on one function at a time, confirm it works before moving
  to the next
- If any requirement is unclear, ask me first instead of making
  assumptions
- After adding new pages or components, list all files that were
  created or modified
- If a new dependency is needed, list the package name and
  justification before installing

## Progress Tracking
- Read PROGRESS.md and CHANGELOG.md at the start of every session
- After completing EACH user request (not each session),
  append a new entry to CHANGELOG.md using this format:

  ## [sequential number] — [timestamp]
  **Request:** [exactly what the user asked, in their original language]
  **Actions taken:**
  - [each specific action, one per line]
  **Files changed:**
  - NEW: [filepath] — [brief description]
  - MODIFIED: [filepath] — [what changed]
  - DELETED: [filepath] — [reason]
  **Dependencies added:** [package name or "None"]
  **Result:** [success / partial / failed + explanation]
  **Open issues:** [any problems or follow-ups, or "None"]

- If a request involves no code changes (e.g. answering a question
  or clarifying requirements), still log it with
  Result: "Discussion only, no code changes"
- NEVER skip a changelog entry. Every request gets logged,
  no exceptions.
- Update PROGRESS.md only when a task status changes. Only label it completed when the user say so.
  (not started → in progress, in progress → completed)


## Special requirements
- You should always make sure the mathematical expression is shown correctly using Latex.
- At the end of the output of each session, say 'Still following CLAUDE.md'