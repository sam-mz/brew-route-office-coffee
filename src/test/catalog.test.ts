import { describe, expect, it } from "vitest";

import { findItem } from "@/lib/catalog";

describe("menu prices set by the owner (taka)", () => {
  it.each([
    ["iced-latte", 160],
    ["latte", 120],
    ["cold-brew", 90],
    ["samosa", 30],
    ["chicken-club", 130],
    ["filter-coffee", 50],
    ["masala-chai", 25],
    ["green-tea", 20],
  ])("%s costs ৳%d", (id, price) => {
    expect(findItem(id)?.price).toBe(price);
  });
});
