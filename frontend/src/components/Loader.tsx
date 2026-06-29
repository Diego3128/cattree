export function Loader({ text }: { text?: string }) {
  return (
    <div className="absolute left-0 top-0 h-full w-full flex flex-col gap-1.5 justify-center items-center">
      <div className="w-14 h-14 border-4 border-t-purple-400 border-gray-300 rounded-full animate-spin"></div>
      {text && <p className="text-gray-500 text-center text-sm capitalize" >{text}</p>}
    </div>
  );
}
