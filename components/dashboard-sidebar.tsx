"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserButton } from "@clerk/nextjs";
import {
  Layers,
  LayoutDashboard,
  Shield,
  TrendingUp,
  BookOpen,
  Settings,
  User,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "AI Risk Score", href: "/dashboard#risk", icon: Shield },
  { label: "Career Paths", href: "/dashboard#careers", icon: TrendingUp },
  { label: "Reskilling Plan", href: "/dashboard#reskilling", icon: BookOpen },
  { label: "Profile", href: "/dashboard#profile", icon: User },
  { label: "Settings", href: "/dashboard#settings", icon: Settings },
];

export function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-screen w-64 flex-col border-r border-sidebar-border bg-sidebar">
      <div className="flex items-center gap-3 px-6 py-5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sidebar-primary">
          <Layers className="h-4 w-4 text-sidebar-primary-foreground" />
        </div>
        <span className="text-lg font-bold tracking-tight text-sidebar-foreground font-mono">
          WorkforceIQ
        </span>
      </div>

      <nav className="flex flex-1 flex-col gap-1 px-3 py-4">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-sidebar-border px-4 py-4">
        <div className="flex items-center gap-3">
          <UserButton
            afterSignOutUrl="/"
            appearance={{
              elements: {
                avatarBox: "h-8 w-8",
              },
            }}
          />
          <span className="text-sm text-sidebar-foreground/70">Account</span>
        </div>
      </div>
    </aside>
  );
}
