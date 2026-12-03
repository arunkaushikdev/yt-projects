# TypeScript from Beginning, lesson 1: Why TypeScript?

    npm install
    node src/cart.js                      # plain JavaScript: Total: 100200, Hello undefined
    npx tsc src/cart.ts --outDir dist     # compile the fixed version
    node dist/cart.js                     # Total: 300, Hello Asha

`src/cart.broken.txt` is the typed version before the fix. Copy it over `src/cart.ts` and run
`npx tsc --noEmit src/cart.ts` to see the two errors from the video.

Challenge: call `getTotal` with only one argument. What does JavaScript print, and what does TypeScript say?
