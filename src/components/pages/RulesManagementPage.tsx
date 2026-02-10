"use client";

import React, { useState, useMemo } from "react";
import { BackIcon } from "@/shared/ui/Icon";

interface RulesManagementPageProps {
  onBack: () => void;
}

// ============ 图标组件 ============

const ClipboardCheckIcon: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M11.35 3.836c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m8.9-4.414c.376.023.75.05 1.124.08 1.131.094 1.976 1.057 1.976 2.192V16.5A2.25 2.25 0 0118 18.75h-2.25m-7.5-10.5H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V18.75m-7.5-10.5h6.375c.621 0 1.125.504 1.125 1.125v9.375m-8.25-3l1.5 1.5 3-3.75" />
  </svg>
);

const ChatIcon: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155" />
  </svg>
);

const ExclamationIcon: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
  </svg>
);

const CheckCircleIcon: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const XCircleIcon: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const ClockIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const UserIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
  </svg>
);

const SearchIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
  </svg>
);

const FilterIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 01-.659 1.591l-5.432 5.432a2.25 2.25 0 00-.659 1.591v2.927a2.25 2.25 0 01-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 00-.659-1.591L3.659 7.409A2.25 2.25 0 013 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0112 3z" />
  </svg>
);

const CalendarIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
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

const TagIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 005.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 009.568 3z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 6h.008v.008H6V6z" />
  </svg>
);

const BookOpenIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
  </svg>
);

// ============ 数据类型 ============

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

interface CorrectionTicket {
  id: string;
  ticketNumber: string;
  submitter: {
    name: string;
    region: string;
    company: string;
  };
  submittedAt: Date;
  originalQuestion: string;
  aiAnswer: string;
  errorDescription: string;
  suggestedCorrection: string;
  errorCategory: "product" | "pricing" | "competitor" | "script" | "logistics" | "other";
  priority: "high" | "medium" | "low";
  status: "pending" | "reviewing" | "approved" | "rejected";
  reviewerNote?: string;
  reviewedAt?: Date;
  reviewedBy?: string;
  knowledgeBaseUpdated?: boolean;
  conversationMessages: ChatMessage[];
}

// ============ 模拟数据生成 ============

