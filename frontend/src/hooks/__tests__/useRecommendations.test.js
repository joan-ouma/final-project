import { renderHook, act } from "@testing-library/react";
import { useRecommendations } from "../useRecommendations";

vi.mock("../../services/api", () => ({
  fetchRecommendations: vi.fn()
}));

const { fetchRecommendations } = await import("../../services/api");

describe("useRecommendations", () => {
  it("stores API response", async () => {
    fetchRecommendations.mockResolvedValue({ recommendations: [{ id: "1" }] });
    const { result } = renderHook(() => useRecommendations());

    await act(async () => {
      await result.current.requestRecommendations({ householdSize: 1 });
    });

    expect(result.current.data.recommendations).toHaveLength(1);
    expect(result.current.error).toBeNull();
  });

  it("captures failure message", async () => {
    fetchRecommendations.mockRejectedValue(new Error("Network"));
    const { result } = renderHook(() => useRecommendations());

    await act(async () => {
      await result.current.requestRecommendations({ householdSize: 1 });
    });

    expect(result.current.error).toBe("Network");
  });
});
