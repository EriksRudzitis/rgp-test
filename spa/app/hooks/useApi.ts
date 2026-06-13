import axios from "axios";
import type { AxiosRequestConfig } from "axios";
import { routes } from "~/config/config";
import { useEffect, useState } from "react";

interface InvalidRequestResponse {
  status_code: number;
  message: string;
}

interface RequestProps {
  url: string;
  data?: unknown;
  method?: RequestMethod;
  enableOnMount?: boolean;
  disableOnMount?: boolean;
  baseUrl?: string;
}

interface UseApiProps<T> {
  request: RequestProps;
  onSuccess?: (response: T, passToSuccess?: unknown) => void | Promise<unknown>;
  onError?: (response: ApiErrorResponse) => void;
  enabled?: boolean;
}

interface ErrorProps {
  [key: string]: string[] | string;
}

interface ApiErrorResponse {
  code?: number;
  error?: string;
}

type RequestMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

function useApi<T>({
  request,
  onSuccess,
  onError,
  enabled = true,
}: UseApiProps<T>) {
  const method = request?.method || "GET";

  const [receivedData, setReceivedData] = useState<T | undefined>(undefined);
  const [isLoading, setIsLoading] = useState<boolean>(
    enabled ? method === "GET" && !request?.disableOnMount : false,
  );
  const [isSuccess, setIsSuccess] = useState<boolean>(false);
  const [isError, setIsError] = useState<boolean>(false);

  const enableOnMount = request?.enableOnMount;
  const disableOnMount = request?.disableOnMount;

  const refetch = (data?: unknown) => {
    actualCall(request.url, data ?? request?.data, method, {});
  };

  const parsedError = (response: InvalidRequestResponse) => ({
    status: response.status_code,
    message: response.message,
  });

  const appendData = (
    data?: unknown,
    urlParams?: Record<string, string>,
    passToSuccess?: unknown,
  ) => {
    let url = request.url;

    if (urlParams) {
      Object.entries(urlParams).forEach(([key, value]) => {
        url = url.replace(":" + key, value);
      });
    }

    return actualCall(url, data, request?.method, passToSuccess);
  };

  const actualCall = async (
    url: string,
    data: unknown = {},
    method: RequestMethod = "GET",
    passToSuccess: unknown = {},
  ): Promise<T | undefined> => {
    if (!enabled) return;

    setIsLoading(true);

    const requestConfig: AxiosRequestConfig = {
      url,
      method,
      baseURL: routes.api.baseUrl,
      responseType: "json",
      headers: {
        "Content-Type": "application/json",
      },
    };

    if (method === "GET") {
      requestConfig.params = data;
    } else {
      requestConfig.data = data;
    }

    try {
      const response = await axios.request(requestConfig);

      const responseContent = response.data as T;

      if (
        responseContent &&
        (responseContent as unknown as InvalidRequestResponse).status_code > 299
      ) {
        throw parsedError(responseContent as unknown as InvalidRequestResponse);
      }

      setReceivedData(responseContent);
      setIsSuccess(true);

      await onSuccess?.(responseContent, passToSuccess);

      setIsLoading(false);

      return responseContent;
    } catch (e: unknown) {
      const response = (e as { response?: { data?: ApiErrorResponse } })
        .response;

      setIsError(true);
      setIsLoading(false);

      const actualError: ErrorProps =
        typeof response === "object" && response?.data
          ? (response.data as ErrorProps)
          : (e as ErrorProps);

      console.error(actualError);

      onError?.(actualError);
    }
  };

  useEffect(() => {
    if (!disableOnMount && (enableOnMount || method === "GET")) {
      actualCall(request.url, request?.data, request?.method, {});
    }
  }, [enabled, disableOnMount, enableOnMount, request.url]); // eslint-disable-line react-hooks/exhaustive-deps

  return {
    data: receivedData,
    isLoading,
    isSuccess,
    refetch,
    isError,
    appendData,
  };
}

export default useApi;
