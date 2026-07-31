import { useForm, type SubmitHandler } from "react-hook-form";
import FormErrorLabel from "./shared/components/FormErrorLabel";
import type { RegisterForm } from "../interfaces";

import { toast } from "react-toastify";
import { AuthService } from "../config/services/AuthService";
import { useLocation, useNavigate } from "react-router-dom";

export default function RegisterView() {
  const { state } = useLocation();

  const navigate = useNavigate();

  const initalValues: RegisterForm = {
    handle: state?.handle ?? "",
    name: "",
    email: "",
    password: "",
    passwordConfirmation: "",
  };

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RegisterForm>({ defaultValues: initalValues });

  const passwordValue = watch("password");
  // console.log({errors});
  // console.log({touchedFields});

  const onSubmit: SubmitHandler<RegisterForm> = async (data) => {
    const { response, success } = await AuthService.registerUser(data);
    if (success) {
      response.map((m) => toast.info(m));
      navigate("/auth/login", {
        state: {
          email: data.email,
        },
      });
    } else response.map((m) => toast.error(m));
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-2xl rounded-2xl bg-white px-8 pb-8 border border-purple-100">
        <div className="mb-10 text-center bg-purple-400 block mx-auto max-w-80 text-white pt-2 rounded-br-xl rounded-bl-xl">
          <h1 className="text-3xl font-extrabold">Create Account</h1>
          <p className="mt-4 text-sm text-gray-600 font-medium rounded-tr-lg rounded-tl-lg bg-white w-10/12 mx-auto p-2 pb-0">
            Sign up to get started
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="grid sm:grid-cols-2 gap-4 sm:gap-8">
            <div className="sm:col-span-2 space-y-1">
              <label
                htmlFor="handle"
                className="block text-xs font-semibold uppercase tracking-wider text-gray-600"
              >
                Handle
              </label>
              <input
                {...register("handle", {
                  required: "The handle is required",
                  maxLength: {
                    value: 30,
                    message:
                      "The handle must be less or equal to 30 characters",
                  },
                })}
                type="text"
                id="handle"
                required
                placeholder="JohnDoe"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 placeholder-slate-400 outline-none transition-all focus:border-purple-400 focus:bg-white"
              />

              {errors.handle?.message && (
                <FormErrorLabel>{errors.handle?.message}</FormErrorLabel>
              )}
            </div>

            <div className="space-y-1">
              <label
                htmlFor="name"
                className="block text-xs font-semibold uppercase tracking-wider text-gray-600"
              >
                Full Name
              </label>
              <input
                {...register("name", {
                  required: "The fullname is required",
                  maxLength: {
                    value: 30,
                    message:
                      "The full name must be less or equal to 30 characters",
                  },
                })}
                type="text"
                id="name"
                required
                placeholder="John Doe"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 placeholder-slate-400 outline-none transition-all focus:border-purple-400 focus:bg-white"
              />
              {errors.name?.message && (
                <FormErrorLabel>{errors.name?.message}</FormErrorLabel>
              )}
            </div>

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

            <div className="space-y-1">
              <label
                htmlFor="passwordConfirmation"
                className="block text-xs font-semibold uppercase tracking-wider text-gray-600"
              >
                Confirm Password
              </label>
              <input
                {...register("passwordConfirmation", {
                  required: "The password confirmation is required",
                  validate: (value) =>
                    value === passwordValue || "The passwords do not match",
                })}
                type="password"
                id="passwordConfirmation"
                required
                placeholder="••••••••"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 placeholder-slate-400 outline-none transition-all focus:border-purple-400 focus:bg-white"
              />
              {errors.passwordConfirmation?.message && (
                <FormErrorLabel>
                  {errors.passwordConfirmation?.message}
                </FormErrorLabel>
              )}
            </div>
          </div>

          <button
            disabled={isSubmitting}
            type="submit"
            className="w-full max-w-sm mx-auto block mt-10 rounded-xl  py-3 text-sm font-semibold  transition-all hover:opacity-90 active:scale-[0.99] bg-purple-400 text-white uppercase"
          >
            {isSubmitting ? "Signing Up..." : "Sign Up"}
          </button>
        </form>
      </div>
    </div>
  );
}
