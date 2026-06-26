import { BiLogOut } from "react-icons/bi";

export default function AppNavBar() {
  return (
    <div className="fixed top-0 left-0 w-full flex justify-between px-2 pb-1 bg-white ">
      <nav className="flex gap-1">
        <button className="flex justify-center items-center gap-2 bg-purple-400 rounded-br-lg rounded-bl-lg py-1.5 px-2.5 text-sm font-medium text-gray-50 hover:opacity-90 cursor-pointer ">
          <span>Log Out</span>
          <BiLogOut />
        </button>
      </nav>

      <div className="flex justify-center items-center font-medium pt-0.5">
        <h1 className="text-gray-600">Cattree</h1>
        <img className="size-8" src="/assets/logo.png" alt="cattree logo" />
      </div>
    </div>
  );
}
