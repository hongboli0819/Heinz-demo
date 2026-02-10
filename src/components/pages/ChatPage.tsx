"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import ReactMarkdown, { Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { SendIcon, SparklesIcon, PanelLeftIcon } from "@/shared/ui/Icon";
import { menuItems } from "@/shared/ui/Sidebar";
import { useAppShell } from "@/components/layout/AppShell";
import { DashboardPage } from "./DashboardPage";
import { MaterialLibraryPage } from "./MaterialLibraryPage";
import { ContentAnalysisPage } from "./ContentAnalysisPage";
import { StrategyInsightsPage } from "./StrategyInsightsPage";
import { AccountsPage } from "./AccountsPage";
import { RulesManagementPage } from "./RulesManagementPage";
import { findDemoResponse } from "@/data/demoResponses";

// 消息类型
interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: number;
  isStreaming?: boolean;
}

// 反馈类型
interface MessageFeedback {
  type: "like" | "dislike" | null;
  reason?: string;
}

// 赞/踩图标组件
const ThumbUpIcon: React.FC<{ className?: string; filled?: boolean }> = ({ className, filled }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill={filled ? "currentColor" : "none"} viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6.633 10.5c.806 0 1.533-.446 2.031-1.08a9.041 9.041 0 012.861-2.4c.723-.384 1.35-.956 1.653-1.715a4.498 4.498 0 00.322-1.672V3a.75.75 0 01.75-.75A2.25 2.25 0 0116.5 4.5c0 1.152-.26 2.243-.723 3.218-.266.558.107 1.282.725 1.282h3.126c1.026 0 1.945.694 2.054 1.715.045.422.068.85.068 1.285a11.95 11.95 0 01-2.649 7.521c-.388.482-.987.729-1.605.729H13.48c-.483 0-.964-.078-1.423-.23l-3.114-1.04a4.501 4.501 0 00-1.423-.23H5.904M14.25 9h2.25M5.904 18.75c.083.205.173.405.27.602.197.4-.078.898-.523.898h-.908c-.889 0-1.713-.518-1.972-1.368a12 12 0 01-.521-3.507c0-1.553.295-3.036.831-4.398C3.387 10.203 4.167 9.75 5 9.75h1.053c.472 0 .745.556.5.96a8.958 8.958 0 00-1.302 4.665c0 1.194.232 2.333.654 3.375z" />
  </svg>
);

const ThumbDownIcon: React.FC<{ className?: string; filled?: boolean }> = ({ className, filled }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill={filled ? "currentColor" : "none"} viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 15h2.25m8.024-9.75c.011.05.028.1.052.148.591 1.2.924 2.55.924 3.977a8.96 8.96 0 01-.999 4.125m.023-8.25c-.076-.365.183-.75.575-.75h.908c.889 0 1.713.518 1.972 1.368.339 1.11.521 2.287.521 3.507 0 1.553-.295 3.036-.831 4.398C20.613 14.547 19.833 15 19 15h-1.053c-.472 0-.745-.556-.5-.96a8.95 8.95 0 00.303-.54m.023-8.25H16.48a4.5 4.5 0 01-1.423-.23l-3.114-1.04a4.5 4.5 0 00-1.423-.23H6.504c-.618 0-1.217.247-1.605.729A11.95 11.95 0 002.25 12c0 .434.023.863.068 1.285C2.427 14.306 3.346 15 4.372 15h3.126c.618 0 .991.724.725 1.282A7.471 7.471 0 007.5 19.5a2.25 2.25 0 002.25 2.25.75.75 0 00.75-.75v-.633c0-.573.11-1.14.322-1.672.304-.76.93-1.33 1.653-1.715a9.04 9.04 0 002.86-2.4c.498-.634 1.226-1.08 2.032-1.08h.384" />
  </svg>
);

// 关闭图标
const CloseIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

