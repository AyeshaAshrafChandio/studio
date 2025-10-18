
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  FileText,
  UploadCloud,
  QrCode,
  Users,
  Settings,
  Badge,
  UserCircle,
  LifeBuoy,
  Building,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", icon: Home, label: "Dashboard" },
  { href: "/documents", icon: FileText, label: "My Documents" },
  { href: "/upload", icon: UploadCloud, label: "Upload Document" },
  { href: "/scan", icon: QrCode, label: "Scan QR" },
  { href: "/queues", icon: Users, label: "Queue Tracker", badge: "3" },
  { href: "/organization-queue", icon: Building, label: "Org Queue" },
  { href: "/organization-profile", icon: Building, label: "Org Profile" },
  { href: "/profile", icon: UserCircle, label: "Profile" },
  { href: "/settings", icon: Settings, label: "Settings" },
  { href: "/support", icon: LifeBuoy, label: "Support" },
];

type AppSidebarNavProps = {
  isMobile?: boolean;
};

export function AppSidebarNav({ isMobile = false }: AppSidebarNavProps) {
  const pathname = usePathname();

  return (
    <>
      {navItems.map((item) => {
        const isActive = pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
              { "bg-muted text-primary": isActive },
              isMobile && "text-lg"
            )}
          >
            <item.icon className="h-4 w-4" />
            {item.label}
            {item.badge && (
              <Badge className="ml-auto flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                {item.badge}
              </Badge>
            )}
          </Link>
        );
      })}
    </>
  );
}
