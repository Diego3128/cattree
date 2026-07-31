import { useQueryClient } from "@tanstack/react-query";
import { BiLogOut } from "react-icons/bi";
import { useNavigate } from "react-router-dom";

export default function AdminNavigation() {
  const queryClient = useQueryClient();

  const navigate = useNavigate();

  const logOut = async () => {
    //remove JWT
    window.localStorage.removeItem("AUTH_TOKEN");
    //remove query that holds auth user state. Set in the AppLayout
    queryClient.removeQueries({ queryKey: ["get-auth-user"] });
    navigate("/auth/login");

  };

  return (
    <button
      onClick={logOut}
      className="flex justify-center items-center gap-2 bg-purple-400 rounded-br-lg rounded-bl-lg py-1.5 px-2.5 text-sm font-medium text-gray-50 hover:opacity-90 cursor-pointer "
    >
      <span>Log Out</span>
      <BiLogOut />
    </button>
  );
}
