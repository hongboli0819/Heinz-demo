"use client";

import React from "react";
import {
  UserIcon,
  ChartIcon,
  CogIcon,
  HelpCircleIcon,
  LogOutIcon,
  ChevronRightIcon,
  StarIcon,
  BellIcon,
  PhoneIcon,
} from "@/shared/ui/Icon";

// 用户信息
const userInfo = {
  name: "李明",
  role: "华东区销售代表",
  avatar: null,
  stats: {
    conversations: 156,
    satisfaction: "94.5%",
    rank: "#3",
  },
};

// 菜单项
const menuSections = [
  {
    title: "个人",
    items: [
      { id: "profile", label: "个人资料", icon: UserIcon, badge: null },
      { id: "performance", label: "业绩统计", icon: ChartIcon, badge: null },
      { id: "notifications", label: "消息通知", icon: BellIcon, badge: "3" },
    ],
  },
  {
    title: "设置",
    items: [
      { id: "settings", label: "应用设置", icon: CogIcon, badge: null },
      { id: "help", label: "帮助中心", icon: HelpCircleIcon, badge: null },
      { id: "contact", label: "联系客服", icon: PhoneIcon, badge: null },
    ],
  },
];

export const MobileAccount: React.FC = () => {
  return (
    <div className="flex flex-col h-full pb-20 overflow-y-auto">
      {/* 用户卡片 */}
      <div className="glass-strong px-4 pt-6 pb-8">
        <div className="flex items-center gap-4">
          {/* 头像 */}
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center shadow-lg shadow-primary/30">
            <span className="text-2xl font-bold text-primary-foreground">
              {userInfo.name.charAt(0)}
            </span>
          </div>

          {/* 用户信息 */}
          <div className="flex-1">
            <h1 className="text-lg font-bold text-foreground">{userInfo.name}</h1>
            <p className="text-sm text-muted-foreground">{userInfo.role}</p>
            <div className="flex items-center gap-1 mt-1">
              <StarIcon className="w-3.5 h-3.5 text-warning" />
              <span className="text-xs text-warning font-medium">Top Performer</span>
            </div>
          </div>

          {/* 编辑按钮 */}
          <button className="p-2 rounded-xl bg-muted/50 text-muted-foreground hover:bg-muted transition-colors">
            <CogIcon className="w-5 h-5" />
          </button>
        </div>

        {/* 统计数据 */}
        <div className="grid grid-cols-3 gap-4 mt-6">
          <div className="text-center p-3 rounded-xl bg-card/60 border border-border/30">
            <p className="text-lg font-bold text-foreground">{userInfo.stats.conversations}</p>
            <p className="text-[10px] text-muted-foreground">对话数</p>
          </div>
          <div className="text-center p-3 rounded-xl bg-card/60 border border-border/30">
            <p className="text-lg font-bold text-success">{userInfo.stats.satisfaction}</p>
            <p className="text-[10px] text-muted-foreground">满意度</p>
          </div>
          <div className="text-center p-3 rounded-xl bg-card/60 border border-border/30">
            <p className="text-lg font-bold text-primary">{userInfo.stats.rank}</p>
            <p className="text-[10px] text-muted-foreground">团队排名</p>
          </div>
        </div>
      </div>

      {/* 菜单列表 */}
      <div className="px-4 py-4 space-y-6">
        {menuSections.map((section) => (
          <div key={section.title}>
            <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 px-1">
              {section.title}
            </h2>
            <div className="bg-card/80 rounded-2xl border border-border/30 overflow-hidden">
              {section.items.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    className={`
                      w-full flex items-center gap-3 p-4 hover:bg-muted/50 transition-colors text-left
                      ${idx !== section.items.length - 1 ? "border-b border-border/30" : ""}
                    `}
                  >
                    <div className="p-2 rounded-xl bg-muted/50">
                      <Icon className="w-5 h-5 text-foreground" />
                    </div>
                    <span className="flex-1 text-sm font-medium text-foreground">{item.label}</span>
                    {item.badge && (
                      <span className="px-2 py-0.5 bg-primary text-primary-foreground text-[10px] font-bold rounded-full">
                        {item.badge}
                      </span>
                    )}
                    <ChevronRightIcon className="w-4 h-4 text-muted-foreground/50" />
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        {/* 退出登录 */}
        <button className="w-full flex items-center justify-center gap-2 p-4 rounded-2xl bg-destructive/10 text-destructive hover:bg-destructive/20 transition-colors">
          <LogOutIcon className="w-5 h-5" />
          <span className="text-sm font-medium">退出登录</span>
        </button>

        {/* 版本信息 */}
        <p className="text-center text-[10px] text-muted-foreground/50 pt-2">
          HEINZ Food Service AI v1.0.0
        </p>
      </div>
    </div>
  );
};
