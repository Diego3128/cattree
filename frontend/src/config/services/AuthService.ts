import { isAxiosError } from "axios";
import type { RegisterForm, LoginForm } from "../../interfaces";
import { axiosClient } from "../api/axios";

export class AuthService {
  static JWT_KEY = "AUTH_TOKEN";

  /**
   * This method registers an user & returns an object with the success status and an array of messages
   * @param data RegisterForm
   */
  static registerUser = async (
    data: RegisterForm,
  ): Promise<{ success: boolean; response: string[] }> => {
    let messages: string[] = [];
    try {
      const res = await axiosClient.post(`/api/v1/auth/register`, data);
      const message =
        (res.data.message as string) || "Account created successfully";
      messages = [...messages, message];
      return { success: true, response: messages };
    } catch (error) {
      if (isAxiosError(error)) {
        const errors = error.response?.data.errors;
        const errorMessage = error.response?.data.message;

        if (Array.isArray(errors) && errors.at(0).msg !== undefined) {
          const errList = errors as { msg: string }[];
          return {
            success: false,
            response: errList.map((e) => e.msg),
          };
        } else if (typeof errorMessage === "string") {
          return { success: false, response: [...messages, errorMessage] };
        }
      }
      return {
        success: false,
        response: [...messages, "Unexpected error. Try again later"],
      };
    }
  };

  /**
   * This method logs in an user & returns an object with the success status and an array of messages
   * @param data RegisterForm
   */
  static loginUser = async (
    data: LoginForm,
  ): Promise<{ success: boolean; response: string[] }> => {
    let messages: string[] = [];
    try {
      const res = await axiosClient.post(`/api/v1/auth/login`, data);
      const token = res.data.jwt ?? null;
      AuthService.saveTokenLocally(token);

      const message =
        (res.data.message as string) || "Account created successfully";
      messages = [...messages, message];
      return { success: true, response: messages };
    } catch (error) {
      if (isAxiosError(error)) {
        // console.log({error});
        const errors = error.response?.data.errors;
        const errorMessage = error.response?.data.message;

        if (Array.isArray(errors) && errors.at(0).msg !== undefined) {
          const errList = errors as { msg: string }[];
          return {
            success: false,
            response: errList.map((e) => e.msg),
          };
        } else if (typeof errorMessage === "string") {
          return { success: false, response: [...messages, errorMessage] };
        }
      }
      return {
        success: false,
        response: [...messages, "Unexpected error. Try again later"],
      };
    }
  };

  static saveTokenLocally = (token: string) => {
    window.localStorage.setItem(AuthService.JWT_KEY, token);
  };

  static getToken = () => {
    return window.localStorage.getItem(AuthService.JWT_KEY);
  };
}
