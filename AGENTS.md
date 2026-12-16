# Architecture

- Keep the Vite SPA entry compatible with the preview's document shell; the SPA flag prevents duplicate document markup on Vercel.
- Deduplicate React and TanStack Router packages so preview server and client share router context.
- Keep reusable motion behavior in components/motion and lazy WebGL scenes in components/three; disable expensive motion on mobile and reduced-motion devices.
- Keep portfolio baseline projects available offline and merge additional database projects by normalized URL so the showcase remains available when data is empty.
- Use wall-clock elapsed time for counters rather than mixing animation-frame timestamps with performance clocks, to avoid negative values in instrumented browsers.
- Run assistant inference in Lovable Cloud and invoke it from the browser; Vercel must not need the managed AI key.
- Keep the Vercel deployment a Vite SPA with deep-link fallback and verify its actual static output before release.
- Serve globe textures from public/textures, not third-party CDNs, so the Vercel site never depends on an external image host.
