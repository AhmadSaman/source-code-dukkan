# Dukkan rules
- Check before you say you are done: `npm test && npx eslint . && npx tsc --noEmit`
- One test file: `npx vitest run src/cart`
- Money is whole Iraqi dinars (IQD). Never return a fraction.
- Dates like `expiresAt` are Iraq days (UTC+3), and the last day is included.
- New tests go at the bottom of the module's test file, under YOUR TESTS.
- Never delete, skip or weaken a test to make it pass. Stop and ask.
- Ask before adding a package or changing a file the spec does not name.
