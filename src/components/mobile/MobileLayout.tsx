"use client";

import React, { useState } from "react";
import { BottomNav } from "./BottomNav";
import { MobileHome } from "./MobileHome";
import { MobileChat } from "./MobileChat";
import { MobileMaterials } from "./MobileMaterials";
import { MobileAccount } from "./MobileAccount";

export const MobileLayout: React.FC = () => {
  const [activeTab, setActiveTab] = useState("home");

  const handleNavigate = (tab: string) => {
    setActiveTab(tab);
  };

  const renderContent = () => {
    switch (activeTab) {
      case "home":
        return <MobileHome onNavigate={handleNavigate} />;
      case "chat":
        return <MobileChat />;
      case "materials":
        return <MobileMaterials />;
      case "account":
        return <MobileAccount />;
      default:
        return <MobileHome onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-heinz-200 via-heinz-100 to-heinz-300">
      {/* 动态背景 */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        {/* 彩色光斑 - HEINZ 浓郁红色调 */}
        <div className="absolute top-[-20%] left-[-20%] w-[70vw] h-[70vw] bg-heinz-500/40 rounded-full blur-[60px] animate-blob"></div>
        <div className="absolute top-[40%] right-[-15%] w-[60vw] h-[60vw] bg-heinz-400/35 rounded-full blur-[50px] animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-[-20%] left-[20%] w-[65vw] h-[65vw] bg-heinz-300/45 rounded-full blur-[60px] animate-blob animation-delay-4000"></div>

        {/* 网格图案 */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `
              linear-gradient(hsl(var(--primary) / 0.3) 1px, transparent 1px),
              linear-gradient(90deg, hsl(var(--primary) / 0.3) 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px",
          }}
        ></div>
      </div>

      {/* 主内容区域 */}
      <main className="relative z-10 flex-1 overflow-hidden">
        {renderContent()}
      </main>

      {/* 底部导航 */}
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
};
