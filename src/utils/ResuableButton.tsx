import { MdArrowOutward } from "react-icons/md";

export default function ResuableButton({
  text,
  onClick,
}: {
  text: string;
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
}) {
  return (
    <button
      onClick={onClick}
      className="bg-black cursor-pointer text-white px-6 text-sm rounded-full py-3  font-medium hover:bg-gray-800 transition-colors"
    >
      {text} <MdArrowOutward className="inline-block text-xl" />
    </button>
  );
}
