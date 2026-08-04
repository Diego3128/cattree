import { createContext } from "react";
import type { User } from "../interfaces";

interface AuthContextType {
  user: User | null | undefined;
  isLoading: boolean;
  isError: boolean;
}

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined,
);