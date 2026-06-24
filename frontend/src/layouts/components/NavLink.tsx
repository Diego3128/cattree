import { NavLink as Link } from "react-router-dom";

interface Props {
  text: string;
  href: string;
}

export default function NavLink({ href, text }: Props) {
  return (
    <>
      <Link style={({ isActive }) => ({ display: isActive ? "none" : "block" })} to={href} className={`bg-purple-400 rounded-br-lg rounded-bl-lg py-1.5 px-2.5 text-sm font-medium text-gray-50 hover:opacity-90`} >{text}</Link>
    </>
  );
}
