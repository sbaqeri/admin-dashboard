"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  const links = [
    { href: "/", label: "Dashboard" },
    { href: "/users", label: "Users" },
    { href: "/reports", label: "Reports" },
  ];

  return (
    <div className="w-64 bg-blue-600 text-white h-screen p-6 flex flex-col">
      <h2 className="text-2xl font-bold mb-8">⚡ Admin</h2>
      <ul className="space-y-4 flex-1">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className={`block px-3 py-2 rounded-lg transition ${
                pathname === link.href
                  ? "bg-blue-800 font-semibold"
                  : "hover:bg-blue-500"
              }`}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
      <button className="bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-lg">
        Logout
      </button>
    </div>
  );
}
