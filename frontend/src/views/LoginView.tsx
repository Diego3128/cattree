import { useForm, type SubmitHandler } from "react-hook-form";
import type { LoginForm } from "../interfaces";
import FormErrorLabel from "./shared/components/FormErrorLabel";
import { toast } from "react-toastify";
import { AuthService } from "../config/services/AuthService";
import { useLocation } from "react-router-dom";
import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";

export default function LoginView() {
  // console.log("re-rendered");
  const [navigating, setNavigating] = useState(false);

  const { state } = useLocation();

  const initalValues: LoginForm = {
    email: state?.email ?? "",
    password: "",
  };

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({ defaultValues: initalValues });

  // console.log({errors});
  // console.log({touchedFields});

  const queryClient = useQueryClient();

  const onSubmit: SubmitHandler<LoginForm> = async (data) => {
    const { response, success } = await AuthService.loginUser(data);
    if (success) {
      response.map((m) => toast.info(m));
      //when invalidating the query the AuthLayout will be re-rendered and will redirect to /admin
      setNavigating(true);
      await queryClient.invalidateQueries({
        queryKey: ["get-auth-user"],
      });

    } else response.map((m) => toast.error(m));
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-2xl rounded-2xl bg-white px-8 pb-8 border border-purple-100">
        <div className="mb-10 text-center bg-purple-400 block mx-auto max-w-80 text-white pt-2 rounded-br-xl rounded-bl-xl">
          <h1 className="text-3xl font-extrabold">Log In</h1>
          <p className="mt-4 text-sm text-gray-600 font-medium rounded-tr-lg rounded-tl-lg bg-white w-10/12 mx-auto p-2 pb-0">
            Enter your credentials
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="grid sm:grid-cols-2 gap-4 sm:gap-8">
            <div className="space-y-1">
              <label
                htmlFor="email"
                className="block text-xs font-semibold uppercase tracking-wider text-gray-600"
              >
                Email Address
              </label>
              <input
                {...register("email", {
                  required: "The email is required",
                  pattern: {
                    value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                    message: "The email is not valid",
                  },
                })}
                type="email"
                id="email"
                required
                placeholder="you@example.com"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 placeholder-slate-400 outline-none transition-all focus:border-purple-400 focus:bg-white"
              />
              {errors.email?.message && (
                <FormErrorLabel>{errors.email?.message}</FormErrorLabel>
              )}
            </div>

            <div className="space-y-1">
              <label
                htmlFor="password"
                className="block text-xs font-semibold uppercase tracking-wider text-gray-600"
              >
                Password
              </label>
              <input
                {...register("password", {
                  required: "The password is required",
                  maxLength: {
                    value: 30,
                    message:
                      "The password must be less or equal to 30 characters",
                  },
                  minLength: {
                    value: 6,
                    message: "The password must at less 6 characters long",
                  },
                })}
                type="password"
                id="password"
                required
                placeholder="••••••••"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 placeholder-slate-400 outline-none transition-all focus:border-purple-400 focus:bg-white"
              />
              {errors.password?.message && (
                <FormErrorLabel>{errors.password?.message}</FormErrorLabel>
              )}
            </div>
          </div>

          <button
            disabled={isSubmitting || navigating}
            type="submit"
            className="w-full max-w-sm mx-auto block mt-10 rounded-xl  py-3 text-sm font-semibold  transition-all hover:opacity-90 active:scale-[0.99] bg-purple-400 text-white uppercase disabled:opacity-70"
          >
            {isSubmitting ? "Logging In..." : "Log In"}
          </button>
        </form>
      </div>
    </div>
  );
}
