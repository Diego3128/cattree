import { Link } from "react-router-dom";

interface Props {
  showLabel?: boolean;
}

export default function Logo({ showLabel = true }: Props) {
  return (
    <Link
      className="flex justify-center items-center font-medium pt-0.5"
      to={"/"}
    >
      {showLabel && <h1 className="text-gray-600">Cattree</h1>}
      <img className="size-8" src="/assets/logo.png" alt="cattree logo" />
    </Link>
  );
}
