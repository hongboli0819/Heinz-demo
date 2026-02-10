"use client";

import React from "react";
import {
  PlusIcon,
  ChatBubbleIcon,
  SparklesIcon,
  SidebarCloseIcon,
  TrashIcon,
  FolderIcon,
  ChartIcon,
  DocumentIcon,
  LightbulbIcon,
  UserCogIcon,
  ClipboardListIcon,
} from "./Icon";

export interface ChatSession {
  id: string;
  title: string;
  messages: unknown[];
  createdAt: number;
}

interface SidebarProps {
  isOpen: boolean;
  onNewChat: () => void;
  toggleSidebar: () => void;
  chatSessions: ChatSession[];
  currentSessionId: string | null;
  onSelectSession: (sessionId: string) => void;
  onDeleteSession: (sessionId: string) => void;
  activeModule: string | null;
  onModuleClick: (moduleId: string | null) => void;
}

// 菜单项数据
export const menuItems = [
  { id: "materials", name: "知识图谱", icon: FolderIcon },
  { id: "dashboard", name: "数据看板", icon: ChartIcon },
  { id: "analysis", name: "过往对话", icon: ChatBubbleIcon },
  { id: "insights", name: "策略洞察", icon: LightbulbIcon },
  { id: "accounts", name: "账号管理", icon: UserCogIcon },
  { id: "rules", name: "答案纠错", icon: ClipboardListIcon },
];

