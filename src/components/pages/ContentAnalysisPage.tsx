"use client";

import React, { useState, useMemo } from "react";
import { BackIcon } from "@/shared/ui/Icon";

interface ContentAnalysisPageProps {
  onBack: () => void;
}

// ============ 图标组件 ============

const ChatIcon: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155" />
  </svg>
);

const ThumbUpIcon: React.FC<{ className?: string; filled?: boolean }> = ({ className = "w-4 h-4", filled = false }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill={filled ? "currentColor" : "none"} viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6.633 10.5c.806 0 1.533-.446 2.031-1.08a9.041 9.041 0 012.861-2.4c.723-.384 1.35-.956 1.653-1.715a4.498 4.498 0 00.322-1.672V3a.75.75 0 01.75-.75A2.25 2.25 0 0116.5 4.5c0 1.152-.26 2.243-.723 3.218-.266.558.107 1.282.725 1.282h3.126c1.026 0 1.945.694 2.054 1.715.045.422.068.85.068 1.285a11.95 11.95 0 01-2.649 7.521c-.388.482-.987.729-1.605.729H13.48c-.483 0-.964-.078-1.423-.23l-3.114-1.04a4.501 4.501 0 00-1.423-.23H5.904M14.25 9h2.25M5.904 18.75c.083.205.173.405.27.602.197.4-.078.898-.523.898h-.908c-.889 0-1.713-.518-1.972-1.368a12 12 0 01-.521-3.507c0-1.553.295-3.036.831-4.398C3.387 10.203 4.167 9.75 5 9.75h1.053c.472 0 .745.556.5.96a8.958 8.958 0 00-1.302 4.665c0 1.194.232 2.333.654 3.375z" />
  </svg>
);

const ThumbDownIcon: React.FC<{ className?: string; filled?: boolean }> = ({ className = "w-4 h-4", filled = false }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill={filled ? "currentColor" : "none"} viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 15h2.25m8.024-9.75c.011.05.028.1.052.148.591 1.2.924 2.55.924 3.977a8.96 8.96 0 01-.999 4.125m.023-8.25c-.076-.365-.183-.72-.32-1.063A8.975 8.975 0 0015.75 4.5h-2.25m0 0h-2.25m2.25 0v-.75A2.25 2.25 0 0011.25 1.5c-.621 0-1.125.504-1.125 1.125v.75m0 0h-2.25m2.25 0c-.621 0-1.125.504-1.125 1.125v.75m0 0h2.25m-2.25 0c0 .621-.504 1.125-1.125 1.125H5.25m7.5-3.75c.621 0 1.125.504 1.125 1.125v.75m-2.25-1.875v1.875m0 0c0 .621.504 1.125 1.125 1.125m-1.125-1.125c-.621 0-1.125.504-1.125 1.125M7.5 15h2.25m0 0v2.25m0-2.25c0-.621.504-1.125 1.125-1.125m-1.125 1.125c-.621 0-1.125.504-1.125 1.125m3.375-1.125c0-.621.504-1.125 1.125-1.125m-1.125 1.125c-.621 0-1.125.504-1.125 1.125m1.125-1.125c.621 0 1.125.504 1.125 1.125v2.25m-2.25 0c0 .621-.504 1.125-1.125 1.125m2.25-1.125c.621 0 1.125.504 1.125 1.125m0 0v1.5c0 .621-.504 1.125-1.125 1.125m0-2.625c0-.621-.504-1.125-1.125-1.125" />
  </svg>
);

const CalendarIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
  </svg>
);

const FilterIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 01-.659 1.591l-5.432 5.432a2.25 2.25 0 00-.659 1.591v2.927a2.25 2.25 0 01-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 00-.659-1.591L3.659 7.409A2.25 2.25 0 013 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0112 3z" />
  </svg>
);

const ChevronLeftIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
  </svg>
);

const ChevronRightIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
  </svg>
);

const UserIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
  </svg>
);

const ClockIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const SearchIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
  </svg>
);

// ============ 数据类型 ============

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

interface Conversation {
  id: string;
  title: string;
  summary: string;
  userName: string;
  userRegion: string;
  messageCount: number;
  startTime: Date;
  endTime: Date;
  duration: number; // 分钟
  feedback: "positive" | "negative" | null;
  topics: string[];
  messages: ChatMessage[];
}

