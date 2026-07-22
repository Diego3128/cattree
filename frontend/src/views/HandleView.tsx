import { useQuery } from "@tanstack/react-query";
import { CattreApi } from "../config/api/CattreApi";
import { useParams, useNavigate } from "react-router-dom";
import { Loader } from "../components/Loader";
import { HiExclamationCircle } from "react-icons/hi2";
import HandleData from "../components/HandleData";

export default function HandleView() {
  const { handle } = useParams();

  const navigate = useNavigate();

  const { data, isLoading, error } = useQuery({
    queryKey: ["user-profile", handle],
    queryFn: () => CattreApi.getUserByHandle(handle!),
    retry: 1,
    refetchOnWindowFocus: false,
  });

  if (isLoading) {
    return <Loader text="Loading profile..." />;
  }

  if (error) {
    return (
      <div className="relative mt-10 flex items-center gap-3 p-4 my-4 bg-purple-50 border border-purple-200 rounded-xl text-gray-700 max-w-3xl mx-auto">
        <HiExclamationCircle className="w-5 h-5 text-purple-500 shrink-0" />
        <p className="text-sm font-medium">
          {error?.message ?? "Error fetching the user"}
        </p>
      </div>
    );
  }

  if (!data) {
    navigate("/not-found");
    return null;
  }

  return <HandleData user={data} />;
}
