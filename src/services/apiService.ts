import axios from "axios";

export const API_BASE_URL = import.meta.env.VITE_API_URL;

export interface CalculationRequest {
  probabilityA: number;
  probabilityB: number;
  functionName: string;
}

export interface CalculationResponse {
  result: number;
  functionName: string;
  date: string;
}

export const callCalculationApi = async (payload: CalculationRequest) => {
  try {
    console.log("Calling API:", API_BASE_URL, payload);
    const response = await axios.post(API_BASE_URL, 
      payload
    );
    console.log("API response:", response);

    return response;
  } catch (error: any) {
    console.error("API call error:", error);
    if (error.response) return error.response;
    return { status: 0, data: { message: error.message } };
  }
};
