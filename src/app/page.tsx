"use client";

import { AppShell } from "@/components/layout/AppShell";
import { ChatPage } from "@/components/pages/ChatPage";

export default function Home() {
  return (
    <AppShell>
      <ChatPage />
    </AppShell>
  );
}
