import { AxiosError, isAxiosError } from "axios";
import { axiosClient } from "./axios";
import type { HandleData, User } from "../../interfaces";

export class CattreApi {
  /**
   * This method gets the authenticated user
   */
  static getUser = async (): Promise<User> => {
    try {
      const { data } = await axiosClient.get(`/api/v1/user`);
      // console.log({data});
      //todo: check user type
      return data.user as User;
    } catch (error) {
      if (isAxiosError(error)) {
        console.log({ error });
        throw new Error(
          error.response?.data.message ??
            "Un expected error while fetching the user",
        );
      }
      throw new Error("Un expected error while fetching the user");
    }
  };

  static getUserByHandle = async (
    handle: string,
  ): Promise<HandleData | null> => {
    try {
      const { data } = await axiosClient.get(`/api/v1/user-profile/${handle}`);
      // console.log({ data });
      return data.user as HandleData;
    } catch (error) {
      if (isAxiosError(error)) {
        if (error.response?.status === 404) {
          return null;
        }
      }
      throw new Error("Error trying to fetch the user");
    }
  };

  static updateUserProfile = async (info: User): Promise<User> => {
    console.log({ info });
    try {
      const { data } = await axiosClient.patch(`/api/v1/user`, info);
      //todo: check user type
      return data.user as User;
    } catch (error) {
      if (isAxiosError(error)) {
        // console.log({ error });

        let firstError = ``;
        if (
          typeof error.response?.data?.errors !== "undefined" &&
          Array.isArray(error.response?.data?.errors)
        ) {
          firstError = `${error.response?.data?.errors?.at(0)?.msg ?? ""}`;
        }

        let errorString = "";
        if (typeof error.response?.data?.message === "string") {
          errorString = error.response?.data?.message;
        }

        if (typeof firstError === "string") {
          errorString += ` ${firstError}`;
        }
        if (!errorString) {
          errorString = "Unexpected error while updating user profile";
        }

        throw new Error(errorString);
        // return { success: false, message: err.message };
      }
      throw new Error("Un expected error while updating user profile");
      // return {
      //   success: false,
      //   message: "Un expected error while updating user profile",
      // };
    }
  };

  static uploadImage = async (file: File) => {
    try {
      const formData = new FormData();
      formData.append("image", file);
      const { data }: { data: { message: string; link: string } } =
        await axiosClient.post("/api/v1/user/image", formData);
      return data;
    } catch (error) {
      if (isAxiosError(error)) {
        throw new Error(
          error.response?.data.message ??
            "Un expected error while uploading the user image",
        );
      }
      throw new Error("Un expected error while uploading the user image");
    }
  };

  static checkHandleAvailability = async (
    handle: string,
  ): Promise<{ message: string; available: boolean }> => {
    try {
      const { data } = await axiosClient.post(
        `/api/v1/check-handle-availability`,
        { handle: handle },
      );
      if (typeof data.available !== "undefined") {
        return data as { message: string; available: boolean };
      }
      throw new Error("Error checking handle availability");
    } catch (error) {
      if (error instanceof AxiosError) {
        if (typeof error.response?.data.available !== "undefined") {
          return error.response?.data as {
            message: string;
            available: boolean;
          };
        }
      }
      throw new Error("Error checking handle availability");
    }
  };
}