const generateMockTickets = (): CorrectionTicket[] => {
  const names = ["张伟", "李娜", "王强", "陈明", "刘洋", "赵静", "周杰", "吴敏"];
  const regions = ["华东", "华南", "华北", "西南", "华中"];
  const companies = ["星巴克华东区", "肯德基上海分公司", "海底捞北京总部", "西贝莜面村", "外婆家餐饮", "呷哺呷哺", "老乡鸡"];

  const errorCategories: CorrectionTicket["errorCategory"][] = ["product", "pricing", "competitor", "script", "logistics", "other"];
  const priorities: CorrectionTicket["priority"][] = ["high", "medium", "low"];
  const statuses: CorrectionTicket["status"][] = ["pending", "reviewing", "approved", "rejected"];

  const questions = [
    "琥珀炸鸡酱的保质期是多久？",
    "蜂蜜芥末酱的建议零售价是多少？",
    "和正大甜辣酱相比，我们的优势在哪？",
    "华东地区的配送时效是几天？",
    "炸鸡酱系列有哪些口味可选？",
    "芝士酱适合什么场景？",
    "批量采购500箱以上有什么优惠？",
    "美味源甜辣酱的主要卖点是什么？",
  ];

  const wrongAnswers = [
    "琥珀炸鸡酱的保质期是6个月。",
    "蜂蜜芥末酱的建议零售价是每公斤28元。",
    "我们的产品与正大甜辣酱品质基本持平。",
    "华东地区配送时效为5-7个工作日。",
    "炸鸡酱系列目前只有琥珀酱和糖醋酱两款。",
    "芝士酱只适合做热狗。",
    "500箱以上统一享受9折优惠。",
    "美味源甜辣酱主打的是传统口味。",
  ];

  const corrections = [
    "正确答案：琥珀炸鸡酱保质期是12个月，不是6个月。",
    "正确答案：蜂蜜芥末酱建议零售价是每公斤58元，28元是批发价。",
    "正确答案：美味源甜辣酱采用天然辣椒提取，正大含人工色素，品质差异明显。",
    "正确答案：华东仓配送时效是3日达，不是5-7天。",
    "正确答案：炸鸡酱系列有多款，包括琥珀炸鸡酱、糖醋炸鸡酱、蜂蜜芥末酱等。",
    "正确答案：芝士酱适合炸鸡、热狗、三明治等多种场景，不只是热狗。",
    "正确答案：500箱享85折，不是9折。阶梯是100箱9折、500箱85折、1000箱8折。",
    "正确答案：美味源甜辣酱主打天然辣椒提取、色泽红亮自然、保质期12个月。",
  ];

  const errorDescriptions = [
    "保质期信息错误，可能导致客户误判库存周期",
    "价格信息有误，会影响客户采购决策",
    "竞品对比数据不准确，削弱了我们的竞争优势表述",
    "配送时效信息过时，实际已经优化",
    "产品线信息不完整，漏掉了几款重要产品",
    "合规信息错误，可能丢失清真餐厅客户",
    "折扣政策描述错误，可能影响大客户谈判",
    "产品卖点定位不够准确，需要更新话术",
  ];

  const tickets: CorrectionTicket[] = [];
  const now = new Date();

  for (let i = 0; i < 48; i++) {
    const submittedAt = new Date(now.getTime() - Math.random() * 14 * 24 * 60 * 60 * 1000);
    const status = statuses[Math.floor(Math.random() * statuses.length)];
    const questionIndex = i % questions.length;

    // Generate conversation messages
    const messages: ChatMessage[] = [
      {
        id: `msg-${i}-1`,
        role: "user",
        content: questions[questionIndex],
        timestamp: new Date(submittedAt.getTime() - 10 * 60 * 1000),
      },
      {
        id: `msg-${i}-2`,
        role: "assistant",
        content: wrongAnswers[questionIndex],
        timestamp: new Date(submittedAt.getTime() - 9 * 60 * 1000),
      },
      {
        id: `msg-${i}-3`,
        role: "user",
        content: "好的，那针对这个客户，你有什么推荐话术吗？",
        timestamp: new Date(submittedAt.getTime() - 7 * 60 * 1000),
      },
      {
        id: `msg-${i}-4`,
        role: "assistant",
        content: "根据客户画像，建议您可以这样说：「我们的产品在品质和稳定性上都有保障，很多同类型餐厅都在使用，反馈都很好。」",
        timestamp: new Date(submittedAt.getTime() - 6 * 60 * 1000),
      },
    ];

    const ticket: CorrectionTicket = {
      id: `ticket-${i}`,
      ticketNumber: `JC${String(2024001 + i).padStart(7, "0")}`,
      submitter: {
        name: names[Math.floor(Math.random() * names.length)],
        region: regions[Math.floor(Math.random() * regions.length)],
        company: companies[Math.floor(Math.random() * companies.length)],
      },
      submittedAt,
      originalQuestion: questions[questionIndex],
      aiAnswer: wrongAnswers[questionIndex],
      errorDescription: errorDescriptions[questionIndex],
      suggestedCorrection: corrections[questionIndex],
      errorCategory: errorCategories[Math.floor(Math.random() * errorCategories.length)],
      priority: priorities[Math.floor(Math.random() * priorities.length)],
      status,
      conversationMessages: messages,
    };

    if (status === "approved" || status === "rejected") {
      ticket.reviewedAt = new Date(submittedAt.getTime() + Math.random() * 2 * 24 * 60 * 60 * 1000);
      ticket.reviewedBy = "管理员";
      ticket.reviewerNote = status === "approved" 
        ? "已确认错误，将更新知识库相关条目。" 
        : "经核实，AI回答符合当时的产品信息，已更新最新数据。";
      if (status === "approved") {
        ticket.knowledgeBaseUpdated = Math.random() > 0.3;
      }
    }

    tickets.push(ticket);
  }

  return tickets.sort((a, b) => b.submittedAt.getTime() - a.submittedAt.getTime());
};

const mockTickets = generateMockTickets();

// ============ 筛选类型 ============

type StatusFilter = "all" | "pending" | "reviewing" | "approved" | "rejected";
type TimeFilter = "all" | "today" | "week" | "month";
type CategoryFilter = "all" | "product" | "pricing" | "competitor" | "script" | "logistics" | "other";
type PriorityFilter = "all" | "high" | "medium" | "low";

// ============ 工具函数 ============

const getCategoryLabel = (category: CorrectionTicket["errorCategory"]) => {
  const labels = {
    product: "产品信息",
    pricing: "价格政策",
    competitor: "竞品对比",
    script: "话术建议",
    logistics: "配送物流",
    other: "其他",
  };
  return labels[category];
};

