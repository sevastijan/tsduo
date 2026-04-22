import type { Lesson } from "@/lib/curriculum/types";

export const L15: Lesson = {
  id: "ts-junior-L15",
  track: "typescript",
  level: "junior",
  order: 15,
  title: "Boss Junior: moduł cart",
  isBoss: true,
  theory: `Pora na boss. Dostajesz szkielet modułu "cart" — dopisz brakujące adnotacje i typy tak, żeby całość się kompilowała w trybie strict. Użyjesz wszystkiego z sekcji Junior: typy prymitywne, tablice, obiekty, unie, narrowing.`,
  exercises: [
    {
      id: "ts-L15-E1",
      kind: "fix-error",
      prompt: "Dodaj adnotacje typów, żeby to się kompilowało",
      brokenCode: `function formatPrice(amount, currency) {
  return amount.toFixed(2) + ' ' + currency.toUpperCase();
}

formatPrice(9.99, 'usd');`,
      hint: "amount to number, currency to string",
    },
    {
      id: "ts-L15-E2",
      kind: "code-challenge",
      prompt: "Zaimplementuj typ `CartItem` i funkcję `total(items)` zwracającą sumę",
      starterCode: `// TODO: zdefiniuj typ CartItem z polami: id (string), price (number), qty (number)
type CartItem = unknown;

export function total(items: CartItem[]): number {
  // TODO
  return 0;
}`,
      testCode: `const items: CartItem[] = [
  { id: 'a', price: 10, qty: 2 },
  { id: 'b', price: 5, qty: 1 },
];
const expected: 25 = total(items) as 25;`,
    },
    {
      id: "ts-L15-E3",
      kind: "fix-error",
      prompt: "Napraw narrowing — obsłuż oba warianty union",
      brokenCode: `type Status = { kind: 'loading' } | { kind: 'ready'; total: number };

function render(s: Status): string {
  return 'Total: ' + s.total;
}`,
      hint: "Użyj discriminated union i narrowing po 'kind'",
    },
    {
      id: "ts-L15-E4",
      kind: "type-challenge",
      prompt: "Zdefiniuj typ `DiscountedItem<T>` który dodaje pole `discountedPrice: number`",
      starterCode: `type DiscountedItem<T> = unknown;

type _Test = DiscountedItem<{ id: string; price: number }>;`,
      testCode: `type Expected = { id: string; price: number; discountedPrice: number };
type _Eq<A, B> = (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false;
type _ = _Eq<_Test, Expected> extends true ? true : never;`,
    },
    {
      id: "ts-L15-E5",
      kind: "multiple-choice",
      prompt: "W `items: readonly CartItem[]`, co się stanie przy `items.push(x)`?",
      options: [
        "OK — readonly dotyczy tylko przypisania",
        "Error — readonly blokuje push",
        "Warning",
        "Dopuszczalne w strict: false",
      ],
      answerIndex: 1,
    },
  ],
};