// ============ 模拟数据生成 ============

const generateMockConversations = (): Conversation[] => {
  const names = ["张伟", "李娜", "王强", "陈明", "刘洋", "赵静", "周杰", "吴敏", "孙磊", "马丽"];
  const regions = ["华东", "华南", "华北", "西南", "华中"];
  const topics = [
    ["琥珀炸鸡酱", "价格咨询"],
    ["美味源甜辣酱", "新品推荐"],
    ["蜂蜜芥末酱", "搭配建议"],
    ["竞品对比", "正大甜辣酱"],
    ["炸鸡酱组合", "套餐方案"],
    ["促销政策", "批量采购"],
    ["产品规格", "保质期"],
    ["配送时效", "华东仓"],
    ["芝士酱", "快餐场景"],
    ["开票流程", "对公付款"],
  ];

  const userQuestions = [
    "美味源甜辣酱和正大相比有什么优势？",
    "琥珀炸鸡酱适合哪些菜品？",
    "炸鸡酱系列有哪些口味？",
    "批量采购有什么优惠政策？",
    "你们的配送时效是多久？",
    "芝士酱适合什么场景？",
    "炸鸡店适合用哪些酱料？",
    "产品的保质期是多长？",
    "可以提供样品试用吗？",
    "如何成为你们的合作客户？",
  ];

  const assistantResponses = [
    "美味源甜辣酱采用天然辣椒提取，色泽红亮自然，保质期12个月。相比正大产品，品质更稳定，口感更正宗。",
    "琥珀炸鸡酱非常适合炸鸡、韩式年糕、石锅拌饭等。建议炸鸡与酱料按4:1配比，出锅前30秒裹酱保持酥脆。",
    "我们的炸鸡酱系列包括：琥珀炸鸡酱、糖醋炸鸡酱、蜂蜜芥末酱等多款口味，可以满足韩式、中式、西式多种风味需求。",
    "批量采购优惠政策：100箱/月享9折，500箱/月享85折，1000箱/月享8折。我可以帮您计算具体优惠金额。",
    "华东仓3日达，华南仓2日达，华北仓4日达。如果是紧急订单，我们可以协调加急配送。",
    "亨氏奶酪芝士酱适合炸鸡、热狗、三明治等场景，1kg×12规格，保质期9个月。是快餐店的热销产品。",
    "炸鸡店推荐使用：琥珀炸鸡酱、糖醋炸鸡酱、蜂蜜芥末酱组合。这是黄金搭配方案，可以覆盖韩式、中式、西式多种风味需求。",
    "琥珀炸鸡酱保质期12个月，糖醋炸鸡酱保质期9个月，蜂蜜芥末酱保质期6个月。未开封情况下，请存放在阴凉干燥处。",
    "当然可以！首次合作客户可以申请免费样品，通常3-5个工作日内寄出。请提供您的收货地址。",
    "成为合作客户流程：1)提交资质材料 2)签署合作协议 3)首单下单 4)建立长期合作关系。我可以协助您完成整个流程。",
  ];

  const conversations: Conversation[] = [];
  const now = new Date();

  for (let i = 0; i < 156; i++) {
    const messageCount = Math.floor(Math.random() * 12) + 4;
    const startTime = new Date(now.getTime() - Math.random() * 30 * 24 * 60 * 60 * 1000);
    const duration = Math.floor(Math.random() * 30) + 5;
    const endTime = new Date(startTime.getTime() + duration * 60 * 1000);
    
    const topicIndex = Math.floor(Math.random() * topics.length);
    const questionIndex = Math.floor(Math.random() * userQuestions.length);
    
    // Generate messages
    const messages: ChatMessage[] = [];
    let currentTime = new Date(startTime);
    
    for (let j = 0; j < messageCount; j++) {
      const isUser = j % 2 === 0;
      messages.push({
        id: `msg-${i}-${j}`,
        role: isUser ? "user" : "assistant",
        content: isUser 
          ? userQuestions[(questionIndex + Math.floor(j / 2)) % userQuestions.length]
          : assistantResponses[(questionIndex + Math.floor(j / 2)) % assistantResponses.length],
        timestamp: currentTime,
      });
      currentTime = new Date(currentTime.getTime() + (Math.random() * 2 + 0.5) * 60 * 1000);
    }

    const feedbackRand = Math.random();
    let feedback: "positive" | "negative" | null = null;
    if (feedbackRand > 0.6) feedback = "positive";
    else if (feedbackRand > 0.85) feedback = "negative";

    conversations.push({
      id: `conv-${i}`,
      title: userQuestions[questionIndex].slice(0, 20) + "...",
      summary: userQuestions[questionIndex],
      userName: names[Math.floor(Math.random() * names.length)],
      userRegion: regions[Math.floor(Math.random() * regions.length)],
      messageCount,
      startTime,
      endTime,
      duration,
      feedback,
      topics: topics[topicIndex],
      messages,
    });
  }

  return conversations.sort((a, b) => b.startTime.getTime() - a.startTime.getTime());
};

