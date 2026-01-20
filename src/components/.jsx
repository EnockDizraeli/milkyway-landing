function CTAButton({ label, variant }) {
  const isPrimary = variant === "primary"

  return (
    <button className="relative h-[63px] w-52">
      <svg
        viewBox="0 0 206 43"
        className="absolute inset-0"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M21.5 0H184.5L207 24.1L184.5 43H21.5L0 21.8L21.5 0Z"
          fill={isPrimary ? "#4842FA" : "#FFFA32"}
        />
      </svg>

      <span
        className={`relative z-10 flex h-full items-center justify-center text-sm font-medium uppercase ${
          isPrimary ? "text-white" : "text-[#090909]"
        }`}
      >
        {label}
      </span>
    </button>
  )
}
