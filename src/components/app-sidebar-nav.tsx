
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
  Badge as BadgeIcon,
  UserCircle,
  LifeBuoy,
  Building,
  ChevronDown,
  Info,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";

const mainNavItems = [
  { href: "/dashboard", icon: Home, label: "Dashboard" },
  { href: "/documents", icon: FileText, label: "My Documents" },
  { href: "/upload", icon: UploadCloud, label: "Upload Document" },
  { href: "/scan", icon: QrCode, label: "Scan QR" },
  { href: "/queues", icon: Users, label: "Queue Tracker", badge: "3" },
];

const orgNavItems = [
    { href: "/organization-guide", label: "Guidelines", icon: Info },
    { href: "/organization-profile", label: "Profile & QR Code", icon: Building },
    { href: "/organization-queue", label: "Queue Control", icon: Users },
]

const secondaryNavItems = [
  { href: "/profile", icon: UserCircle, label: "Profile" },
  { href: "/settings", icon: Settings, label: "Settings" },
  { href: "/support", icon: LifeBuoy, label: "Support" },
];

type AppSidebarNavProps = {
  isMobile?: boolean;
};

export function AppSidebarNav({ isMobile = false }: AppSidebarNavProps) {
  const pathname = usePathname();
  const isOrgSectionActive = orgNavItems.some(item => pathname.startsWith(item.href));
  const [isOrgSectionOpen, setIsOrgSectionOpen] = useState(isOrgSectionActive);

  useEffect(() => {
    setIsOrgSectionOpen(isOrgSectionActive);
  }, [isOrgSectionActive]);

  return (
    <>
      {mainNavItems.map((item) => {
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
              <BadgeIcon className="ml-auto flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                {item.badge}
              </BadgeIcon>
            )}
          </Link>
        );
      })}

      <Collapsible open={isOrgSectionOpen} onOpenChange={setIsOrgSectionOpen}>
        <CollapsibleTrigger asChild>
            <Button
                variant="ghost"
                className={cn(
                    "flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
                    { "bg-muted text-primary": isOrgSectionActive },
                     isMobile ? "text-lg" : "text-sm",
                     "font-medium"
                )}
            >
                <div className="flex items-center gap-3">
                    <Building className="h-4 w-4" />
                    Organization
                </div>
                <ChevronDown className={cn("h-4 w-4 transition-transform", isOrgSectionOpen && "rotate-180")} />
            </Button>
        </CollapsibleTrigger>
        <CollapsibleContent className="pl-8 space-y-1 py-1">
            {orgNavItems.map((item) => {
                 const isActive = pathname.startsWith(item.href);
                 return (
                    <Link
                        key={item.href}
                        href={item.href}
                        className={cn(
                            "flex items-center gap-3 rounded-md px-3 py-2 text-muted-foreground transition-all hover:text-primary",
                             { "text-primary font-medium": isActive },
                            isMobile ? "text-base" : "text-sm"
                        )}
                    >
                       <item.icon className="h-4 w-4" />
                       {item.label}
                    </Link>
                 )
            })}
        </CollapsibleContent>
      </Collapsible>


      {secondaryNavItems.map((item) => {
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
          </Link>
        );
      })}
    </>
  );
}
