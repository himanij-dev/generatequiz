// utils/ClientCommonApiComponent.ts
"use client";

import axios, { AxiosRequestConfig, AxiosResponse } from "axios";

interface ApiParams {
  url: string;
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  data?: any;
  headers?: Record<string, string>;
}

interface ApiResponse<T = any> {
  data?: T;
  error?: string;
  status?: number;
}

export const ClientCommonApiComponent = async <T = any>({
  url,
  method = "GET",
  data,
  headers = {},
}: ApiParams): Promise<ApiResponse<T>> => {
  try {
    const config: AxiosRequestConfig = {
      url,
      method,
      headers: {
        "Content-Type": "application/json",
        ...headers,
      },
      data,
    };

    const res: AxiosResponse<T> = await axios(config);

    return {
      data: res.data,
      status: res.status,
    };
  } catch (err: any) {
    console.error("API Error:", err);
    return {
      error: err.response?.data?.message || err.message,
      status: err.response?.status,
    };
  }
};
