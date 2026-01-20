export default function Footer() {
  return (
    <footer className="w-full bg-[#0b0e13] text-[#e8e8e8] relative overflow-hidden py-10 px-6 md:px-20">
      {/* Top navigation / links */}
      <div className="flex flex-col md:flex-row md:justify-start md:items-start gap-8 md:gap-24 mb-10">
        {/* Logo */}
        <img
src="/src/assets/logo.png"
          alt="Logo s"
          className="w-60 h-20 object-cover mx-auto md:mx-0"
        />

        {/* First column */}
        <div className="flex flex-col gap-4 text-center md:text-left">
          <p className="text-sm cursor-pointer hover:text-yellow-300">Home</p>
          <p className="text-sm cursor-pointer hover:text-yellow-300">Games</p>
          <p className="text-sm cursor-pointer hover:text-yellow-300">Contact Us</p>
        </div>

        {/* Second column */}
        <div className="flex flex-col gap-4 text-center md:text-left">
          <p className="text-sm cursor-pointer hover:text-yellow-300">Product</p>
          <p className="text-sm cursor-pointer hover:text-yellow-300">Play</p>
          <p className="text-sm cursor-pointer hover:text-yellow-300">Stores & Distributors</p>
        </div>
      </div>

      {/* Bottom copyright / links */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 text-center md:text-left border-t border-[#2a2a2a] pt-6">
        <p className="text-sm text-white">Copyright 2026</p>
        <div className="flex flex-wrap justify-center md:justify-start gap-6 text-[#9e9e9e] text-sm">
          <p className="cursor-pointer hover:text-yellow-300">Terms Of Service</p>
          <p className="cursor-pointer hover:text-yellow-300">Privacy Policy</p>
        </div>
      </div>
    </footer>
  )
}