const mockConversations = generateMockConversations();

// ============ 筛选类型 ============

type TimeFilter = "all" | "today" | "week" | "month" | "custom";
type FeedbackFilter = "all" | "positive" | "negative" | "none";

// ============ 对话详情弹窗 ============

const ConversationDetailModal: React.FC<{
  conversation: Conversation;
  onClose: () => void;
}> = ({ conversation, onClose }) => {
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm overflow-hidden flex flex-col">
      {/* Header */}
      <header className="h-16 flex items-center justify-between px-4 md:px-8 border-b border-border/40 flex-shrink-0">
        <div className="flex items-center gap-3">
          <button
            onClick={onClose}
            className="p-2 -ml-2 text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-xl transition-all"
          >
            <BackIcon className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2.5 px-4 py-2 glass rounded-full">
            <ChatIcon className="w-4 h-4 text-primary" />
            <span className="text-xs font-bold text-primary tracking-wider uppercase">对话详情</span>
          </div>
        </div>
        
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <UserIcon className="w-4 h-4" />
            <span>{conversation.userName}</span>
            <span className="text-xs px-1.5 py-0.5 bg-muted rounded">{conversation.userRegion}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <ClockIcon className="w-4 h-4" />
            <span>{conversation.duration} 分钟</span>
          </div>
          {conversation.feedback && (
            <div className={`flex items-center gap-1 ${
              conversation.feedback === "positive" ? "text-green-600" : "text-red-500"
            }`}>
              {conversation.feedback === "positive" ? (
                <ThumbUpIcon className="w-4 h-4" filled />
              ) : (
                <ThumbDownIcon className="w-4 h-4" filled />
              )}
            </div>
          )}
        </div>
      </header>

      {/* 对话信息 */}
      <div className="px-4 md:px-8 py-4 border-b border-border/40 bg-muted/30">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div>
            <h2 className="text-lg font-medium text-foreground">{conversation.summary}</h2>
            <div className="flex items-center gap-3 mt-2 text-sm text-muted-foreground">
              <span>{conversation.startTime.toLocaleDateString("zh-CN")} {formatTime(conversation.startTime)}</span>
              <span>•</span>
              <span>{conversation.messageCount} 条消息</span>
            </div>
          </div>
          <div className="flex gap-2">
            {conversation.topics.map((topic) => (
              <span key={topic} className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-lg">
                {topic}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 聊天记录 */}
      <div className="flex-1 overflow-auto custom-scrollbar">
        <div className="max-w-4xl mx-auto px-4 md:px-8 py-6 space-y-4">
          {conversation.messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div className={`max-w-[80%] ${message.role === "user" ? "order-1" : ""}`}>
                <div className={`px-4 py-3 rounded-2xl ${
                  message.role === "user"
                    ? "bg-primary text-primary-foreground rounded-br-md"
                    : "bg-muted text-foreground rounded-bl-md"
                }`}>
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
                </div>
                <div className={`text-xs text-muted-foreground mt-1 ${
                  message.role === "user" ? "text-right" : "text-left"
                }`}>
                  {formatTime(message.timestamp)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ============ 主组件 ============

export const ContentAnalysisPage: React.FC<ContentAnalysisPageProps> = ({ onBack }) => {
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [timeFilter, setTimeFilter] = useState<TimeFilter>("all");
  const [feedbackFilter, setFeedbackFilter] = useState<FeedbackFilter>("all");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 15;

  // 筛选对话
  const filteredConversations = useMemo(() => {
    let result = [...mockConversations];

    // 搜索筛选
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (c) =>
          c.summary.toLowerCase().includes(query) ||
          c.userName.toLowerCase().includes(query) ||
          c.topics.some((t) => t.toLowerCase().includes(query))
      );
    }

    // 时间筛选
    const now = new Date();
    if (timeFilter === "today") {
      const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      result = result.filter((c) => c.startTime >= startOfDay);
    } else if (timeFilter === "week") {
      const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      result = result.filter((c) => c.startTime >= weekAgo);
    } else if (timeFilter === "month") {
      const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
      result = result.filter((c) => c.startTime >= monthAgo);
    }

    // 反馈筛选
    if (feedbackFilter === "positive") {
      result = result.filter((c) => c.feedback === "positive");
    } else if (feedbackFilter === "negative") {
      result = result.filter((c) => c.feedback === "negative");
    } else if (feedbackFilter === "none") {
      result = result.filter((c) => c.feedback === null);
    }

    return result;
  }, [searchQuery, timeFilter, feedbackFilter]);

  // 分页
  const totalPages = Math.ceil(filteredConversations.length / itemsPerPage);
  const paginatedConversations = filteredConversations.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const formatDate = (date: Date) => {
    const now = new Date();
    const diffDays = Math.floor((now.getTime() - date.getTime()) / (24 * 60 * 60 * 1000));
    
    if (diffDays === 0) {
      return `今天 ${date.toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" })}`;
    } else if (diffDays === 1) {
      return `昨天 ${date.toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" })}`;
    } else if (diffDays < 7) {
      return `${diffDays} 天前`;
    } else {
      return date.toLocaleDateString("zh-CN", { month: "short", day: "numeric" });
    }
  };

  // 统计数据
  const stats = useMemo(() => {
    const total = mockConversations.length;
    const positive = mockConversations.filter((c) => c.feedback === "positive").length;
    const negative = mockConversations.filter((c) => c.feedback === "negative").length;
    const today = mockConversations.filter((c) => {
      const startOfDay = new Date();
      startOfDay.setHours(0, 0, 0, 0);
      return c.startTime >= startOfDay;
    }).length;
    return { total, positive, negative, today };
  }, []);

  if (selectedConversation) {
    return (
      <ConversationDetailModal
        conversation={selectedConversation}
        onClose={() => setSelectedConversation(null)}
      />
    );
  }

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Header */}
      <header className="h-16 flex items-center justify-between px-4 md:px-8 relative z-20 border-b border-border/40 flex-shrink-0">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2 -ml-2 text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-xl transition-all"
          >
            <BackIcon className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2.5 px-4 py-2 glass rounded-full">
            <ChatIcon className="w-4 h-4 text-primary" />
            <span className="text-xs font-bold text-primary tracking-wider uppercase">过往对话</span>
          </div>
        </div>

        {/* 统计 */}
        <div className="flex items-center gap-6 text-sm">
          <div className="text-muted-foreground">
            共 <span className="font-semibold text-foreground">{stats.total}</span> 条对话
          </div>
          <div className="flex items-center gap-1 text-green-600">
            <ThumbUpIcon className="w-4 h-4" />
            <span className="font-medium">{stats.positive}</span>
          </div>
          <div className="flex items-center gap-1 text-red-500">
            <ThumbDownIcon className="w-4 h-4" />
            <span className="font-medium">{stats.negative}</span>
          </div>
          <div className="text-muted-foreground">
            今日 <span className="font-semibold text-foreground">{stats.today}</span>
          </div>
        </div>
      </header>

      {/* 筛选栏 */}
      <div className="px-4 md:px-8 py-4 border-b border-border/40 flex-shrink-0">
        <div className="flex items-center gap-4">
          {/* 搜索框 */}
          <div className="flex-1 max-w-md relative">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="搜索对话内容、用户、话题..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-10 pr-4 py-2 bg-muted/50 border border-border/50 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>

          {/* 时间筛选 */}
          <div className="flex items-center gap-2">
            <CalendarIcon className="w-4 h-4 text-muted-foreground" />
            <select
              value={timeFilter}
              onChange={(e) => {
                setTimeFilter(e.target.value as TimeFilter);
                setCurrentPage(1);
              }}
              className="px-3 py-2 bg-muted/50 border border-border/50 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
            >
              <option value="all">全部时间</option>
              <option value="today">今天</option>
              <option value="week">近 7 天</option>
              <option value="month">近 30 天</option>
            </select>
          </div>

          {/* 反馈筛选 */}
          <div className="flex items-center gap-2">
            <FilterIcon className="w-4 h-4 text-muted-foreground" />
            <select
              value={feedbackFilter}
              onChange={(e) => {
                setFeedbackFilter(e.target.value as FeedbackFilter);
                setCurrentPage(1);
              }}
              className="px-3 py-2 bg-muted/50 border border-border/50 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
            >
              <option value="all">全部反馈</option>
              <option value="positive">已点赞</option>
              <option value="negative">已点踩</option>
              <option value="none">无反馈</option>
            </select>
          </div>
        </div>
      </div>

      {/* 对话列表 */}
      <div className="flex-1 overflow-auto custom-scrollbar">
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-4">
          {paginatedConversations.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
              <ChatIcon className="w-12 h-12 mb-4" />
              <p>没有找到符合条件的对话</p>
            </div>
          ) : (
            <div className="space-y-2">
              {paginatedConversations.map((conversation) => (
                <div
                  key={conversation.id}
                  onClick={() => setSelectedConversation(conversation)}
                  className="glass rounded-xl p-4 hover:bg-muted/50 cursor-pointer transition-all group"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary text-sm font-medium">
                          {conversation.userName.charAt(0)}
                        </div>
                        <div>
                          <span className="font-medium text-foreground">{conversation.userName}</span>
                          <span className="text-xs text-muted-foreground ml-2 px-1.5 py-0.5 bg-muted rounded">
                            {conversation.userRegion}
                          </span>
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {formatDate(conversation.startTime)}
                        </span>
                      </div>
                      <p className="text-sm text-foreground truncate group-hover:text-primary transition-colors">
                        {conversation.summary}
                      </p>
                      <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                        <span>{conversation.messageCount} 条消息</span>
                        <span>•</span>
                        <span>{conversation.duration} 分钟</span>
                        <div className="flex gap-1 ml-2">
                          {conversation.topics.map((topic) => (
                            <span key={topic} className="px-1.5 py-0.5 bg-muted rounded text-muted-foreground">
                              {topic}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {conversation.feedback === "positive" && (
                        <div className="p-1.5 bg-green-100 text-green-600 rounded-lg">
                          <ThumbUpIcon className="w-4 h-4" filled />
                        </div>
                      )}
                      {conversation.feedback === "negative" && (
                        <div className="p-1.5 bg-red-100 text-red-500 rounded-lg">
                          <ThumbDownIcon className="w-4 h-4" filled />
                        </div>
                      )}
                      <ChevronRightIcon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* 分页 */}
      {totalPages > 1 && (
        <div className="px-4 md:px-8 py-4 border-t border-border/40 flex-shrink-0">
          <div className="flex items-center justify-between">
            <div className="text-sm text-muted-foreground">
              显示 {(currentPage - 1) * itemsPerPage + 1} - {Math.min(currentPage * itemsPerPage, filteredConversations.length)} 条，共 {filteredConversations.length} 条
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="p-2 rounded-lg hover:bg-muted disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeftIcon className="w-5 h-5" />
              </button>
              
              {Array.from({ length: Math.min(7, totalPages) }, (_, i) => {
                let pageNum: number;
                if (totalPages <= 7) {
                  pageNum = i + 1;
                } else if (currentPage <= 4) {
                  pageNum = i + 1;
                } else if (currentPage >= totalPages - 3) {
                  pageNum = totalPages - 6 + i;
                } else {
                  pageNum = currentPage - 3 + i;
                }
                
                return (
                  <button
                    key={pageNum}
                    onClick={() => setCurrentPage(pageNum)}
                    className={`w-8 h-8 rounded-lg text-sm font-medium transition-colors ${
                      currentPage === pageNum
                        ? "bg-primary text-primary-foreground"
                        : "hover:bg-muted text-muted-foreground"
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}
              
              <button
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="p-2 rounded-lg hover:bg-muted disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRightIcon className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
