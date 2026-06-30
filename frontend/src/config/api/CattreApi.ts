import { isAxiosError } from "axios";
import { axiosClient } from "./axios";
import type { User, UserProfileForm } from "../../interfaces";
import { data } from "react-router-dom";

export class CattreApi {
  /**
   * This method logs in an user & returns an object with the success status and an array of messages
   * @param data RegisterForm
   */
  static getUser = async (): Promise<User> => {
    try {
      const { data } = await axiosClient.get(`/api/v1/user`);
      // console.log({data});
      //todo: check user type
      return data.user as User;
    } catch (error) {
      if (isAxiosError(error)) {
        // console.log({error});
        throw new Error(
          error.response?.data.message ??
            "Un expected error while fetching the user",
        );
      }
      throw new Error("Un expected error while fetching the user");
    }
  };

  static updateUserProfile = async (info: UserProfileForm): Promise<User> => {
    try {
      const { data } = await axiosClient.patch(`/api/v1/user`, info);
      //todo: check user type
      return data.user as User;
    } catch (error) {
      if (isAxiosError(error)) {
        // console.log({ error });
        throw new Error(
          error.response?.data.message ??
            "Un expected error while updating user profile",
        );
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
      const {data} : {data: {message: string, link: string}} =  await axiosClient.post("/api/v1/user/image", formData);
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
}
