export type PaymentValue = "paypal" | "stripe" | "credit";

type Props = {
  value: PaymentValue;
  label: string;
  selected: boolean;
  onChange: (v: PaymentValue) => void;
};

export default function PaymentMethodOption({
  value,
  label,
  selected,
  onChange,
}: Props) {
  return (
    <label className="flex items-center gap-2 px-4 py-3 cursor-pointer rounded-full">
      {/* custom rounded radio on the left */}
      <span
        className={`relative flex items-center justify-center w-[18px] h-[18px] rounded-full ${
          selected ? "bg-[#FF6A3D]" : "border border-gray-900"
        }`}
      >
        {/* white check dot (shows only if selected) */}
        {selected && <span className="w-[8px] h-[8px] bg-white rounded-full" />}
      </span>

      <input
        type="radio"
        name="paymentMethod"
        value={value}
        checked={selected}
        onChange={() => onChange(value)}
        className="hidden"
      />
      {/* label on the right */}
      <span className="text-base ">{label}</span>
    </label>
  );
}
