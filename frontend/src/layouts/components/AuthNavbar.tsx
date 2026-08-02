import Logo from "../../components/Logo";
import NavLink from "./NavLink";

export default function AuthNavbar() {
  return (
    <div className="fixed top-0 left-0 w-full flex justify-between px-2 pb-1 bg-white ">
      <nav className="flex gap-1">
        <NavLink text="Register" href="/auth/register" />
        <NavLink text="Login" href="/auth/login" />
      </nav>

      <div >
        <Logo/>
      </div>
    </div>
  );
}
