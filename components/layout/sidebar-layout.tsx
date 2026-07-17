"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Users, Package, Sparkles } from "lucide-react";
import { ThemeToggle } from "@/components/ui/theme-toggle";

interface NavigationItem {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

const navItems: NavigationItem[] = [
  {
    name: "User Directory",
    href: "/users",
    icon: Users,
  },
  {
    name: "Product Catalog",
    href: "/products",
    icon: Package,
  },
];

export default function SidebarLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // Helper to determine if a route is active
  const isActive = (href: string) => {
    return pathname.startsWith(href);
  };

  return (
    <div className="flex min-h-screen flex-col md:flex-row bg-background">
      {/* Mobile Top Header */}
      <header className="flex md:hidden items-center justify-between px-6 py-4 border-b border-border bg-card/65 backdrop-blur-md sticky top-0 z-40">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Sparkles className="h-4 w-4 animate-pulse" />
          </div>
          <span className="font-bold tracking-tight text-foreground bg-gradient-to-r from-primary to-purple-400 bg-clip-text text-transparent">
            Vigorous
          </span>
        </div>
        <ThemeToggle />
      </header>

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 border-r border-border bg-card/45 backdrop-blur-md sticky top-0 h-screen z-30 p-6">
        {/* Brand Header */}
        <div className="flex items-center gap-2.5 mb-8 px-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary shadow-sm">
            <Sparkles className="h-5 w-5 animate-pulse" />
          </div>
          <div>
            <h2 className="font-extrabold tracking-tight text-foreground text-sm bg-gradient-to-r from-primary via-indigo-400 to-primary-foreground bg-clip-text text-transparent">
              Vigorous Console
            </h2>
            <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">Enterprise Suite</p>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 space-y-1.5">
          {navItems.map((item) => {
            const active = isActive(item.href);
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all duration-300 relative group overflow-hidden ${
                  active
                    ? "text-primary bg-primary/10 font-bold"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/40"
                }`}
              >
                {/* Glowing active indicator line */}
                {active && (
                  <span className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-primary rounded-r-md" />
                )}
                
                <Icon className={`h-4 w-4 transition-transform duration-300 group-hover:scale-110 ${active ? "text-primary" : "text-muted-foreground group-hover:text-foreground"}`} />
                <span>{item.name}</span>
                
                {/* Subtle active background glow hover effect */}
                {!active && (
                  <span className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Footer actions with Theme switch */}
        <div className="pt-4 border-t border-border flex items-center justify-between px-2">
          <span className="text-[10px] text-muted-foreground font-semibold uppercase tracking-wider">Appearance</span>
          <ThemeToggle />
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col md:overflow-y-auto md:h-screen pb-16 md:pb-0">
        {children}
      </div>

      {/* Mobile Bottom Tab Bar Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-card/85 backdrop-blur-lg border-t border-border flex justify-around items-center z-40 px-4 shadow-lg">
        {navItems.map((item) => {
          const active = isActive(item.href);
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center gap-1.5 flex-1 h-full py-1 text-[10px] font-bold transition-all relative ${
                active
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {active && (
                <span className="absolute top-0 h-0.5 w-12 bg-primary rounded-b-md" />
              )}
              <Icon className={`h-4.5 w-4.5 transition-transform ${active ? "scale-105" : "text-muted-foreground"}`} />
              <span>{item.name.split(" ")[0]}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
