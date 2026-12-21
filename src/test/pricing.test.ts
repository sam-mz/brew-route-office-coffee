import { describe, expect, it } from "vitest";

import { deliveryFeeFor } from "@/lib/pricing";

describe("delivery fee", () => {
  it("charges ₹29 within 3 km", () => {
    expect(deliveryFeeFor(0.5)).toBe(29);
    expect(deliveryFeeFor(3)).toBe(29);
  });

  it("charges ₹49 from 3 to 6 km", () => {
    expect(deliveryFeeFor(3.1)).toBe(49);
    expect(deliveryFeeFor(6)).toBe(49);
  });

  it("charges ₹79 from 6 to 10 km", () => {
    expect(deliveryFeeFor(6.5)).toBe(79);
    expect(deliveryFeeFor(10)).toBe(79);
  });

  it("does not deliver beyond 10 km", () => {
    expect(deliveryFeeFor(10.1)).toBeNull();
  });
});
