"use client";

import React, { useState, useEffect } from "react";
import {
  BellIcon,
  SearchIcon,
  TargetIcon,
  PackageIcon,
  ChartIcon,
  DocumentIcon,
  ChevronRightIcon,
  TrendUpIcon,
  SparklesIcon,
} from "@/shared/ui/Icon";

// 公告数据
const announcements = [
  {
    id: 1,
    title: "新品上市",
    content: "美味源甜辣酱全新上市，限时优惠中",
    type: "new",
    color: "bg-primary",
  },
  {
    id: 2,
    title: "市场动态",
    content: "华东区域Q1销售目标已完成87%",
    type: "info",
    color: "bg-info",
  },
  {
    id: 3,
    title: "培训通知",
    content: "新产品话术培训将于下周一开始",
    type: "training",
    color: "bg-success",
  },
];

// 快捷操作
const quickActions = [
  { id: "visit", label: "拜访准备", icon: TargetIcon, color: "bg-primary/10 text-primary" },
  { id: "product", label: "产品查询", icon: PackageIcon, color: "bg-info/10 text-info" },
  { id: "data", label: "数据看板", icon: ChartIcon, color: "bg-success/10 text-success" },
  { id: "docs", label: "资料库", icon: DocumentIcon, color: "bg-warning/10 text-warning" },
];

// 热门产品
const hotProducts = [
  {
    id: 1,
    name: "美味源甜辣酱",
    category: "新品",
    trend: "+32%",
    image: "/products/sweet-chili.png",
  },
  {
    id: 2,
    name: "亨氏琥珀炸鸡酱",
    category: "热销",
    trend: "+28%",
    image: "/products/amber.png",
  },
  {
    id: 3,
    name: "亨氏蜂蜜芥末酱",
    category: "经典",
    trend: "+15%",
    image: "/products/honey-mustard.png",
  },
  {
    id: 4,
    name: "亨氏糖醋炸鸡酱",
    category: "热销",
    trend: "+18%",
    image: "/products/sweet-sour.png",
  },
];

// 最近对话
const recentChats = [
  {
    id: 1,
    title: "炸鸡酱产品咨询",
    preview: "请问琥珀炸鸡酱的保质期是多久？",
    time: "10分钟前",
    unread: true,
  },
  {
    id: 2,
    title: "竞品对比分析",
    preview: "帮我分析一下和正大甜辣酱的差异...",
    time: "1小时前",
    unread: false,
  },
  {
    id: 3,
    title: "促销方案建议",
    preview: "针对新开业餐厅有什么促销建议吗？",
    time: "3小时前",
    unread: false,
  },
];

// 市场洞察
const marketInsights = [
  { label: "本周对话数", value: "1,234", change: "+12%" },
  { label: "用户满意度", value: "94.5%", change: "+2.3%" },
  { label: "问题解决率", value: "89.2%", change: "+5.1%" },
];

interface MobileHomeProps {
  onNavigate: (tab: string) => void;
}

