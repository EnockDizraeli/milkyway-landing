export function CTAButton({ label, variant = "primary" }) {
  const isPrimary = variant === "primary";

  return (
    <button className="relative h-[63px] w-52 bg-transparent border-none p-0 flex items-center justify-center btn">
      <svg
        viewBox="0 0 206 43"
        className="absolute inset-0 w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M21.5 0H184.5L207 24.1L184.5 43H21.5L0 21.8L21.5 0Z"
          fill={isPrimary ? "#4842FA" : "#FFFA32"}
        />
      </svg>

      <span
        className={`relative z-10 text-sm font-medium uppercase ${
          isPrimary ? "text-white" : "text-[#090909]"
        }`}
      >
        {label}
      </span>
    </button>
  );
}
