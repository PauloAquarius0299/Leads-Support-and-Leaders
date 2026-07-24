"use client";

import { useState,useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Ticket,
  Users,
  Bell,
  Clock,
  User,
  LogOut,
  Menu,
  X,
  Moon,
  Sun,
} from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const menuItems = [
  {
    icon: LayoutDashboard,
    label: "Dashboard",
    href: "/support",
  },
  {
    icon: Ticket,
    label: "Chamados",
    href: "/support/tickets",
  },
  {
    icon: Users,
    label: "Equipes",
    href: "/support/teams",
  },
  {
    icon: Bell,
    label: "Notificações",
    href: "/support/notifications",
  },
  {
    icon: Clock,
    label: "Meu Ponto",
    href: "/support/point",
  },
  {
    icon: User,
    label: "Meu Perfil",
    href: "/support/profile",
  },
];

export default function SupportLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const [mounted, setMounted] = useState(false);

    useEffect(() => {
      setMounted(true);
    }, []);

  return (
    <div className="min-h-screen bg-secondary dark:bg-background">
      {/* Sidebar */}
      <aside
        className={cn(
          "fixed top-0 left-0 z-40 h-screen w-64 bg-card dark:bg-card border-r border-border transition-transform duration-300",
          !sidebarOpen && "-translate-x-full"
        )}
      >
        <div className="flex flex-col h-full">
          <div className="p-6 border-b border-border">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-yellow-300 rounded-xl flex items-center justify-center text-primary-foreground font-bold text-lg">
                LS
              </div>
              <div>
                <h2 className="font-bold text-lg text-card-foreground">
                  Lead Support
                </h2>
                <p className="text-xs text-muted-foreground">
                  Portal Colaborador
                </p>
              </div>
            </div>
          </div>

          <nav className="flex-1 p-4 space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link key={item.href} href={item.href}>
                  <Button
                    variant="ghost"
                    className={cn(
                      "w-full justify-start gap-3 px-4 py-6 h-auto",
                      isActive &&
                        "bg-accent text-primary hover:bg-accent/80"
                    )}
                  >
                    <Icon className="w-5 h-5" />
                    {item.label}
                  </Button>
                </Link>
              );
            })}
          </nav>

          <div className="p-4 border-t border-border">
            <Button
              variant="ghost"
              className="w-full justify-start gap-3 px-4 text-destructive dark:text-destructive-foreground hover:bg-destructive/10"
            >
              <LogOut className="w-5 h-5" />
              Sair
            </Button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div
        className={cn(
          "transition-all duration-300",
          sidebarOpen ? "ml-64" : "ml-0"
        )}
      >
        {/* Header */}
        <header className="sticky top-0 z-30 bg-card/80 dark:bg-card/80 backdrop-blur-sm border-b border-border">
          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSidebarOpen(!sidebarOpen)}
              >
                {sidebarOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </Button>
            </div>

            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              >
                {theme === "dark" ? (
                  <Sun className="w-5 h-5" />
                ) : (
                  <Moon className="w-5 h-5" />
                )}
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-yellow-300 rounded-full flex items-center justify-center text-primary-foreground font-semibold">
                  JS
                </div>
                <div className="hidden sm:block">
                  <p className="text-sm font-medium text-card-foreground">
                    João Silva
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Colaborador
                  </p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-6">{children}</main>
      </div>
    </div>
  );
}