# Project architecture

- Use TanStack Start and file-based TanStack Router for the web storefront; this is the supported application stack.
- Keep the demonstration product catalog and cart calculations in a client-safe module separate from route presentation so they can be tested without rendering the page.
- Run product recommendations through the AI Gateway SDK in a server-only module, using semantic embeddings and mapping results to the shared catalog; this prevents invented products and keeps credentials out of the browser.