export const MobileHome: React.FC<MobileHomeProps> = ({ onNavigate }) => {
  const [currentAnnouncement, setCurrentAnnouncement] = useState(0);
  const [notificationCount] = useState(3);

  // 自动轮播公告
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentAnnouncement((prev) => (prev + 1) % announcements.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex-1 overflow-auto pb-20">
      {/* 顶部头部 */}
      <header className="sticky top-0 z-30 glass-strong px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">H</span>
            </div>
            <div>
              <h1 className="text-sm font-bold text-foreground leading-none">HEINZ</h1>
              <p className="text-[10px] text-muted-foreground">Food Service AI</p>
            </div>
          </div>

          {/* 右侧操作 */}
          <div className="flex items-center gap-2">
            <button className="p-2 rounded-xl bg-muted/50 text-muted-foreground hover:bg-muted transition-colors">
              <SearchIcon className="w-5 h-5" />
            </button>
            <button className="relative p-2 rounded-xl bg-muted/50 text-muted-foreground hover:bg-muted transition-colors">
              <BellIcon className="w-5 h-5" />
              {notificationCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-primary text-primary-foreground text-[10px] font-bold rounded-full flex items-center justify-center">
                  {notificationCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <div className="px-4 py-4 space-y-5">
        {/* 公告轮播 */}
        <div className="relative overflow-hidden rounded-2xl">
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${currentAnnouncement * 100}%)` }}
          >
            {announcements.map((announcement) => (
              <div
                key={announcement.id}
                className={`${announcement.color} min-w-full p-4 rounded-2xl`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <span className="inline-block px-2 py-0.5 bg-white/20 rounded-full text-[10px] font-medium text-white mb-2">
                      {announcement.title}
                    </span>
                    <p className="text-white font-medium text-sm">{announcement.content}</p>
                  </div>
                  <ChevronRightIcon className="w-5 h-5 text-white/70 flex-shrink-0" />
                </div>
              </div>
            ))}
          </div>
          {/* 指示器 */}
          <div className="flex justify-center gap-1.5 mt-3">
            {announcements.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentAnnouncement(idx)}
                className={`
                  w-1.5 h-1.5 rounded-full transition-all duration-300
                  ${idx === currentAnnouncement ? "w-4 bg-primary" : "bg-muted-foreground/30"}
                `}
              />
            ))}
          </div>
        </div>

        {/* 快捷操作 */}
        <div className="grid grid-cols-4 gap-3">
          {quickActions.map(({ id, label, icon: Icon, color }) => (
            <button
              key={id}
              onClick={() => onNavigate(id === "data" ? "dashboard" : id)}
              className="flex flex-col items-center gap-2 p-3 rounded-2xl bg-card/60 border border-border/30 hover:bg-card transition-colors"
            >
              <div className={`p-2.5 rounded-xl ${color}`}>
                <Icon className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-medium text-foreground">{label}</span>
            </button>
          ))}
        </div>

        {/* 热门产品 */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-semibold text-foreground">热门产品</h2>
            <button className="text-xs text-primary font-medium flex items-center gap-0.5">
              查看全部
              <ChevronRightIcon className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
            {hotProducts.map((product) => (
              <div
                key={product.id}
                className="min-w-[140px] bg-card/80 rounded-2xl border border-border/30 overflow-hidden"
              >
                <div className="h-24 bg-gradient-to-br from-primary/5 to-primary/10 flex items-center justify-center">
                  <PackageIcon className="w-10 h-10 text-primary/40" />
                </div>
                <div className="p-3">
                  <p className="text-xs font-medium text-foreground line-clamp-1">{product.name}</p>
                  <div className="flex items-center justify-between mt-1.5">
                    <span className="text-[10px] text-muted-foreground">{product.category}</span>
                    <span className="text-[10px] font-semibold text-success flex items-center gap-0.5">
                      <TrendUpIcon className="w-3 h-3" />
                      {product.trend}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 市场洞察速览 */}
        <section className="bg-card/80 rounded-2xl border border-border/30 p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-primary/10">
                <ChartIcon className="w-4 h-4 text-primary" />
              </div>
              <h2 className="text-sm font-semibold text-foreground">市场洞察</h2>
            </div>
            <button
              onClick={() => onNavigate("insights")}
              className="text-xs text-primary font-medium"
            >
              详情
            </button>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {marketInsights.map((item, idx) => (
              <div key={idx} className="text-center">
                <p className="text-lg font-bold text-foreground">{item.value}</p>
                <p className="text-[10px] text-muted-foreground">{item.label}</p>
                <span className="text-[10px] font-medium text-success">{item.change}</span>
              </div>
            ))}
          </div>
        </section>

        {/* 最近对话 */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-semibold text-foreground">最近对话</h2>
            <button
              onClick={() => onNavigate("chat")}
              className="text-xs text-primary font-medium flex items-center gap-0.5"
            >
              查看全部
              <ChevronRightIcon className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="space-y-2">
            {recentChats.map((chat) => (
              <button
                key={chat.id}
                onClick={() => onNavigate("chat")}
                className="w-full flex items-start gap-3 p-3 rounded-2xl bg-card/60 border border-border/30 hover:bg-card transition-colors text-left"
              >
                <div
                  className={`
                  p-2 rounded-xl flex-shrink-0
                  ${chat.unread ? "bg-primary/10" : "bg-muted/50"}
                `}
                >
                  <SparklesIcon className={`w-4 h-4 ${chat.unread ? "text-primary" : "text-muted-foreground"}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className={`text-sm font-medium truncate ${chat.unread ? "text-foreground" : "text-foreground/80"}`}>
                      {chat.title}
                    </p>
                    <span className="text-[10px] text-muted-foreground flex-shrink-0">{chat.time}</span>
                  </div>
                  <p className="text-xs text-muted-foreground truncate mt-0.5">{chat.preview}</p>
                </div>
                {chat.unread && (
                  <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0 mt-2" />
                )}
              </button>
            ))}
          </div>
        </section>

        {/* AI 助手快捷入口 */}
        <button
          onClick={() => onNavigate("chat")}
          className="w-full flex items-center gap-3 p-4 rounded-2xl bg-gradient-to-r from-primary to-primary/80 shadow-lg shadow-primary/20"
        >
          <div className="p-2 bg-white/20 rounded-xl">
            <SparklesIcon className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1 text-left">
            <p className="text-white font-semibold">开始新对话</p>
            <p className="text-white/70 text-xs">向 AI 助手提问任何问题</p>
          </div>
          <ChevronRightIcon className="w-5 h-5 text-white/70" />
        </button>
      </div>
    </div>
  );
};
