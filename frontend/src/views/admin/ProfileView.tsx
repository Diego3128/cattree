import { useForm, type SubmitHandler } from "react-hook-form";
import FormErrorLabel from "../shared/components/FormErrorLabel";
import type { User, UserProfileForm } from "../../interfaces";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CattreApi } from "../../config/api/CattreApi";
import { toast } from "react-toastify";
import type { ChangeEvent } from "react";

export default function ProfileView() {
  const queryclient = useQueryClient();

  const data: User = queryclient.getQueryData(["get-auth-user"])!;

  const updateProfileMutation = useMutation({
    mutationFn: CattreApi.updateUserProfile,
    onError: (err) => {
      toast.error(err.message ?? "Error updating the profile");
    },
    onSuccess: () => {
      // console.log({ data });
      toast.success("Profile updated successfully");
      //delete cache data and refetch
      // console.log("invalidate queries");
      queryclient.invalidateQueries({ queryKey: ["get-auth-user"] });
    },
  });

  const updateImageMutation = useMutation({
    mutationFn: CattreApi.uploadImage,
    onError: (err) => {
      const message =
        err.message ?? "The image could no be uploaded to the server";
      toast.error(message);
    },
    onSuccess: (data) => {
      const message = data.message ?? "The image was updated";
      toast.info(message);
      // queryclient.invalidateQueries({ queryKey: ["get-auth-user"] });
      //optimistic updates
      queryclient.setQueryData(["get-auth-user"], (prevData: User) => {
        // console.log({ prevData });
        return { ...prevData, image: data.link };
      });
    },
  });

  const onImageChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.item(0);
    // console.log(file);
    if (!file) return;
    if (file.type.split("/").at(0) !== "image") {
      toast.error("The file should be an image");
      return;
    }
    toast("Uploading new image...", { autoClose: 1000 });
    await updateImageMutation.mutateAsync(file);
  };

  const initalValues: UserProfileForm = {
    name: data.name,
    handle: data.handle ?? "",
    description: data.description ?? "",
  };

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: initalValues });

  const handleUserProfileForm: SubmitHandler<UserProfileForm> = async (
    formData,
  ) => {
    //create user object with new values for handle & description taken from the form
    const userObject: User = {
      ...data,
      description: formData.description,
      handle: formData.handle,
      name: formData.name,
    };

    await updateProfileMutation.mutateAsync(userObject);
  };

  return (
    <div className="max-w-2xl rounded-2xl bg-white px-8 pb-8 border border-purple-100">
      <div className="mb-10 text-center bg-purple-400 block mx-auto max-w-80 text-white pt-2 rounded-br-xl rounded-bl-xl">
        <h1 className="text-3xl font-extrabold">Profile</h1>
        <p className="mt-4 text-sm text-gray-600 font-medium rounded-tr-lg rounded-tl-lg bg-white w-10/12 mx-auto p-2 pb-0">
          Edit your information
        </p>
      </div>

      <form noValidate onSubmit={handleSubmit(handleUserProfileForm)}>
        <div className="grid gap-4 sm:gap-8">
          <div className="space-y-1">
            <label
              htmlFor="name"
              className="block text-xs font-semibold uppercase tracking-wider text-gray-600"
            >
              Name
            </label>
            <input
              spellCheck={false}
              type="text"
              id="name"
              required
              placeholder="John Doe"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 placeholder-slate-400 outline-none transition-all focus:border-purple-400 focus:bg-white"
              {...register("name", {
                required: "The name is required",
                maxLength: {
                  value: 30,
                  message: "The name must be less or equal to 30 characters",
                },
              })}
            />
            {errors.name?.message && (
              <FormErrorLabel>{errors.name?.message}</FormErrorLabel>
            )}
          </div>

          <div className="space-y-1">
            <label
              htmlFor="handle"
              className="block text-xs font-semibold uppercase tracking-wider text-gray-600"
            >
              Handle
            </label>
            <input
              spellCheck={false}
              type="text"
              id="handle"
              required
              placeholder="JohnDoe"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 placeholder-slate-400 outline-none transition-all focus:border-purple-400 focus:bg-white"
              {...register("handle", {
                required: "The handle is required",
                maxLength: {
                  value: 30,
                  message: "The handle must be less or equal to 30 characters",
                },
              })}
            />
            {errors.handle?.message && (
              <FormErrorLabel>{errors.handle?.message}</FormErrorLabel>
            )}
          </div>

          <div className="space-y-1">
            <label
              htmlFor="description"
              className="block text-xs font-semibold uppercase tracking-wider text-gray-600"
            >
              Description
            </label>
            <textarea
              spellCheck={false}
              id="description"
              required
              className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 placeholder-slate-400 outline-none transition-all focus:border-purple-400 focus:bg-white min-h-44 max-h-44"
              {...register("description", {
                required: "The description is required",
                maxLength: {
                  value: 300,
                  message:
                    "The description must be less or equal to 300 characters",
                },
              })}
            />
            {errors.description?.message && (
              <FormErrorLabel>{errors.description?.message}</FormErrorLabel>
            )}
          </div>

          <div className="space-y-1">
            <label
              htmlFor="image"
              className="block text-xs font-semibold uppercase tracking-wider text-gray-600"
            >
              Handle
            </label>
            <input
              type="file"
              id="image"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 placeholder-slate-400 outline-none transition-all focus:border-purple-400 focus:bg-white"
              onChange={onImageChange}
            />
          </div>
        </div>

        <button
          disabled={isSubmitting}
          type="submit"
          className="w-full max-w-sm mx-auto block mt-10 rounded-xl  py-3 text-sm font-semibold  transition-all hover:opacity-90 active:scale-[0.99] bg-purple-400 text-white uppercase"
        >
          Save
        </button>
      </form>
    </div>
  );
}
