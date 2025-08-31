export type BillingOptionProps = {
  value: "monthly" | "annually";
  label: string;
  price: string;
  selected: boolean;
  onChange: (v: "monthly" | "annually") => void;
  saveText?: string;
};

export default function BillingOption({
  value,
  label,
  price,
  selected,
  onChange,
  saveText,
}: BillingOptionProps) {
  return (
    <label
      className={`flex items-center justify-between w-full px-4 py-3 cursor-pointer rounded-full border-2 ${
        selected
          ? "border-transparent bg-gradient-to-r from-pink-100 to-cyan-100"
          : "border-black/40"
      }`}
      style={
        selected
          ? {
              backgroundImage:
                "linear-gradient(#fff, #fff), conic-gradient(#FF6A3D, #C94FCB, #3F51B5, #00BCD4, #FF6A3D)",
              backgroundOrigin: "border-box",
              backgroundClip: "padding-box, border-box",
            }
          : {}
      }
    >
      <span className="flex items-center gap-3">
        <span
          className={`relative flex items-center justify-center w-5 h-5 rounded-full border-2 ${
            selected ? "border-orange-500" : "border-black/40"
          }`}
        >
          {selected && (
            <svg
              className="w-3.5 h-3.5 text-orange-500"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path d="M8.143 13.429l-3.3-3.3a1.143 1.143 0 0 0-1.616 1.616l4.108 4.108a1.143 1.143 0 0 0 1.616 0l8.2-8.2a1.143 1.143 0 0 0-1.616-1.616l-7.392 7.392z" />
            </svg>
          )}
        </span>
        <span className="text-xs sm:text-sm font-medium">{label}</span>
      </span>

      <span className="flex items-center gap-2">
        <span className="text-xs sm:text-sm text-gray-600">{price}</span>
        {saveText && (
          <span className="text-xs text-orange-500 font-medium">
            {saveText}
          </span>
        )}
      </span>

      <input
        type="radio"
        name="billing"
        value={value}
        checked={selected}
        onChange={() => onChange(value)}
        className="hidden"
      />
    </label>
  );
}
