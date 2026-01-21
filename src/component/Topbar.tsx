import { Search } from "lucide-react";

export default function Topbar() {
  return (
    <header className="h-16 bg-linear-to-r
 from-red-900 to-black flex items-center justify-between px-6">
      {/* Left */}
      <div className="text-white text-sm">
        Halo, <span className="text-red-500 font-semibold">Userhorrorin</span>
      </div>

      {/* Search */}
      <div className="relative w-96">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          placeholder="Cari sesuatu di sini..."
          className="w-full pl-10 pr-4 py-2 rounded-full bg-black/40 text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-red-500"
        />
      </div>

      {/* Right (optional) */}
      <div />
    </header>
  );
}
