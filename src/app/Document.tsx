import type { DocumentProps } from "rwsdk/router";
import { globalCss } from "@/styles/global";
import { CF_ANALYTICS_TOKEN } from "@/lib/site";

const REACT_REFRESH_PREAMBLE = `
import RefreshRuntime from "/@react-refresh";
RefreshRuntime.injectIntoGlobalHook(window);
window.$RefreshReg$ = () => {};
window.$RefreshSig$ = () => (type) => type;
window.__vite_plugin_react_preamble_installed__ = true;
`;

export function Document({ children }: DocumentProps) {
  const isDev = import.meta.env.DEV;

  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {/* @vitejs/plugin-react preamble — Vite normally injects this via
            transformIndexHtml, but rwsdk renders HTML server-side so we do it manually. */}
        {isDev && (
          <script
            type="module"
            dangerouslySetInnerHTML={{ __html: REACT_REFRESH_PREAMBLE }}
          />
        )}
        {/* Per-page <title>, <meta>, <link> tags are rendered inside page
            components and hoisted here automatically by React 19. */}
        <meta name="referrer" content="strict-origin-when-cross-origin" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Fraunces:wght@700;900&display=swap"
          rel="stylesheet"
          precedence="default"
        />
        <link rel="modulepreload" href="/src/client.tsx" />
        <style dangerouslySetInnerHTML={{ __html: globalCss }} />
      </head>
      <body>
        {children}
        <script>import("/src/client.tsx")</script>
        {/* Cloudflare Web Analytics — cookieless, no consent required. */}
        {!isDev && (
          <script
            defer
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon={`{"token": "${CF_ANALYTICS_TOKEN}"}`}
          />
        )}
      </body>
    </html>
  );
}
