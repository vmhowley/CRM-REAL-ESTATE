import { cn } from "../../utils/cn";

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: { label: string; value: string }[];
}

export const Select = ({
  label,
  error,
  options,
  className,
  ...props
}: SelectProps) => {
  return (
    <div className="space-y-1.5 w-full">
      {label && (
        <label className="text-sm font-medium text-gray-700 ml-1">
          {label}
        </label>
      )}
      <select
        className={cn(
          "w-full bg-white border border-gray-200 rounded-xl py-2 px-3 text-sm transition-all focus:outline-none focus:ring-4 focus:ring-blue-50 focus:border-blue-400 appearance-none cursor-pointer",
          error && "border-red-500 focus:ring-red-50 focus:border-red-500",
          className
        )}
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && <p className="text-xs text-red-500 ml-1">{error}</p>}
    </div>
  );
};
