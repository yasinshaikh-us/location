import { beforeEach, describe, it, expect, vi } from "vitest";

const mockSignOut = vi.fn();
vi.mock("@/lib/supabase-server", () => ({
  createServerSupabaseClient: () => ({
    auth: { signOut: mockSignOut },
  }),
}));

import { POST } from "./route";

describe("POST /api/auth/logout", () => {
  beforeEach(() => mockSignOut.mockReset());

  it("signs the user out via Supabase and returns ok", async () => {
    mockSignOut.mockResolvedValue({ error: null });

    const res = await POST();

    expect(mockSignOut).toHaveBeenCalledTimes(1);
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body).toEqual({ ok: true });
  });

  it("falls back to a local sign-out when the global one fails", async () => {
    mockSignOut
      .mockResolvedValueOnce({ error: new Error("unreachable") })
      .mockResolvedValueOnce({ error: null });

    const res = await POST();

    expect(mockSignOut).toHaveBeenLastCalledWith({ scope: "local" });
    expect(res.status).toBe(200);
  });
});
