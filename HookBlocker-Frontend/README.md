# Hook Blocker — React Frontend

Frontend-only conversion of the 33 frames in the supplied HookBlocker Figma archive.
The UI uses the original layer geometry, text, logos, color palette, gradients and local fonts.

## التشغيل | Getting started

1. Extract the ZIP and open the **HookBlocker-Frontend** folder in VS Code.
2. Install Node.js 20.19+ or 22.12+ (Node.js 22 recommended).
3. Open the terminal in the folder:
   ```bash
   npm install
   npm run dev
   ```
4. Open the local URL shown in the terminal (usually http://localhost:5173).
5. Select Employee, Security Team or Manager and click Sign in to explore the chosen workspace.

## Source structure

- `src/pages/`: 33 separate JSX page files, each with its own editable design tree and screen component.
- `src/components/DesignScreen.jsx`: shared layer, text, form, button and modal components.
- `src/App.jsx`: frontend-only navigation and demonstration interactions.
- `src/routes.jsx`: route definitions.
- `src/styles.css`: global UI and responsive behavior.
- `public/`: original logo images, DM Sans and Manrope fonts, and their licenses.
- `/#/screens`: complete route index for reviewing every Figma frame individually.

## Build

```bash
npm run build
npm run preview
```

## Scope and limitations

- React + JavaScript + CSS + React Router; no backend, database, live integrations, actual authentication, or email sending.
- The supplied frames are desktop mockups. The login adapts to narrow screens; desktop dashboards scale and can scroll horizontally on narrow devices. Forms scroll within their dialogs.
- Screen content uses the supplied design geometry rather than a fully reflowing layout, to preserve the visual design. Font weights 500/600 use the included regular/bold variants. Some gradient/blur effects are approximate.
- Sign-in is a demonstration; never enter real credentials. Form saves add simple local in-memory preview records (reset on reload). Data in the source screenshots is not fetched from a server. Some controls without a matching Figma state display an explanatory preview instead of performing a live action. Native input, select, checkbox, modal, role navigation and local CSV preview are implemented.
- The project is ready for local frontend development, not production authentication or a live security service.
