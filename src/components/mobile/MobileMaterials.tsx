"use client";

import React, { useState } from "react";
import {
  SearchIcon,
  FolderIcon,
  DocumentIcon,
  ChevronRightIcon,
} from "@/shared/ui/Icon";

// 文件类型图标映射
const getFileIcon = (type: string) => {
  switch (type) {
    case "image":
      return (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
        </svg>
      );
    case "video":
      return (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.91 11.672a.375.375 0 010 .656l-5.603 3.113a.375.375 0 01-.557-.328V8.887c0-.286.307-.466.557-.327l5.603 3.112z" />
        </svg>
      );
    case "audio":
      return (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" />
        </svg>
      );
    default:
      return <DocumentIcon className="w-5 h-5" />;
  }
};

// 模拟素材数据
const mockMaterials = [
  { id: 1, name: "琥珀炸鸡酱产品图.png", type: "image", size: "2.3 MB", date: "2026-02-04" },
  { id: 2, name: "亨氏品牌介绍.pdf", type: "document", size: "5.1 MB", date: "2026-02-03" },
  { id: 3, name: "炸鸡酱新品宣传视频.mp4", type: "video", size: "45.2 MB", date: "2026-02-02" },
  { id: 4, name: "销售培训音频.mp3", type: "audio", size: "12.8 MB", date: "2026-02-01" },
  { id: 5, name: "产品规格表.xlsx", type: "document", size: "1.2 MB", date: "2026-01-30" },
  { id: 6, name: "客户案例分享.pptx", type: "document", size: "8.5 MB", date: "2026-01-29" },
  { id: 7, name: "蜂蜜芥末酱产品图.jpg", type: "image", size: "1.8 MB", date: "2026-01-28" },
  { id: 8, name: "美味源甜辣酱促销海报.png", type: "image", size: "3.2 MB", date: "2026-01-27" },
];

// 标签分类
const categories = [
  { id: "all", name: "全部", count: 8 },
  { id: "images", name: "图片", count: 3 },
  { id: "videos", name: "视频", count: 1 },
  { id: "documents", name: "文档", count: 3 },
  { id: "audio", name: "音频", count: 1 },
];

export const MobileMaterials: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  // 筛选素材
  const filteredMaterials = mockMaterials.filter((material) => {
    const matchesSearch = material.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      activeCategory === "all" ||
      (activeCategory === "images" && material.type === "image") ||
      (activeCategory === "videos" && material.type === "video") ||
      (activeCategory === "documents" && material.type === "document") ||
      (activeCategory === "audio" && material.type === "audio");
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="flex flex-col h-full pb-20">
      {/* 顶部 Header */}
      <header className="glass-strong px-4 py-3">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center">
            <FolderIcon className="w-5 h-5 text-primary" />
          </div>
          <div className="flex-1">
            <h1 className="text-sm font-bold text-foreground">知识图谱</h1>
            <p className="text-[10px] text-muted-foreground">{mockMaterials.length} 个文件</p>
          </div>
          <button className="px-3 py-1.5 bg-primary text-primary-foreground text-xs font-medium rounded-lg">
            上传
          </button>
        </div>

        {/* 搜索栏 */}
        <div className="relative">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="搜索素材..."
            className="w-full pl-9 pr-4 py-2 bg-muted/50 rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>
      </header>

      {/* 分类标签 */}
      <div className="px-4 py-3 flex gap-2 overflow-x-auto scrollbar-hide">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setActiveCategory(category.id)}
            className={`
              flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-colors
              ${
                activeCategory === category.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted/50 text-muted-foreground hover:bg-muted"
              }
            `}
          >
            {category.name}
            <span className="ml-1 opacity-70">({category.count})</span>
          </button>
        ))}
      </div>

      {/* 素材列表 */}
      <div className="flex-1 overflow-y-auto px-4 pb-4">
        {filteredMaterials.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <FolderIcon className="w-12 h-12 text-muted-foreground/30 mb-3" />
            <p className="text-sm text-muted-foreground">暂无素材</p>
            <p className="text-xs text-muted-foreground/70">点击上传按钮添加素材</p>
          </div>
        ) : (
          <div className="space-y-2">
            {filteredMaterials.map((material) => (
              <button
                key={material.id}
                className="w-full flex items-center gap-3 p-3 rounded-xl bg-card/80 border border-border/30 hover:bg-card transition-colors text-left"
              >
                {/* 文件图标 */}
                <div
                  className={`
                    p-2.5 rounded-xl flex-shrink-0
                    ${material.type === "image" ? "bg-info/10 text-info" : ""}
                    ${material.type === "video" ? "bg-purple/10 text-purple" : ""}
                    ${material.type === "audio" ? "bg-success/10 text-success" : ""}
                    ${material.type === "document" ? "bg-warning/10 text-warning" : ""}
                  `}
                >
                  {getFileIcon(material.type)}
                </div>

                {/* 文件信息 */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{material.name}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[10px] text-muted-foreground">{material.size}</span>
                    <span className="text-[10px] text-muted-foreground/50">•</span>
                    <span className="text-[10px] text-muted-foreground">{material.date}</span>
                  </div>
                </div>

                <ChevronRightIcon className="w-4 h-4 text-muted-foreground/50 flex-shrink-0" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* 快速上传提示 */}
      <div className="px-4 py-3 glass border-t border-border/30">
        <p className="text-[10px] text-muted-foreground text-center">
          支持图片、视频、音频、PDF、Office 等格式
        </p>
      </div>
    </div>
  );
};
