"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Metadata } from "next";
import { Toaster } from "@/components/ui/toaster";
import {
  Sidebar,
  SidebarProvider,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { LayoutDashboard, FileText } from "lucide-react";
import { Logo } from "@/components/icons/logo";
import "./globals.css";

// export const metadata: Metadata = {
//   title: "TechTrack",
//   description: "Gerenciamento de Equipamentos de TI e Rastreamento de Hardware",
// };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();

  return (
    <html lang="pt-BR" className="dark">
      <head>
        <title>TechTrack</title>
        <meta name="description" content="Gerenciamento de Equipamentos de TI e Rastreamento de Hardware" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased">
        <SidebarProvider>
          <Sidebar>
            <SidebarHeader>
              <div className="flex items-center gap-2">
                <Logo className="size-8 text-primary" />
                <h1 className="text-xl font-headline font-semibold">TechTrack</h1>
              </div>
            </SidebarHeader>
            <SidebarContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <Link href="/">
                    <SidebarMenuButton isActive={pathname === '/'}>
                      <LayoutDashboard />
                      Inventário
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <Link href="/reports">
                    <SidebarMenuButton isActive={pathname === '/reports'}>
                      <FileText />
                      Relatórios
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarContent>
            <SidebarFooter>
              <div className="flex items-center gap-2">
                <Avatar className="size-8">
                  <AvatarImage src="https://placehold.co/40x40.png" alt="Usuário" />
                  <AvatarFallback>TI</AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                  <span className="text-sm font-medium">Admin TI</span>
                  <span className="text-xs text-muted-foreground">admin@techtrack.com</span>
                </div>
              </div>
            </SidebarFooter>
          </Sidebar>
          <SidebarInset>
            {children}
            <Toaster />
          </SidebarInset>
        </SidebarProvider>
      </body>
    </html>
  );
}
