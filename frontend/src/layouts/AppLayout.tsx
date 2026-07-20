import { Navigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { CattreApi } from "../config/api/CattreApi";
import { Loader } from "../components/Loader";
import UserTree from "../components/UserTree";

export default function AppLayout() {
  // REACTIVE QUERY HOOK TO FETCH THE AUTHENTICATED USER DATA
  const { data, error, isLoading, isSuccess, isError } = useQuery({
    queryKey: ["get-auth-user"],
    queryFn: CattreApi.getUser,
    retry: 1,
    refetchOnWindowFocus: false,
  });

  console.log({data, error: error?.message, isError, isSuccess, isLoading});

  if (isLoading) return <Loader text="Validating session..."/>;
  if (isError) return <Navigate to={"/auth/login"}></Navigate>;

  //when data changes the UserTree component will re-render
  if(data) return (<UserTree user={data} />);
}
