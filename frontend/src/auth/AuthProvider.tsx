import { useQuery } from "@tanstack/react-query";
import { AuthContext } from "./AuthContext";

import type { ReactNode } from "react";
import { CattreApi } from "../config/api/CattreApi";

interface Props {
  children: ReactNode;
}

export default function AuthProvider({ children }: Props) {

  const {
    data,
    isLoading,
    isError
  } = useQuery({
    queryKey: ["get-auth-user"],
    queryFn: CattreApi.getUser,
    retry: false,
    refetchOnWindowFocus: false,
  });


  console.log({isError, isLoading, data});

  return (
    <AuthContext.Provider
      value={{
        user: data ?? null,
        isLoading,
        isError
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}