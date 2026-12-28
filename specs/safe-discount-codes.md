# Spec: safe discount codes for the year-end sale

## Goal
Make discount codes safe before the sale. A customer used EID10 three times on
one order and got about 30% off. Another code stopped working on its last day.

## Context
- The code is in `src/cart/applyDiscount.ts`. Its tests are next to it.
- `applyDiscounts` takes the total, the codes, the list of discounts and today's date.
- Problems already use `DiscountError`. Keep using it.

## Behaviour
1. One order can use one code. If the customer enters two or more, even the same
   one twice, throw `DiscountError` with "You can use only one code per order".
2. Capital letters and spaces around a code do not matter: " eid10 " is EID10.
3. A code works until midnight in Iraq (UTC+3) at the end of its last day.
4. The total is never below 0. A discount bigger than the total makes it 0.
5. With no codes, the total does not change.
6. The total is a whole number of dinars. Half a dinar rounds up, as the code does today.

| Total | Codes | Time (UTC) | Result |
| --- | --- | --- | --- |
| 200,000 | EID10 | 15 Dec 12:00 | 180,000 |
| 200,000 | EID10, EID10 | 15 Dec 12:00 | error |
| 200,000 | EID10, WELCOME | 15 Dec 12:00 | error |
| 200,000 | no codes | 15 Dec 12:00 | 200,000 |
| 12,345 | EID10 | 15 Dec 12:00 | 11,111 |
| 200,000 | " eid10 " | 15 Dec 12:00 | 180,000 |
| 200,000 | EID10, last day 31 Dec | 31 Dec 20:59 | 180,000 |
| 200,000 | EID10, last day 31 Dec | 31 Dec 21:00 | error |
| 10,000 | 25,000 off, no minimum | 15 Dec 12:00 | 0 |

## Limits
- Change only `applyDiscount.ts` and `applyDiscount.test.ts`.
- Do not change what goes into `applyDiscounts`, or the `Discount` type.
- Do not add packages. Do not fix other problems you notice. Tell me about them.

## Acceptance criteria
- [ ] Every row in the table is a test.
- [ ] The existing tests pass and are not changed.

## Checks
`npm test && npx eslint . && npx tsc --noEmit`

## To confirm with Rawan
She did not say these, so I decided: one code per order, an error for two codes,
midnight in Iraq, and that an order can become free.
