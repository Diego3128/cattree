import { Navigate } from "react-router-dom";
import { Loader } from "../components/Loader";
import UserTree from "../components/UserTree";
import { useAuth } from "../auth/useAuth";

/**
 * This Layout must only be used for pages that require access to the authenticated user.
 * This Layout strictly redirects to the /login page during error or if no user is ever found
 * This Layout also shows a loading state.
 */
export default function AppLayout() {

  const { isError, isLoading, user: data } = useAuth();

  if (isLoading) return <Loader text="Validating session..." />;
  if (isError) {
    return <Navigate to={"/auth/login"}></Navigate>;
  }

  //when data changes the UserTree component will re-render
  if (data) {
    return <UserTree user={data} />;
  } else {
    return <Navigate to={"/auth/login"}></Navigate>;
  }
}