const getStatusConfig = (status: CorrectionTicket["status"]) => {
  const configs = {
    pending: { label: "待审核", color: "bg-amber-100 text-amber-700", icon: ClockIcon },
    reviewing: { label: "审核中", color: "bg-blue-100 text-blue-700", icon: ExclamationIcon },
    approved: { label: "已采纳", color: "bg-green-100 text-green-700", icon: CheckCircleIcon },
    rejected: { label: "已驳回", color: "bg-gray-100 text-gray-600", icon: XCircleIcon },
  };
  return configs[status];
};

const getPriorityConfig = (priority: CorrectionTicket["priority"]) => {
  const configs = {
    high: { label: "高", color: "text-red-600 bg-red-50" },
    medium: { label: "中", color: "text-amber-600 bg-amber-50" },
    low: { label: "低", color: "text-gray-500 bg-gray-50" },
  };
  return configs[priority];
};

// ============ 工单详情弹窗 ============

const TicketDetailModal: React.FC<{
  ticket: CorrectionTicket;
  onClose: () => void;
  onUpdateStatus: (ticketId: string, status: CorrectionTicket["status"], note: string) => void;
}> = ({ ticket, onClose, onUpdateStatus }) => {
  const [reviewNote, setReviewNote] = useState(ticket.reviewerNote || "");
  const statusConfig = getStatusConfig(ticket.status);
  const priorityConfig = getPriorityConfig(ticket.priority);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("zh-CN", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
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
            <ClipboardCheckIcon className="w-4 h-4 text-primary" />
            <span className="text-xs font-bold text-primary tracking-wider uppercase">工单详情</span>
          </div>
          <span className="text-sm text-muted-foreground ml-2">{ticket.ticketNumber}</span>
        </div>
        <div className={`px-3 py-1.5 rounded-lg text-sm font-medium ${statusConfig.color}`}>
          {statusConfig.label}
        </div>
      </header>

      {/* Content */}
      <div className="flex-1 overflow-auto custom-scrollbar">
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* 左侧：对话上下文 */}
            <div className="space-y-4">
              <div className="glass rounded-xl p-5">
                <h3 className="text-sm font-medium text-foreground mb-4 flex items-center gap-2">
                  <ChatIcon className="w-4 h-4 text-muted-foreground" />
                  原始对话上下文
                </h3>
                <div className="space-y-3">
                  {ticket.conversationMessages.map((message, idx) => (
                    <div
                      key={message.id}
                      className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div className={`max-w-[85%] ${
                        idx === 1 ? "ring-2 ring-red-300 ring-offset-2" : ""
                      }`}>
                        <div className={`px-4 py-3 rounded-2xl text-sm ${
                          message.role === "user"
                            ? "bg-primary text-primary-foreground rounded-br-md"
                            : "bg-muted text-foreground rounded-bl-md"
                        }`}>
                          <p className="leading-relaxed whitespace-pre-wrap">{message.content}</p>
                        </div>
                        <div className={`text-xs text-muted-foreground mt-1 flex items-center gap-2 ${
                          message.role === "user" ? "justify-end" : "justify-start"
                        }`}>
                          <span>{formatTime(message.timestamp)}</span>
                          {idx === 1 && (
                            <span className="text-red-500 font-medium">← 被标记的回答</span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 右侧：纠错信息 + 处理 */}
            <div className="space-y-4">
              {/* 提交人信息 */}
              <div className="glass rounded-xl p-5">
                <h3 className="text-sm font-medium text-foreground mb-3 flex items-center gap-2">
                  <UserIcon className="w-4 h-4 text-muted-foreground" />
                  提交人信息
                </h3>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-medium">
                    {ticket.submitter.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-medium text-foreground">{ticket.submitter.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {ticket.submitter.company} · {ticket.submitter.region}
                    </div>
                  </div>
                  <div className="ml-auto text-sm text-muted-foreground">
                    {formatDate(ticket.submittedAt)}
                  </div>
                </div>
              </div>

              {/* 错误信息 */}
              <div className="glass rounded-xl p-5">
                <h3 className="text-sm font-medium text-foreground mb-3 flex items-center gap-2">
                  <ExclamationIcon className="w-4 h-4 text-muted-foreground" />
                  错误信息
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <span className="px-2 py-1 bg-muted rounded text-xs text-muted-foreground">
                      {getCategoryLabel(ticket.errorCategory)}
                    </span>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${priorityConfig.color}`}>
                      {priorityConfig.label}优先级
                    </span>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-1">错误描述</div>
                    <p className="text-sm text-foreground">{ticket.errorDescription}</p>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-1">AI 原回答</div>
                    <p className="text-sm text-foreground bg-red-50 p-3 rounded-lg border border-red-100">
                      {ticket.aiAnswer}
                    </p>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-1">建议的正确答案</div>
                    <p className="text-sm text-foreground bg-green-50 p-3 rounded-lg border border-green-100">
                      {ticket.suggestedCorrection}
                    </p>
                  </div>
                </div>
              </div>

              {/* 审核操作 */}
              <div className="glass rounded-xl p-5">
                <h3 className="text-sm font-medium text-foreground mb-3 flex items-center gap-2">
                  <ClipboardCheckIcon className="w-4 h-4 text-muted-foreground" />
                  审核处理
                </h3>
                
                {ticket.status === "approved" || ticket.status === "rejected" ? (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-sm">
                      <span className="text-muted-foreground">审核人：</span>
                      <span className="text-foreground">{ticket.reviewedBy}</span>
                      <span className="text-muted-foreground ml-2">
                        {ticket.reviewedAt && formatDate(ticket.reviewedAt)}
                      </span>
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground mb-1">审核备注</div>
                      <p className="text-sm text-foreground p-3 bg-muted/50 rounded-lg">
                        {ticket.reviewerNote}
                      </p>
                    </div>
                    {ticket.status === "approved" && (
                      <div className="flex items-center gap-2 text-sm">
                        <BookOpenIcon className="w-4 h-4 text-muted-foreground" />
                        <span className="text-muted-foreground">知识库更新：</span>
                        <span className={ticket.knowledgeBaseUpdated ? "text-green-600" : "text-amber-600"}>
                          {ticket.knowledgeBaseUpdated ? "已更新" : "待更新"}
                        </span>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div>
                      <label className="text-xs text-muted-foreground mb-1 block">审核备注</label>
                      <textarea
                        value={reviewNote}
                        onChange={(e) => setReviewNote(e.target.value)}
                        placeholder="请输入审核意见..."
                        className="w-full p-3 bg-muted/50 border border-border/50 rounded-lg text-sm resize-none h-24 focus:outline-none focus:ring-2 focus:ring-primary/30"
                      />
                    </div>
                    <div className="flex gap-3">
                      <button
                        onClick={() => onUpdateStatus(ticket.id, "approved", reviewNote)}
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 transition-colors"
                      >
                        <CheckCircleIcon className="w-4 h-4" />
                        采纳并更新知识库
                      </button>
                      <button
                        onClick={() => onUpdateStatus(ticket.id, "rejected", reviewNote)}
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-muted text-foreground rounded-lg text-sm font-medium hover:bg-muted/80 transition-colors"
                      >
                        <XCircleIcon className="w-4 h-4" />
                        驳回
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============ 主组件 ============

export const RulesManagementPage: React.FC<RulesManagementPageProps> = ({ onBack }) => {
  const [tickets, setTickets] = useState<CorrectionTicket[]>(mockTickets);
  const [selectedTicket, setSelectedTicket] = useState<CorrectionTicket | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [timeFilter, setTimeFilter] = useState<TimeFilter>("all");
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("all");
  const [priorityFilter, setPriorityFilter] = useState<PriorityFilter>("all");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  // 筛选工单
  const filteredTickets = useMemo(() => {
    let result = [...tickets];

    // 搜索
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (t) =>
          t.ticketNumber.toLowerCase().includes(query) ||
          t.submitter.name.toLowerCase().includes(query) ||
          t.originalQuestion.toLowerCase().includes(query) ||
          t.errorDescription.toLowerCase().includes(query)
      );
    }

    // 状态筛选
    if (statusFilter !== "all") {
      result = result.filter((t) => t.status === statusFilter);
    }

    // 时间筛选
    const now = new Date();
    if (timeFilter === "today") {
      const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      result = result.filter((t) => t.submittedAt >= startOfDay);
    } else if (timeFilter === "week") {
      const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      result = result.filter((t) => t.submittedAt >= weekAgo);
    } else if (timeFilter === "month") {
      const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
      result = result.filter((t) => t.submittedAt >= monthAgo);
    }

    // 类型筛选
    if (categoryFilter !== "all") {
      result = result.filter((t) => t.errorCategory === categoryFilter);
    }

    // 优先级筛选
    if (priorityFilter !== "all") {
      result = result.filter((t) => t.priority === priorityFilter);
    }

    return result;
  }, [tickets, searchQuery, statusFilter, timeFilter, categoryFilter, priorityFilter]);

  // 分页
  const totalPages = Math.ceil(filteredTickets.length / itemsPerPage);
  const paginatedTickets = filteredTickets.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // 统计数据
  const stats = useMemo(() => {
    const pending = tickets.filter((t) => t.status === "pending").length;
    const reviewing = tickets.filter((t) => t.status === "reviewing").length;
    const approved = tickets.filter((t) => t.status === "approved").length;
    const rejected = tickets.filter((t) => t.status === "rejected").length;
    const thisWeek = tickets.filter((t) => {
      const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
      return t.submittedAt >= weekAgo;
    }).length;
    return { pending, reviewing, approved, rejected, thisWeek, total: tickets.length };
  }, [tickets]);

  const formatDate = (date: Date) => {
    const now = new Date();
    const diffDays = Math.floor((now.getTime() - date.getTime()) / (24 * 60 * 60 * 1000));
    
    if (diffDays === 0) {
      return `今天 ${date.toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" })}`;
    } else if (diffDays === 1) {
      return "昨天";
    } else if (diffDays < 7) {
      return `${diffDays} 天前`;
    }
    return date.toLocaleDateString("zh-CN", { month: "short", day: "numeric" });
  };

  const handleUpdateStatus = (ticketId: string, status: CorrectionTicket["status"], note: string) => {
    setTickets((prev) =>
      prev.map((t) =>
        t.id === ticketId
          ? {
              ...t,
              status,
              reviewerNote: note,
              reviewedAt: new Date(),
              reviewedBy: "管理员",
              knowledgeBaseUpdated: status === "approved" ? false : undefined,
            }
          : t
      )
    );
    setSelectedTicket(null);
  };

  if (selectedTicket) {
    return (
      <TicketDetailModal
        ticket={selectedTicket}
        onClose={() => setSelectedTicket(null)}
        onUpdateStatus={handleUpdateStatus}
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
            <ClipboardCheckIcon className="w-4 h-4 text-primary" />
            <span className="text-xs font-bold text-primary tracking-wider uppercase">答案纠错</span>
          </div>
        </div>
      </header>

      {/* 统计卡片 */}
      <div className="px-4 md:px-8 py-4 border-b border-border/40 flex-shrink-0">
        <div className="flex gap-4 overflow-x-auto pb-2">
          <div className="glass rounded-xl px-5 py-3 min-w-[120px]">
            <div className="text-2xl font-bold text-amber-600">{stats.pending}</div>
            <div className="text-xs text-muted-foreground">待审核</div>
          </div>
          <div className="glass rounded-xl px-5 py-3 min-w-[120px]">
            <div className="text-2xl font-bold text-blue-600">{stats.reviewing}</div>
            <div className="text-xs text-muted-foreground">审核中</div>
          </div>
          <div className="glass rounded-xl px-5 py-3 min-w-[120px]">
            <div className="text-2xl font-bold text-green-600">{stats.approved}</div>
            <div className="text-xs text-muted-foreground">已采纳</div>
          </div>
          <div className="glass rounded-xl px-5 py-3 min-w-[120px]">
            <div className="text-2xl font-bold text-gray-500">{stats.rejected}</div>
            <div className="text-xs text-muted-foreground">已驳回</div>
          </div>
          <div className="glass rounded-xl px-5 py-3 min-w-[120px]">
            <div className="text-2xl font-bold text-foreground">{stats.thisWeek}</div>
            <div className="text-xs text-muted-foreground">本周新增</div>
          </div>
          <div className="glass rounded-xl px-5 py-3 min-w-[120px]">
            <div className="text-2xl font-bold text-foreground">{stats.total}</div>
            <div className="text-xs text-muted-foreground">总工单数</div>
          </div>
        </div>
      </div>

      {/* 筛选栏 */}
      <div className="px-4 md:px-8 py-4 border-b border-border/40 flex-shrink-0">
        <div className="flex flex-wrap items-center gap-3">
          {/* 搜索框 */}
          <div className="flex-1 min-w-[200px] max-w-md relative">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="搜索工单号、提交人、问题内容..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-10 pr-4 py-2 bg-muted/50 border border-border/50 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>

          {/* 状态筛选 */}
          <div className="flex items-center gap-2">
            <FilterIcon className="w-4 h-4 text-muted-foreground" />
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value as StatusFilter);
                setCurrentPage(1);
              }}
              className="px-3 py-2 bg-muted/50 border border-border/50 rounded-xl text-sm focus:outline-none"
            >
              <option value="all">全部状态</option>
              <option value="pending">待审核</option>
              <option value="reviewing">审核中</option>
              <option value="approved">已采纳</option>
              <option value="rejected">已驳回</option>
            </select>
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
              className="px-3 py-2 bg-muted/50 border border-border/50 rounded-xl text-sm focus:outline-none"
            >
              <option value="all">全部时间</option>
              <option value="today">今天</option>
              <option value="week">近 7 天</option>
              <option value="month">近 30 天</option>
            </select>
          </div>

          {/* 类型筛选 */}
          <div className="flex items-center gap-2">
            <TagIcon className="w-4 h-4 text-muted-foreground" />
            <select
              value={categoryFilter}
              onChange={(e) => {
                setCategoryFilter(e.target.value as CategoryFilter);
                setCurrentPage(1);
              }}
              className="px-3 py-2 bg-muted/50 border border-border/50 rounded-xl text-sm focus:outline-none"
            >
              <option value="all">全部类型</option>
              <option value="product">产品信息</option>
              <option value="pricing">价格政策</option>
              <option value="competitor">竞品对比</option>
              <option value="script">话术建议</option>
              <option value="logistics">配送物流</option>
              <option value="other">其他</option>
            </select>
          </div>

          {/* 优先级筛选 */}
          <select
            value={priorityFilter}
            onChange={(e) => {
              setPriorityFilter(e.target.value as PriorityFilter);
              setCurrentPage(1);
            }}
            className="px-3 py-2 bg-muted/50 border border-border/50 rounded-xl text-sm focus:outline-none"
          >
            <option value="all">全部优先级</option>
            <option value="high">高优先级</option>
            <option value="medium">中优先级</option>
            <option value="low">低优先级</option>
          </select>
        </div>
      </div>

      {/* 工单列表 */}
      <div className="flex-1 overflow-auto custom-scrollbar">
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-4">
          {paginatedTickets.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
              <ClipboardCheckIcon className="w-12 h-12 mb-4" />
              <p>没有找到符合条件的工单</p>
            </div>
          ) : (
            <div className="space-y-2">
              {paginatedTickets.map((ticket) => {
                const statusConfig = getStatusConfig(ticket.status);
                const priorityConfig = getPriorityConfig(ticket.priority);
                const StatusIconComponent = statusConfig.icon;

                return (
                  <div
                    key={ticket.id}
                    onClick={() => setSelectedTicket(ticket)}
                    className="glass rounded-xl p-4 hover:bg-muted/50 cursor-pointer transition-all group"
                  >
                    <div className="flex items-center gap-4">
                      {/* 状态图标 */}
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${statusConfig.color}`}>
                        <StatusIconComponent className="w-5 h-5" />
                      </div>

                      {/* 主要信息 */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 mb-1">
                          <span className="text-xs text-muted-foreground font-mono">{ticket.ticketNumber}</span>
                          <span className="text-sm font-medium text-foreground">{ticket.submitter.name}</span>
                          <span className="text-xs text-muted-foreground">{ticket.submitter.region}</span>
                          <span className={`px-1.5 py-0.5 rounded text-xs ${priorityConfig.color}`}>
                            {priorityConfig.label}
                          </span>
                        </div>
                        <p className="text-sm text-foreground truncate group-hover:text-primary transition-colors">
                          {ticket.originalQuestion}
                        </p>
                        <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                          <span className="px-1.5 py-0.5 bg-muted rounded">{getCategoryLabel(ticket.errorCategory)}</span>
                          <span>{formatDate(ticket.submittedAt)}</span>
                        </div>
                      </div>

                      {/* 状态标签 */}
                      <div className={`px-3 py-1.5 rounded-lg text-xs font-medium ${statusConfig.color}`}>
                        {statusConfig.label}
                      </div>

                      <ChevronRightIcon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* 分页 */}
      {totalPages > 1 && (
        <div className="px-4 md:px-8 py-4 border-t border-border/40 flex-shrink-0">
          <div className="flex items-center justify-between">
            <div className="text-sm text-muted-foreground">
              显示 {(currentPage - 1) * itemsPerPage + 1} - {Math.min(currentPage * itemsPerPage, filteredTickets.length)} 条，共 {filteredTickets.length} 条
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="p-2 rounded-lg hover:bg-muted disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeftIcon className="w-5 h-5" />
              </button>
              
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum: number;
                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else if (currentPage <= 3) {
                  pageNum = i + 1;
                } else if (currentPage >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = currentPage - 2 + i;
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
