"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import ReactMarkdown, { Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { SendIcon, SparklesIcon, MicrophoneIcon } from "@/shared/ui/Icon";
import { findDemoResponse, demoQuestions } from "@/data/demoResponses";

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

export const MobileChat: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);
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
        className="rounded-lg shadow-md max-w-[120px] inline-block mr-1.5 mb-1.5 border border-border/30 cursor-pointer active:opacity-80"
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
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`;
    }
  }, [input]);

  const sendMessage = async (messageContent?: string) => {
    const content = messageContent || input.trim();
    if (!content || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content,
      timestamp: Date.now(),
    };

    setInput("");
    setShowSuggestions(false);
    if (textareaRef.current) textareaRef.current.style.height = "auto";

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
    const demoResponse = findDemoResponse(content);
    
    const fullResponse = demoResponse || `你好！我是亨氏 Food Service AI 助手。

我可以帮助您：
- **客户拜访准备**：整理客户画像、增售机会分析
- **产品推荐**：根据客户需求推荐合适产品
- **销售话术**：生成专业的销售话术
- **竞品分析**：竞品对比和切入策略
- **市场趋势**：餐饮行业最新趋势洞察

试试问我："明天要去拜访KCOOKING，帮我准备一下"`;

    let currentIndex = 0;

    const streamInterval = setInterval(() => {
      if (currentIndex < fullResponse.length) {
        const chunk = fullResponse.slice(currentIndex, currentIndex + 5);
        currentIndex += 5;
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
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === aiMessageId ? { ...msg, isStreaming: false } : msg
          )
        );
      }
    }, 30);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  // 快捷问题建议
  const suggestions = demoQuestions.slice(0, 4);

  return (
    <div className="flex flex-col h-full pb-20">
      {/* 顶部 Header */}
      <header className="glass-strong px-4 py-3 flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center shadow-md">
          <SparklesIcon className="w-5 h-5 text-primary-foreground" />
        </div>
        <div className="flex-1">
          <h1 className="text-sm font-bold text-foreground">HEINZ AI 助手</h1>
          <p className="text-[10px] text-muted-foreground">
            {isLoading ? "正在输入..." : "在线"}
          </p>
        </div>
      </header>

      {/* 消息列表 */}
      <div className="flex-1 overflow-y-auto px-4 py-4 custom-scrollbar">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center px-4">
            {/* Hero */}
            <div className="relative mb-6">
              <div className="absolute inset-0 bg-primary rounded-2xl blur-xl opacity-40 scale-110 animate-pulse-slow"></div>
              <div className="relative w-16 h-16 bg-primary/80 rounded-2xl flex items-center justify-center rotate-3 shadow-lg">
                <SparklesIcon className="w-8 h-8 text-primary-foreground" />
              </div>
            </div>

            <h2 className="text-2xl font-bold text-foreground mb-2">你好！</h2>
            <p className="text-sm text-muted-foreground mb-6 max-w-[260px]">
              我是亨氏 AI 助手，可以帮助您进行客户拜访准备、产品推荐等
            </p>

            {/* 快捷问题 */}
            {showSuggestions && (
              <div className="w-full space-y-2">
                <p className="text-xs text-muted-foreground mb-2">试试问我：</p>
                {suggestions.map((question, idx) => (
                  <button
                    key={idx}
                    onClick={() => sendMessage(question)}
                    className="w-full text-left p-3 rounded-xl bg-card/80 border border-border/30 text-sm text-foreground hover:bg-card transition-colors line-clamp-2"
                  >
                    {question}
                  </button>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2 ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {/* AI 头像 */}
                {msg.role === "assistant" && (
                  <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center flex-shrink-0 shadow-sm">
                    <SparklesIcon className="w-3.5 h-3.5 text-primary-foreground" />
                  </div>
                )}

                {/* 消息气泡 */}
                <div className="flex flex-col">
                  <div
                    className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl shadow-sm ${
                      msg.role === "user"
                        ? "bg-primary text-primary-foreground rounded-br-md"
                        : "bg-white dark:bg-zinc-800 text-foreground border border-border/50 rounded-bl-md"
                    }`}
                  >
                    {msg.role === "assistant" ? (
                      <div className="prose prose-sm dark:prose-invert max-w-none prose-headings:text-foreground prose-headings:font-semibold prose-headings:text-sm prose-p:text-foreground prose-p:text-sm prose-p:leading-relaxed prose-p:my-1 prose-strong:text-foreground prose-li:text-foreground prose-li:text-sm prose-li:my-0.5 prose-table:text-sm prose-th:text-foreground prose-th:bg-muted/50 prose-th:px-2 prose-th:py-1 prose-td:text-foreground prose-td:px-2 prose-td:py-1 prose-code:text-xs prose-code:bg-zinc-100 dark:prose-code:bg-zinc-700 prose-code:px-1 prose-code:py-0.5 prose-code:rounded prose-pre:text-xs prose-pre:bg-zinc-100 dark:prose-pre:bg-zinc-800">
                        <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
                          {msg.content}
                        </ReactMarkdown>
                      </div>
                    ) : (
                      <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                    )}
                    {msg.isStreaming && (
                      <span className="inline-flex gap-0.5 ml-1">
                        <span className="w-1 h-1 bg-current rounded-full typing-dot"></span>
                        <span className="w-1 h-1 bg-current rounded-full typing-dot"></span>
                        <span className="w-1 h-1 bg-current rounded-full typing-dot"></span>
                      </span>
                    )}
                  </div>
                  
                  {/* AI 回复的赞/踩按钮 */}
                  {msg.role === "assistant" && !msg.isStreaming && (
                    <div className="flex items-center gap-1 mt-1.5 ml-0.5">
                      <button
                        onClick={() => handleLike(msg.id)}
                        className={`p-1 rounded-md transition-all ${
                          feedbacks[msg.id]?.type === "like"
                            ? "text-green-500 bg-green-50 dark:bg-green-900/20"
                            : "text-muted-foreground active:text-green-500 active:bg-green-50"
                        }`}
                      >
                        <ThumbUpIcon className="w-3.5 h-3.5" filled={feedbacks[msg.id]?.type === "like"} />
                      </button>
                      <button
                        onClick={() => handleDislikeClick(msg.id)}
                        className={`p-1 rounded-md transition-all ${
                          feedbacks[msg.id]?.type === "dislike"
                            ? "text-red-500 bg-red-50 dark:bg-red-900/20"
                            : "text-muted-foreground active:text-red-500 active:bg-red-50"
                        }`}
                      >
                        <ThumbDownIcon className="w-3.5 h-3.5" filled={feedbacks[msg.id]?.type === "dislike"} />
                      </button>
                      {feedbacks[msg.id]?.type === "like" && (
                        <span className="text-[10px] text-green-500 ml-0.5">感谢！</span>
                      )}
                      {feedbacks[msg.id]?.type === "dislike" && (
                        <span className="text-[10px] text-red-500 ml-0.5">已收到</span>
                      )}
                    </div>
                  )}
                </div>

                {/* 用户头像 */}
                {msg.role === "user" && (
                  <div className="w-7 h-7 rounded-lg bg-zinc-700 flex items-center justify-center flex-shrink-0 shadow-sm">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="currentColor"
                      className="w-3.5 h-3.5 text-white"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
                      />
                    </svg>
                  </div>
                )}
              </div>
            ))}
            <div ref={messagesEndRef} className="h-2" />
          </div>
        )}
      </div>

      {/* 输入区域 */}
      <div className="px-3 py-2 glass-strong border-t border-border/30">
        <div className="flex items-end gap-2">
          <div className="flex-1 relative">
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="输入消息..."
              className="w-full bg-muted/50 rounded-2xl px-4 py-2.5 pr-10 text-sm text-foreground placeholder:text-muted-foreground resize-none focus:outline-none focus:ring-2 focus:ring-primary/30 max-h-[100px]"
              rows={1}
            />
            <button className="absolute right-2 bottom-2 p-1.5 text-muted-foreground hover:text-foreground transition-colors">
              <MicrophoneIcon className="w-4 h-4" />
            </button>
          </div>
          <button
            onClick={() => sendMessage()}
            disabled={!input.trim() || isLoading}
            className={`
              p-2.5 rounded-xl flex-shrink-0 transition-all
              ${
                input.trim() && !isLoading
                  ? "bg-primary text-primary-foreground shadow-md shadow-primary/30"
                  : "bg-muted text-muted-foreground"
              }
            `}
          >
            <SendIcon className="w-5 h-5" />
          </button>
        </div>
      </div>
      
      {/* ===== 图片预览模态框 ===== */}
      {previewImage && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
          onClick={() => setPreviewImage(null)}
        >
          <div className="relative bg-white dark:bg-zinc-900 rounded-2xl shadow-2xl p-3 w-[85vw] max-h-[80vh] overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setPreviewImage(null)}
              className="absolute top-1.5 right-1.5 p-1.5 text-muted-foreground active:text-foreground bg-muted/50 active:bg-muted rounded-full z-10"
            >
              <CloseIcon className="w-5 h-5" />
            </button>
            <img
              src={previewImage}
              alt="预览图片"
              className="w-full max-h-[73vh] object-contain rounded-lg"
            />
          </div>
        </div>
      )}
      
      {/* ===== 踩的原因输入对话框 ===== */}
      {dislikeModal.isOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/50"
          onClick={cancelDislike}
        >
          <div 
            className="bg-white dark:bg-zinc-800 rounded-t-2xl shadow-2xl p-5 w-full max-w-md border-t border-border/50 animate-slide-in-bottom"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-10 h-1 bg-muted rounded-full mx-auto mb-4"></div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-base font-semibold text-foreground">反馈原因</h3>
              <button
                onClick={cancelDislike}
                className="p-1 text-muted-foreground active:text-foreground rounded-lg"
              >
                <CloseIcon className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-muted-foreground mb-3">
              请告诉我们这个回答有什么问题：
            </p>
            <textarea
              value={dislikeReason}
              onChange={(e) => setDislikeReason(e.target.value)}
              placeholder="例如：信息不准确、回答不完整..."
              className="w-full h-20 px-3 py-2 border border-border rounded-xl bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
              autoFocus
            />
            <div className="flex gap-3 mt-4">
              <button
                onClick={cancelDislike}
                className="flex-1 py-2.5 text-sm text-muted-foreground bg-muted/50 rounded-xl active:bg-muted"
              >
                取消
              </button>
              <button
                onClick={submitDislike}
                className="flex-1 py-2.5 text-sm bg-primary text-primary-foreground rounded-xl active:bg-primary/90 font-medium"
              >
                提交
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
