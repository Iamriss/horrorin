import {
  Home,
  Search,
  Plus,
  User,
  Store,
  MessageSquare,
  Settings,
  Menu,
} from "lucide-react";

type SidebarItemProps = {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  disabled?: boolean;
};

export default function Sidebar() {
  return (
    <aside className="h-screen w-64 bg-gray-100 flex flex-col justify-between border-r">
      {/* Top */}
      <div>
        <div className="flex items-center gap-2 p-4 text-lg font-semibold">
          <Menu className="w-5 h-5" />
          Horrorin
        </div>

        <nav className="mt-6 space-y-2">
          <SidebarItem icon={<Home />} label="Home" disabled />
          <SidebarItem icon={<Search />} label="Cari" disabled />
          <SidebarItem icon={<Plus />} label="Posting" active />
          <SidebarItem icon={<User />} label="Profile" />
          <SidebarItem icon={<Store />} label="Toko" />
        </nav>
      </div>

      {/* Bottom */}
      <nav className="mb-4 space-y-2">
        <SidebarItem icon={<MessageSquare />} label="Saran" />
        <SidebarItem icon={<Settings />} label="Pengaturan" />
      </nav>
    </aside>
  );
}

function SidebarItem({
  icon,
  label,
  active = false,
  disabled = false,
}: SidebarItemProps) {
  return (
    <div
      className={`flex items-center gap-3 px-4 py-2 text-sm rounded-md mx-2
        ${active ? "text-black font-medium" : "text-gray-600"}
        ${disabled ? "opacity-40 cursor-not-allowed" : "cursor-pointer hover:bg-gray-200"}
      `}
    >
      <span className="w-5 h-5">{icon}</span>
      {label}
    </div>
  );
}
