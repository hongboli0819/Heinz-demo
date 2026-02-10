"use client";

import React from "react";
import { HomeIcon, ChatBubbleIcon, FolderIcon, UserIcon } from "@/shared/ui/Icon";

interface BottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const navItems = [
  { id: "home", label: "主页", Icon: HomeIcon },
  { id: "chat", label: "对话", Icon: ChatBubbleIcon },
  { id: "materials", label: "知识图谱", Icon: FolderIcon },
  { id: "account", label: "账号", Icon: UserIcon },
];

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onTabChange }) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 safe-area-bottom">
      {/* 玻璃效果背景 */}
      <div className="glass-strong border-t border-border/30">
        <div className="flex items-center justify-around h-16 px-2">
          {navItems.map(({ id, label, Icon }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                onClick={() => onTabChange(id)}
                className={`
                  flex flex-col items-center justify-center flex-1 py-2 px-1
                  transition-all duration-200 ease-out
                  ${isActive ? "text-primary" : "text-muted-foreground"}
                `}
              >
                <div
                  className={`
                    p-1.5 rounded-xl transition-all duration-200
                    ${isActive ? "bg-primary/15 scale-110" : "bg-transparent"}
                  `}
                >
                  <Icon className={`w-5 h-5 ${isActive ? "stroke-[2]" : "stroke-[1.5]"}`} />
                </div>
                <span
                  className={`
                    text-[10px] mt-0.5 font-medium transition-all duration-200
                    ${isActive ? "text-primary font-semibold" : "text-muted-foreground"}
                  `}
                >
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};
