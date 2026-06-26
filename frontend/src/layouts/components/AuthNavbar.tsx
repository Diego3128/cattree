import NavLink from "./NavLink";

export default function AuthNavbar() {
  return (
    <div className="fixed top-0 left-0 w-full flex justify-between px-2 pb-1 bg-white ">
      <nav className="flex gap-1">
        <NavLink text="Register" href="/auth/register" />
        <NavLink text="Login" href="/auth/login" />
      </nav>

      <div className="flex justify-center items-center font-medium pt-0.5">
        <h1 className="text-gray-600">Cattree</h1>
        <img className="size-8" src="/assets/logo.png" alt="cattree logo" />
      </div>
    </div>
  );
}
