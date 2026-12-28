// The shop's rule for gift cards, written from the rule and not from the code:
// after a purchase, the card keeps its value minus the amount used.
// The gift card code is not on main yet, so these tests wait until it arrives.
import { describe, expect, it } from "vitest";

declare global {
  interface ImportMeta {
    glob(path: string): Record<string, () => Promise<unknown>>;
  }
}

// Empty when the file does not exist.
const load = import.meta.glob("./giftCards.ts")["./giftCards.ts"];

describe.skipIf(!load)("shop rule: gift card balance", () => {
  it.each([
    { card: 50000, cart: 30000, left: 20000, toPay: 0 },
    { card: 30000, cart: 50000, left: 0, toPay: 20000 },
    { card: 30000, cart: 30000, left: 0, toPay: 0 },
  ])("card $card, cart $cart: $left left, $toPay to pay", async ({ card, cart, left, toPay }) => {
    const { redeemGiftCard } = (await load()) as {
      redeemGiftCard: (code: string, cart: number, store: unknown, today: Date) => Promise<number>;
    };
    let saved = { code: "K7P2XM9Q", balanceIqd: card, expiresAt: "2027-12-31", phone: "0750" };
    const store = {
      add: async () => {},
      find: async () => ({ ...saved }),
      update: async (updated: typeof saved) => {
        saved = { ...updated };
      },
    };

    const rest = await redeemGiftCard("K7P2XM9Q", cart, store, new Date("2026-12-28"));

    expect(rest).toBe(toPay);
    expect(saved.balanceIqd).toBe(left);
  });
});
