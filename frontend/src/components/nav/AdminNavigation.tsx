import { BiLogOut } from "react-icons/bi";

export default function AdminNavigation() {
  return (
    <button className="flex justify-center items-center gap-2 bg-purple-400 rounded-br-lg rounded-bl-lg py-1.5 px-2.5 text-sm font-medium text-gray-50 hover:opacity-90 cursor-pointer ">
      <span>Log Out</span>
      <BiLogOut />
    </button>
  );
}