export const Sidebar: React.FC<SidebarProps> = ({
  isOpen,
  onNewChat,
  toggleSidebar,
  chatSessions,
  currentSessionId,
  onSelectSession,
  onDeleteSession,
  activeModule,
  onModuleClick,
}) => {
  const handleMenuClick = (menuId: string) => {
    // 点击已激活的模块则取消，否则激活该模块
    onModuleClick(activeModule === menuId ? null : menuId);
  };

  return (
    <div
      className={`
        ${isOpen ? "w-[280px] opacity-100" : "w-0 opacity-0 overflow-hidden"}
        md:relative fixed inset-y-0 left-0 z-40 
        flex flex-col 
        rounded-3xl
        text-foreground
        transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]
        ${isOpen ? "md:m-0" : "md:w-0 md:p-0 md:border-0"}
      `}
      style={{
        // 磨砂玻璃效果 - 高透明度 + 强模糊
        background: 'rgba(255, 255, 255, 0.08)',
        backdropFilter: 'blur(80px) saturate(120%)',
        WebkitBackdropFilter: 'blur(80px) saturate(120%)',
        boxShadow: `
          0 8px 32px rgba(0, 0, 0, 0.1),
          inset 0 0 0 1px rgba(255, 255, 255, 0.15)
        `,
        border: '1px solid rgba(255, 255, 255, 0.12)',
      }}
    >
      {/* 磨砂玻璃 - 顶部微光 */}
      <div 
        className="absolute inset-0 rounded-3xl pointer-events-none"
        style={{
          background: 'linear-gradient(180deg, rgba(255,255,255,0.12) 0%, transparent 40%)',
        }}
      />
      {/* 磨砂玻璃 - 边缘高光线 */}
      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/25 to-transparent rounded-t-3xl"></div>
      <div className="absolute inset-y-0 left-0 w-[1px] bg-gradient-to-b from-white/20 via-white/08 to-transparent rounded-l-3xl"></div>

      {/* Header */}
      <div className="p-5 flex items-center justify-between relative z-10 mt-1">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div 
              className="w-9 h-9 rounded-xl flex items-center justify-center shadow-lg"
              style={{
                background: 'rgba(255, 255, 255, 0.2)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(255,255,255,0.15)',
              }}
            >
              <SparklesIcon className="w-5 h-5 text-white" />
            </div>
          </div>
          <h1 className="text-lg font-bold text-white tracking-wide font-sans drop-shadow-md">HEINZ</h1>
        </div>
        <button
          onClick={toggleSidebar}
          className="p-2 text-white hover:text-white hover:bg-white/10 rounded-xl transition-all duration-200"
          aria-label="Collapse Sidebar"
        >
          <SidebarCloseIcon className="w-5 h-5" />
        </button>
      </div>

      {/* New Chat Button - 磨砂玻璃按钮 */}
      <div className="px-4 mb-4 relative z-10">
        <button
          onClick={() => {
            onNewChat();
            onModuleClick(null);
          }}
          className="w-full flex items-center gap-3 px-4 py-3.5 text-white rounded-xl transition-all duration-300 group font-semibold relative overflow-hidden hover:scale-[1.02] tracking-wide"
          style={{
            background: 'rgba(255, 255, 255, 0.15)',
            backdropFilter: 'blur(20px)',
            boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.1)',
            border: '1px solid rgba(255,255,255,0.12)',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent pointer-events-none rounded-xl"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />

          <PlusIcon className="w-5 h-5 transition-transform duration-500 group-hover:rotate-90 relative z-10 text-white" />
          <span className="relative z-10">新建对话</span>
        </button>
      </div>

      {/* Menu Modules */}
      <div className="px-3 mb-4 relative z-10">
        <div className="space-y-1">
          {menuItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = activeModule === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleMenuClick(item.id)}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group text-white hover:bg-white/10"
                style={isActive ? {
                  background: 'rgba(255, 255, 255, 0.18)',
                  boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.1)',
                } : {}}
              >
                <IconComponent className="w-5 h-5 text-white" />
                <span className="text-sm font-medium tracking-wide">{item.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Divider - 磨砂玻璃分隔线 */}
      <div className="mx-4 relative z-10">
        <div className="h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
      </div>

      {/* Chat History - 始终显示 */}
      <div className="flex-1 overflow-y-auto px-3 pt-3 custom-scrollbar relative z-10">
        {chatSessions.length > 0 ? (
          <>
            <div className="text-[10px] font-semibold text-white px-4 py-2 uppercase tracking-[0.15em]">
              对话历史
            </div>
            <div className="space-y-1">
              {chatSessions.map((session) => {
                const isCurrentSession = currentSessionId === session.id && !activeModule;
                return (
                  <div
                    key={session.id}
                    className="group flex items-center gap-2 px-3 py-2.5 rounded-xl transition-all duration-200 cursor-pointer text-white hover:bg-white/10"
                    style={isCurrentSession ? {
                      background: 'rgba(255, 255, 255, 0.15)',
                      boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.1)',
                    } : {}}
                  >
                    <button
                      onClick={() => {
                        onSelectSession(session.id);
                        onModuleClick(null);
                      }}
                      className="flex-1 flex items-center gap-3 text-left min-w-0"
                    >
                      <ChatBubbleIcon className="w-4 h-4 flex-shrink-0 text-white" />
                      <span className="truncate text-sm font-medium tracking-wide">{session.title}</span>
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteSession(session.id);
                      }}
                      className="opacity-0 group-hover:opacity-100 p-1.5 hover:bg-white/15 rounded-lg transition-all text-white hover:text-red-400"
                      aria-label="Delete chat"
                    >
                      <TrashIcon className="w-4 h-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <ChatBubbleIcon className="w-10 h-10 text-white mb-3" />
            <p className="text-sm text-white">暂无对话历史</p>
            <p className="text-xs text-white mt-1">点击上方按钮开始新对话</p>
          </div>
        )}
      </div>

      {/* User Profile Footer - 磨砂玻璃效果 */}
      <div className="p-4 relative z-10">
        <div className="h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent mb-3"></div>
        <button 
          className="flex items-center gap-3 px-3 py-3 w-full rounded-xl transition-all duration-300 group hover:bg-white/10"
        >
          <div 
            className="w-9 h-9 rounded-full flex items-center justify-center text-sm text-white font-bold transition-all"
            style={{
              background: 'rgba(255, 255, 255, 0.2)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255,255,255,0.15)',
            }}
          >
            H
          </div>
          <div className="flex-1 min-w-0 text-left">
            <p className="text-sm font-semibold text-white truncate tracking-wide">HEINZ</p>
            <p className="text-xs text-white truncate tracking-wide">Pro Plan</p>
          </div>
        </button>
      </div>
    </div>
  );
};
