"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React from 'react';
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
import { LayoutDashboard, FileText, LogIn, LogOut } from "lucide-react";
import { Logo } from "@/components/icons/logo";
import { Button } from '@/components/ui/button';
import { useAuth, AuthProvider } from '@/hooks/use-auth';
import "./globals.css";

function UserProfile() {
  const { user, loading, logIn, logOut } = useAuth();

  if (loading) {
    return null;
  }

  if (user) {
    return (
      <div className="flex w-full justify-between items-center">
        <div className="flex items-center gap-2">
          <Avatar className="size-8">
            <AvatarImage src={user.photoURL!} alt={user.displayName!} />
            <AvatarFallback>{user.displayName?.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="text-sm font-medium">{user.displayName}</span>
            <span className="text-xs text-muted-foreground">{user.email}</span>
          </div>
        </div>
        <Button variant="ghost" size="icon" onClick={logOut} aria-label="Sair">
          <LogOut className="size-4"/>
        </Button>
      </div>
    );
  }

  return (
    <Button onClick={logIn} className="w-full">
      <LogIn className="mr-2"/>
      Login com Google
    </Button>
  );
}


function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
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
          <UserProfile />
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        {children}
        <Toaster />
      </SidebarInset>
    </SidebarProvider>
  );
}


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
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
        <AuthProvider>
          <AppLayout>{children}</AppLayout>
        </AuthProvider>
      </body>
    </html>
  );
}