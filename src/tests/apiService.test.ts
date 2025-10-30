import { describe, it, expect, vi } from "vitest";
import axios from "axios";
import { callCalculationApi } from "../services/apiService";

import type { Mocked } from "vitest";

// Use Vitest's built-in mock
vi.mock("axios");

// Type helper for mocked Axios
const mockedAxios = axios as Mocked<typeof axios>;

describe("API Service", () => {
  it("handles 200 success", async () => {
    mockedAxios.post = vi.fn().mockResolvedValueOnce({ status: 200, data: { result: 0.25 } });
    const response = await callCalculationApi({ probabilityA: 0.5, probabilityB: 0.5, functionName: "CombinedWith" });
    expect(response.status).toBe(200);
    expect(response.data.result).toBe(0.25);
  });

  it("handles 400 error", async () => {
    mockedAxios.post = vi.fn().mockRejectedValueOnce({ response: { status: 400 } });
    const response = await callCalculationApi({ probabilityA: 0, probabilityB: 0, functionName: "CombinedWith" });
    expect(response.status).toBe(400);
  });

  it("handles 500 error", async () => {
    mockedAxios.post = vi.fn().mockRejectedValueOnce({ response: { status: 500 } });
    const response = await callCalculationApi({ probabilityA: 0.1, probabilityB: 0.2, functionName: "Either" });
    expect(response.status).toBe(500);
  });
});
