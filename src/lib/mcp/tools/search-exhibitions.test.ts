import { beforeEach, describe, expect, it, vi } from "vitest";

const { publicClient } = vi.hoisted(() => ({ publicClient: { from: vi.fn() } }));
vi.mock("../supabase", () => ({ supabaseAnon: () => publicClient }));
import searchExhibitions from "./search-exhibitions";

describe("public exhibition search", () => {
  beforeEach(() => vi.clearAllMocks());

  it("groups exhibition results with museum details without requiring a foreign-key join", async () => {
    const exhibitionSelect = vi.fn().mockReturnValue({
      limit: () => Promise.resolve({ data: [{ exhibition_id: "show-1", museum_id: "museum-1", exhibition_name: "Painting", start_date: "2026-01-01", end_date: "2026-12-31", official_url: null, short_description: "Paintings" }], error: null }),
    });
    const museumIds = vi.fn().mockResolvedValue({ data: [{ museum_id: "museum-1", name: "Public Museum", city: "Chicago", country: "United States" }], error: null });
    publicClient.from.mockImplementation((table: string) => table === "exhibitions"
      ? { select: exhibitionSelect }
      : { select: () => ({ in: museumIds }) });

    const result = await searchExhibitions.handler({ query: undefined, museum_id: undefined, on_date: undefined, limit: undefined }, {} as Parameters<typeof searchExhibitions.handler>[1]);
    expect(exhibitionSelect).toHaveBeenCalledWith("exhibition_id, museum_id, exhibition_name, start_date, end_date, official_url, short_description");
    expect(museumIds).toHaveBeenCalledWith("museum_id", ["museum-1"]);
    expect(result.structuredContent).toMatchObject({ exhibitions: [{ exhibition_id: "show-1", museum_name: "Public Museum", city: "Chicago" }] });
  });

  it("returns an empty result without querying museums when no exhibitions match", async () => {
    publicClient.from.mockReturnValue({ select: () => ({ limit: () => Promise.resolve({ data: [], error: null }) }) });
    const result = await searchExhibitions.handler({ query: undefined, museum_id: undefined, on_date: undefined, limit: undefined }, {} as Parameters<typeof searchExhibitions.handler>[1]);
    expect(result.structuredContent).toEqual({ exhibitions: [] });
    expect(publicClient.from).toHaveBeenCalledTimes(1);
  });
});