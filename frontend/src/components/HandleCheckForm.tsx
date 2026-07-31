import { useForm, type SubmitHandler } from "react-hook-form";
import { MdOutlineSearch } from "react-icons/md";
import { createSlug } from "../helpers";
import { useMutation } from "@tanstack/react-query";
import { CattreApi } from "../config/api/CattreApi";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

interface HandleCheck {
  handle: string;
}

export default function HandleCheckForm() {
  const initalValues: HandleCheck = {
    handle: "",
  };

  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    formState: { errors },
  } = useForm<HandleCheck>({ defaultValues: initalValues });

  const onSubmit: SubmitHandler<HandleCheck> = async (data) => {
    const slug = createSlug(data.handle);
    setValue("handle", slug);

    const result = await mutateAsync(slug);

    if (result?.available) {
      toast.info(`Handle '${slug}' available!`);
    } else {
      toast.error(`Handle '${slug}' already taken!`);
    }
  };

  const { isPending, isError, mutateAsync, error, data } = useMutation({
    mutationFn: CattreApi.checkHandleAvailability,
  });

  if (isError) toast(error.message);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-full">
      <div className="relative flex bg-white/95 text-gray-700 p-2 px-4 h-12 rounded-t-xl z-10 overflow-hidden">
        <span className=" flex items-center uppercase font-medium">
          cattre.com/
        </span>
        <input
          spellCheck={false}
          className=" border-none outline-none ring-0 p-0.5  bg-transparent w-full"
          type="text"
          placeholder="your-username"
          {...register("handle", {
            required: "The handle is required for this search",
            maxLength: {
              value: 30,
              message: "The handle must be less or equal to 30 characters",
            },
          })}
        />
      </div>
      <button
        type="submit"
        className="relative -top-2  w-full  bg-purple-100/20 text-gray-100  text-center pt-2.5 pb-2 rounded-br-xl rounded-bl-xl capitalize backdrop-blur-xs   cursor-pointer font-medium flex justify-center items-center gap-2"
      >
        <span>{isPending ? "checking..." : "check"}</span>
        <MdOutlineSearch
          className={`size-6 ${isPending ? "animate-pulse" : ""}`}
        />
      </button>

      {errors.handle?.message && (
        <div className="text-balance p-1 bg-purple-400/50 text-white rounded-sm text-center backdrop-blur-xs">
          {errors.handle?.message}
        </div>
      )}

      {data?.message && (
        <div className="text-balance p-1 bg-purple-400/50 text-white rounded-sm text-center backdrop-blur-xs">
          {data.available ? (
            <div className="flex flex-col gap-2">
              <span>{data.message}</span>
              <Link
                state={{ handle: createSlug(getValues("handle")) }}
                className="pb-1.5 bg-gray-50/70 rounded-xs text-gray-600 font-medium"
                to={`/auth/register`}
              >
                Create Account
              </Link>
            </div>
          ) : (
            <span>{data.message}</span>
          )}
        </div>
      )}
    </form>
  );
}