export const ChatPage: React.FC = () => {
  const {
    sidebarOpen,
    setSidebarOpen,
    activeModule,
    setActiveModule,
    chatSessions,
    setChatSessions,
    currentSessionId,
    setCurrentSessionId,
  } = useAppShell();

  const [messages, setMessages] = useState<Message[]>([]);
  const [sessionId, setSessionId] = useState<string | null>(null);
  
  // 用于跟踪是否是内部更新（发送消息时创建的 session），避免 useEffect 覆盖消息
  const isInternalUpdateRef = useRef(false);
  
  // 当切换到历史对话时，加载对应的消息（只依赖 currentSessionId）
  useEffect(() => {
    // 如果是内部更新（发送消息时创建的 session），跳过加载
    if (isInternalUpdateRef.current) {
      isInternalUpdateRef.current = false;
      return;
    }
    
    if (currentSessionId) {
      // 切换到历史对话
      const session = chatSessions.find(s => s.id === currentSessionId);
      if (session) {
        setMessages(session.messages as Message[]);
        setSessionId(currentSessionId);
      }
    } else {
      // 新对话（点击"新建对话"按钮）
      setMessages([]);
      setSessionId(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentSessionId]); // 只在 currentSessionId 变化时触发，不监听 chatSessions
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  
  // 图片预览状态
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  
  // 消息反馈状态
  const [feedbacks, setFeedbacks] = useState<Record<string, MessageFeedback>>({});
  
  // 踩的原因输入对话框状态
  const [dislikeModal, setDislikeModal] = useState<{ messageId: string; isOpen: boolean }>({ messageId: "", isOpen: false });
  const [dislikeReason, setDislikeReason] = useState("");
  
  // 处理点赞
  const handleLike = useCallback((messageId: string) => {
    setFeedbacks(prev => ({
      ...prev,
      [messageId]: { type: prev[messageId]?.type === "like" ? null : "like" }
    }));
  }, []);
  
  // 处理点踩 - 打开输入原因对话框
  const handleDislikeClick = useCallback((messageId: string) => {
    setDislikeModal({ messageId, isOpen: true });
    setDislikeReason("");
  }, []);
  
  // 提交踩的原因
  const submitDislike = useCallback(() => {
    if (dislikeModal.messageId) {
      setFeedbacks(prev => ({
        ...prev,
        [dislikeModal.messageId]: { type: "dislike", reason: dislikeReason || undefined }
      }));
      setDislikeModal({ messageId: "", isOpen: false });
      setDislikeReason("");
    }
  }, [dislikeModal.messageId, dislikeReason]);
  
  // 取消踩
  const cancelDislike = useCallback(() => {
    setDislikeModal({ messageId: "", isOpen: false });
    setDislikeReason("");
  }, []);
  
  // 自定义 Markdown 图片组件 - 点击可放大
  const markdownComponents: Components = {
    img: ({ src, alt }) => (
      <img
        src={typeof src === "string" ? src : undefined}
        alt={alt || ""}
        className="rounded-lg shadow-md max-w-[200px] inline-block mr-2 mb-2 border border-border/30 cursor-pointer hover:opacity-90 hover:scale-[1.02] transition-all"
        onClick={() => typeof src === "string" && setPreviewImage(src)}
      />
    )
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 150)}px`;
    }
  }, [input]);

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input.trim(),
      timestamp: Date.now(),
    };

    const isFirstMessage = messages.length === 0;
    const messageContent = input.trim();
    
    setInput("");
    if (textareaRef.current) textareaRef.current.style.height = "auto";

    // 如果是第一条消息，创建新的对话历史
    let currentSession = sessionId;
    if (isFirstMessage) {
      const newSessionId = Date.now().toString();
      const newSession = {
        id: newSessionId,
        title: messageContent.length > 30 ? messageContent.slice(0, 30) + "..." : messageContent,
        messages: [] as Message[],
        createdAt: Date.now(),
      };
      // 标记为内部更新，避免 useEffect 覆盖消息
      isInternalUpdateRef.current = true;
      setChatSessions(prev => [newSession, ...prev]);
      setCurrentSessionId(newSessionId);
      setSessionId(newSessionId);
      currentSession = newSessionId;
    }

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    // 模拟 AI 响应
    const aiMessageId = (Date.now() + 1).toString();
    const aiMessage: Message = {
      id: aiMessageId,
      role: "assistant",
      content: "",
      timestamp: Date.now(),
      isStreaming: true,
    };

    setMessages((prev) => [...prev, aiMessage]);

    // 检查是否匹配Demo问题
    const demoResponse = findDemoResponse(userMessage.content);
    
    // 如果匹配到Demo回复，使用Demo回复；否则使用默认回复
    const fullResponse = demoResponse || `你好！我是亨氏 Food Service AI 助手。

我可以帮助您：
- 🎯 **客户拜访准备**：整理客户画像、增售机会分析
- 📦 **产品推荐**：根据客户需求推荐合适产品
- 💬 **销售话术**：生成专业的销售话术
- 🏆 **竞品分析**：竞品对比和切入策略
- 📊 **市场趋势**：餐饮行业最新趋势洞察

试试问我："明天要去拜访KCOOKING，帮我准备一下"`;
    let currentIndex = 0;

    const streamInterval = setInterval(() => {
      if (currentIndex < fullResponse.length) {
        const chunk = fullResponse.slice(currentIndex, currentIndex + 3);
        currentIndex += 3;
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === aiMessageId
              ? { ...msg, content: msg.content + chunk }
              : msg
          )
        );
      } else {
        clearInterval(streamInterval);
        setIsLoading(false);
        setMessages((prev) => {
          const updatedMessages = prev.map((msg) =>
            msg.id === aiMessageId ? { ...msg, isStreaming: false } : msg
          );
          
          // 更新对话历史中的消息
          if (currentSession) {
            setChatSessions(prevSessions => 
              prevSessions.map(s => 
                s.id === currentSession 
                  ? { ...s, messages: updatedMessages }
                  : s
              )
            );
          }
          
          return updatedMessages;
        });
      }
    }, 50);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  // 获取当前激活的模块信息
  const activeModuleInfo = activeModule
    ? menuItems.find((m) => m.id === activeModule)
    : null;

  // 如果是知识图谱模块，显示知识图谱页面
  if (activeModule === "materials") {
    return <MaterialLibraryPage onBack={() => setActiveModule(null)} />;
  }

  // 如果是数据看板模块，显示数据看板页面
  if (activeModule === "dashboard") {
    return <DashboardPage onBack={() => setActiveModule(null)} />;
  }

  // 如果是内容分析模块
  if (activeModule === "analysis") {
    return <ContentAnalysisPage onBack={() => setActiveModule(null)} />;
  }

  // 如果是策略洞察模块
  if (activeModule === "insights") {
    return <StrategyInsightsPage onBack={() => setActiveModule(null)} />;
  }

  // 如果是账号管理模块
  if (activeModule === "accounts") {
    return <AccountsPage onBack={() => setActiveModule(null)} />;
  }

  // 如果是规则管理模块
  if (activeModule === "rules") {
    return <RulesManagementPage onBack={() => setActiveModule(null)} />;
  }

  // 如果有激活的其他模块，显示"功能开发中"页面
  if (activeModule && activeModuleInfo) {
    const IconComponent = activeModuleInfo.icon;
    return (
      <>
        {/* Header */}
        <header className="h-16 flex items-center justify-between px-4 md:px-8 relative z-20 border-b border-border/40">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className={`p-2 -ml-2 text-muted-foreground hover:text-heinz-600 hover:bg-card/50 rounded-xl transition-all ${
                sidebarOpen ? "md:opacity-0 md:pointer-events-none" : "opacity-100"
              }`}
              aria-label="Toggle Menu"
            >
              <PanelLeftIcon className="w-5 h-5" />
            </button>

            {/* Module Badge */}
            <div
              className={`hidden md:flex items-center gap-2.5 px-4 py-2 glass rounded-full transition-all duration-500 ${
                !sidebarOpen ? "translate-x-0" : "-translate-x-2"
              }`}
            >
              <IconComponent className="w-4 h-4 text-heinz-600" />
              <span className="text-xs font-bold text-heinz-600 tracking-wider uppercase">
                {activeModuleInfo.name}
              </span>
            </div>
          </div>
        </header>

        {/* Module Content - 功能开发中 */}
        <div className="flex-1 flex flex-col items-center justify-center px-4">
          <div className="relative mb-10">
            <div className="absolute inset-0 bg-primary rounded-3xl blur-xl opacity-50 scale-110 animate-pulse-slow"></div>
            <div className="relative w-24 h-24 bg-primary/80 backdrop-blur-md rounded-3xl flex items-center justify-center rotate-3 transition-transform hover:rotate-6 duration-700 group shadow-lg shadow-primary/30 border border-card/40">
              <IconComponent className="w-10 h-10 text-primary-foreground group-hover:scale-110 transition-transform duration-300 drop-shadow-md" />
            </div>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight text-foreground">
            {activeModuleInfo.name}
          </h2>
          <p className="text-muted-foreground text-lg max-w-md text-center mb-6">
            功能开发中，敬请期待...
          </p>

          <div className="flex items-center gap-3 text-sm text-muted-foreground/70 mb-8">
            <div className="flex gap-1">
              <div className="w-2 h-2 bg-primary/60 rounded-full animate-pulse"></div>
              <div
                className="w-2 h-2 bg-primary/60 rounded-full animate-pulse"
                style={{ animationDelay: "0.2s" }}
              ></div>
              <div
                className="w-2 h-2 bg-primary/60 rounded-full animate-pulse"
                style={{ animationDelay: "0.4s" }}
              ></div>
            </div>
            <span>开发团队正在努力中</span>
          </div>

          <button
            onClick={() => setActiveModule(null)}
            className="px-6 py-3 bg-primary text-primary-foreground rounded-xl font-semibold shadow-lg shadow-primary/30 hover:scale-105 active:scale-95 transition-all"
          >
            返回对话
          </button>
        </div>
      </>
    );
  }

  // 正常的聊天页面
  return (
    <>
      {/* Header */}
      <header className="h-16 flex items-center justify-between px-4 md:px-8 relative z-20 border-b border-border/40">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className={`p-2 -ml-2 text-muted-foreground hover:text-heinz-600 hover:bg-card/50 rounded-xl transition-all ${
              sidebarOpen ? "md:opacity-0 md:pointer-events-none" : "opacity-100"
            }`}
            aria-label="Toggle Menu"
          >
            <PanelLeftIcon className="w-5 h-5" />
          </button>

          {/* Model Badge */}
          <div
            className={`hidden md:flex items-center gap-2.5 px-4 py-2 glass rounded-full transition-all duration-500 ${
              !sidebarOpen ? "translate-x-0" : "-translate-x-2"
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse-slow shadow-[0_0_8px_hsl(var(--primary)/0.8)]"></span>
            <span className="text-xs font-bold text-heinz-600 tracking-wider uppercase">
              HEINZ
            </span>
          </div>
        </div>
      </header>

      {/* Messages List */}
      <div className="flex-1 overflow-y-auto px-4 md:px-8 custom-scrollbar pt-8 pb-4 scroll-smooth">
        <div className="max-w-3xl mx-auto min-h-full flex flex-col">
          {messages.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center animate-fade-in px-4">
              {/* Hero Icon */}
              <div className="relative mb-10">
                <div className="absolute inset-0 bg-primary rounded-3xl blur-xl opacity-50 scale-110 animate-pulse-slow"></div>
                <div className="relative w-24 h-24 bg-primary/80 backdrop-blur-md rounded-3xl flex items-center justify-center rotate-3 transition-transform hover:rotate-6 duration-700 group shadow-lg shadow-primary/30 border border-card/40">
                  <SparklesIcon className="w-10 h-10 text-primary-foreground group-hover:scale-110 transition-transform duration-300 drop-shadow-md" />
                </div>
              </div>

              <h2 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight text-foreground">
                Hello.
              </h2>
              <p className="text-muted-foreground text-lg max-w-md">
                I&apos;m your AI assistant. Ask me anything in the input box below.
              </p>
            </div>
          ) : (
            <div className="py-4 space-y-6">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-3 ${
                    msg.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  {/* AI 头像 */}
                  {msg.role === "assistant" && (
                    <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center flex-shrink-0 shadow-md border-2 border-primary/30">
                      <SparklesIcon className="w-4 h-4 text-primary-foreground" />
                    </div>
                  )}
                  
                  {/* 消息气泡 */}
                  <div className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"}`}>
                    <div
                      className={`px-5 py-4 rounded-2xl shadow-sm ${
                        msg.role === "user"
                          ? "bg-primary text-primary-foreground max-w-[80%]"
                          : "bg-white dark:bg-zinc-800 text-foreground border border-border/50"
                      }`}
                    >
                      {msg.role === "assistant" ? (
                        <div className="prose prose-sm dark:prose-invert max-w-none prose-headings:text-foreground prose-headings:font-semibold prose-p:text-foreground prose-p:leading-relaxed prose-strong:text-foreground prose-table:text-foreground prose-th:text-foreground prose-th:bg-muted/50 prose-th:px-3 prose-th:py-2 prose-td:text-foreground prose-td:px-3 prose-td:py-2 prose-li:text-foreground prose-blockquote:text-foreground prose-blockquote:border-primary prose-code:text-foreground prose-code:bg-zinc-100 dark:prose-code:bg-zinc-700 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-pre:bg-zinc-100 dark:prose-pre:bg-zinc-800 prose-pre:text-foreground prose-pre:border prose-pre:border-border/50">
                          <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
                            {msg.content}
                          </ReactMarkdown>
                        </div>
                      ) : (
                        <p className="whitespace-pre-wrap">{msg.content}</p>
                      )}
                      {msg.isStreaming && (
                        <span className="inline-flex gap-1 ml-1">
                          <span className="w-1.5 h-1.5 bg-current rounded-full typing-dot"></span>
                          <span className="w-1.5 h-1.5 bg-current rounded-full typing-dot"></span>
                          <span className="w-1.5 h-1.5 bg-current rounded-full typing-dot"></span>
                        </span>
                      )}
                    </div>
                    
                    {/* AI 回复的赞/踩按钮 */}
                    {msg.role === "assistant" && !msg.isStreaming && (
                      <div className="flex items-center gap-1 mt-2 ml-1">
                        <button
                          onClick={() => handleLike(msg.id)}
                          className={`p-1.5 rounded-lg transition-all ${
                            feedbacks[msg.id]?.type === "like"
                              ? "text-green-500 bg-green-50 dark:bg-green-900/20"
                              : "text-muted-foreground hover:text-green-500 hover:bg-green-50 dark:hover:bg-green-900/20"
                          }`}
                          title="有帮助"
                        >
                          <ThumbUpIcon className="w-4 h-4" filled={feedbacks[msg.id]?.type === "like"} />
                        </button>
                        <button
                          onClick={() => handleDislikeClick(msg.id)}
                          className={`p-1.5 rounded-lg transition-all ${
                            feedbacks[msg.id]?.type === "dislike"
                              ? "text-red-500 bg-red-50 dark:bg-red-900/20"
                              : "text-muted-foreground hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20"
                          }`}
                          title="需要改进"
                        >
                          <ThumbDownIcon className="w-4 h-4" filled={feedbacks[msg.id]?.type === "dislike"} />
                        </button>
                        {feedbacks[msg.id]?.type === "like" && (
                          <span className="text-xs text-green-500 ml-1">感谢反馈！</span>
                        )}
                        {feedbacks[msg.id]?.type === "dislike" && (
                          <span className="text-xs text-red-500 ml-1">已收到反馈</span>
                        )}
                      </div>
                    )}
                  </div>
                  
                  {/* 用户头像 */}
                  {msg.role === "user" && (
                    <div className="w-9 h-9 rounded-xl bg-zinc-700 flex items-center justify-center flex-shrink-0 shadow-md border-2 border-zinc-600">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-white">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                      </svg>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
          <div ref={messagesEndRef} className="h-4" />
        </div>
      </div>

      {/* ===== 输入区域 ===== */}
      <div className="p-4 md:p-6 relative z-20">
        <div className="max-w-3xl mx-auto">
          <div className="relative flex items-end gap-3 glass-strong rounded-2xl p-2 transition-all duration-300 hover:border-primary/50 focus-within:border-primary focus-within:shadow-lg focus-within:shadow-primary/20 shadow-lg shadow-primary/10">
            {/* 玻璃高光 */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-card/50 to-transparent pointer-events-none"></div>
            <div className="absolute inset-x-4 top-0 h-[1px] bg-gradient-to-r from-transparent via-card to-transparent"></div>

            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type a message..."
              className="w-full bg-transparent border-none focus:ring-0 focus:outline-none resize-none max-h-48 text-foreground placeholder:text-muted-foreground px-4 py-3 leading-relaxed custom-scrollbar text-[15px] relative z-10"
              rows={1}
            />
            <button
              onClick={sendMessage}
              disabled={!input.trim() || isLoading}
              className={`
                p-3 rounded-xl flex-shrink-0 mb-0.5 mr-0.5 transition-all duration-300 ease-out relative z-10
                ${
                  input.trim() && !isLoading
                    ? "bg-primary text-primary-foreground hover:scale-105 active:scale-95 shadow-lg shadow-primary/40 font-semibold hover:bg-heinz-600"
                    : "bg-card/50 text-muted-foreground cursor-not-allowed backdrop-blur-sm"
                }
              `}
            >
              <SendIcon className="w-5 h-5" />
            </button>
          </div>
          <p className="text-center text-muted-foreground text-xs mt-3">
            HEINZ can make mistakes. Consider checking important information.
          </p>
        </div>
      </div>
      
      {/* ===== 图片预览模态框 ===== */}
      {previewImage && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in"
          onClick={() => setPreviewImage(null)}
        >
          <div className="relative bg-white dark:bg-zinc-900 rounded-2xl shadow-2xl p-4 w-[80vw] max-w-[800px] max-h-[85vh] overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setPreviewImage(null)}
              className="absolute top-2 right-2 p-1.5 text-muted-foreground hover:text-foreground bg-muted/50 hover:bg-muted rounded-full transition-all z-10"
            >
              <CloseIcon className="w-5 h-5" />
            </button>
            <img
              src={previewImage}
              alt="预览图片"
              className="w-full max-h-[78vh] object-contain rounded-lg"
            />
          </div>
        </div>
      )}
      
      {/* ===== 踩的原因输入对话框 ===== */}
      {dislikeModal.isOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-fade-in"
          onClick={cancelDislike}
        >
          <div 
            className="bg-white dark:bg-zinc-800 rounded-2xl shadow-2xl p-6 w-[90vw] max-w-md border border-border/50"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-foreground">反馈原因</h3>
              <button
                onClick={cancelDislike}
                className="p-1 text-muted-foreground hover:text-foreground rounded-lg hover:bg-muted/50 transition-all"
              >
                <CloseIcon className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              请告诉我们这个回答有什么问题，以便我们改进：
            </p>
            <textarea
              value={dislikeReason}
              onChange={(e) => setDislikeReason(e.target.value)}
              placeholder="例如：信息不准确、回答不完整、格式混乱..."
              className="w-full h-24 px-3 py-2 border border-border rounded-xl bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
              autoFocus
            />
            <div className="flex justify-end gap-3 mt-4">
              <button
                onClick={cancelDislike}
                className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-lg transition-all"
              >
                取消
              </button>
              <button
                onClick={submitDislike}
                className="px-4 py-2 text-sm bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-all font-medium"
              >
                提交反馈
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
