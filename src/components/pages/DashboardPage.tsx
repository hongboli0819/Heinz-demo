"use client";

import React, { useState, useMemo } from "react";
import { BackIcon } from "@/shared/ui/Icon";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  LineChart,
  Line,
  Legend,
} from "recharts";

interface DashboardPageProps {
  onBack: () => void;
}

// 时间范围类型
type TimeRange = "today" | "week" | "month" | "quarter" | "year";

// ============ 模拟数据 ============

// AI 使用效能数据
const getAIUsageStats = () => ({
  totalConversations: 12847,
  conversationsTrend: 23.5,
  activeUsers: 156,
  activeUsersTrend: 12.3,
  avgSessionDuration: 4.2, // 分钟
  durationTrend: 8.7,
  satisfactionRate: 87.6, // 百分比
  satisfactionTrend: 3.2,
  recommendationAdoption: 72.3, // 推荐采纳率
  adoptionTrend: 5.8,
  querySuccessRate: 94.2, // 查询成功率
  successTrend: 1.5,
});

// 功能使用分布
const getFunctionUsageData = () => [
  { name: "产品推荐", value: 3542, color: "#C4161C" },
  { name: "销售话术生成", value: 2876, color: "#E8A838" },
  { name: "竞品分析", value: 2134, color: "#4A90A4" },
  { name: "客户洞察", value: 1923, color: "#7B68EE" },
  { name: "市场趋势", value: 1456, color: "#50C878" },
  { name: "产品信息查询", value: 916, color: "#FF6B6B" },
];

// 知识库调用频次
const getKnowledgeBaseUsage = () => [
  { name: "产品信息库", calls: 4521, successRate: 96.2 },
  { name: "餐厅客户库", calls: 3892, successRate: 89.5 },
  { name: "销售话术库", calls: 3245, successRate: 94.8 },
  { name: "竞品分析库", calls: 2876, successRate: 92.1 },
  { name: "市场趋势库", calls: 2134, successRate: 88.7 },
  { name: "产品销售政策库", calls: 1567, successRate: 97.3 },
];

// 热门查询关键词
const getHotKeywords = () => [
  { keyword: "琥珀炸鸡酱", count: 892, trend: 45.2 },
  { keyword: "炸鸡", count: 756, trend: 32.1 },
  { keyword: "甜辣酱", count: 623, trend: 28.5 },
  { keyword: "蜂蜜芥末", count: 567, trend: 56.3 },
  { keyword: "糖醋酱", count: 534, trend: 25.2 },
  { keyword: "芝士酱", count: 489, trend: 18.8 },
  { keyword: "蒜香酱油", count: 445, trend: 22.9 },
  { keyword: "新品推荐", count: 412, trend: 67.4 },
];

// 热门推荐产品
const getTopRecommendedProducts = () => [
  { name: "亨氏琥珀炸鸡酱", recommendations: 1234, adoptionRate: 78.5 },
  { name: "美味源甜辣酱", recommendations: 1089, adoptionRate: 85.2 },
  { name: "亨氏糖醋炸鸡酱", recommendations: 956, adoptionRate: 72.3 },
  { name: "亨氏蜂蜜芥末酱", recommendations: 823, adoptionRate: 74.1 },
  { name: "亨氏奶酪芝士酱", recommendations: 712, adoptionRate: 69.8 },
  { name: "美味源蒜香酱油风味酱", recommendations: 645, adoptionRate: 71.5 },
];

// 餐厅类型分布
const getRestaurantTypeDistribution = () => [
  { name: "中餐", value: 2345, color: "#C4161C" },
  { name: "西餐", value: 1876, color: "#E8A838" },
  { name: "韩餐", value: 1234, color: "#4A90A4" },
  { name: "日料", value: 987, color: "#7B68EE" },
  { name: "快餐", value: 1567, color: "#50C878" },
  { name: "火锅", value: 823, color: "#FF6B6B" },
  { name: "烧烤", value: 645, color: "#FFB347" },
  { name: "其他", value: 534, color: "#888888" },
];

// 地区分布
const getRegionDistribution = () => [
  { region: "华东", users: 45, conversations: 4523 },
  { region: "华南", users: 38, conversations: 3876 },
  { region: "华北", users: 28, conversations: 2134 },
  { region: "华中", users: 22, conversations: 1567 },
  { region: "西南", users: 15, conversations: 987 },
  { region: "东北", users: 8, conversations: 456 },
];

// 日对话趋势
const getDailyTrendData = () => {
  const data = [];
  for (let i = 30; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    data.push({
      date: `${date.getMonth() + 1}/${date.getDate()}`,
      conversations: Math.floor(350 + Math.random() * 150),
      uniqueUsers: Math.floor(80 + Math.random() * 40),
      successRate: 85 + Math.random() * 12,
    });
  }
  return data;
};

// 使用时段分布
const getHourlyDistribution = () => {
  const hours = [];
  for (let i = 0; i < 24; i++) {
    let usage = 0;
    if (i >= 9 && i <= 11) usage = 80 + Math.random() * 20; // 上午高峰
    else if (i >= 14 && i <= 17) usage = 90 + Math.random() * 10; // 下午高峰
    else if (i >= 19 && i <= 21) usage = 60 + Math.random() * 20; // 晚间
    else if (i >= 6 && i <= 8) usage = 40 + Math.random() * 20; // 早晨
    else usage = 10 + Math.random() * 20;
    hours.push({
      hour: `${i.toString().padStart(2, "0")}:00`,
      usage: Math.floor(usage),
    });
  }
  return hours;
};

// 反馈统计
const getFeedbackStats = () => ({
  totalFeedback: 3245,
  helpful: 2834,
  notHelpful: 411,
  correctionTickets: 156,
  pendingCorrections: 23,
  resolvedCorrections: 133,
  avgResponseTime: 2.3, // 小时
});

// 销售人员使用排行
const getSalesRanking = () => [
  { name: "张伟", region: "华东", conversations: 456, adoptionRate: 82.3, avatar: null },
  { name: "李娜", region: "华南", conversations: 423, adoptionRate: 78.9, avatar: null },
  { name: "王强", region: "华北", conversations: 389, adoptionRate: 85.1, avatar: null },
  { name: "刘芳", region: "华东", conversations: 356, adoptionRate: 79.5, avatar: null },
  { name: "陈明", region: "华南", conversations: 334, adoptionRate: 76.8, avatar: null },
  { name: "杨洋", region: "华中", conversations: 312, adoptionRate: 81.2, avatar: null },
  { name: "赵丽", region: "西南", conversations: 289, adoptionRate: 74.6, avatar: null },
  { name: "周杰", region: "华东", conversations: 267, adoptionRate: 77.3, avatar: null },
];

// 知识缺口分析
const getKnowledgeGaps = () => [
  { query: "新疆菜系酱料推荐", count: 45, status: "待补充" },
  { query: "低钠产品线对比", count: 38, status: "待补充" },
  { query: "素食餐厅方案", count: 32, status: "处理中" },
  { query: "有机认证产品", count: 28, status: "待补充" },
  { query: "批量采购政策", count: 25, status: "已更新" },
];

// ============ 组件 ============

// KPI 卡片组件
const KPICard: React.FC<{
  label: string;
  value: string | number;
  unit?: string;
  trend?: number;
  icon: React.ReactNode;
  color: string;
}> = ({ label, value, unit, trend, icon, color }) => {
  const colorClasses: Record<string, { bg: string; text: string; icon: string }> = {
    red: { bg: "bg-red-500/10", text: "text-red-600", icon: "text-red-500" },
    amber: { bg: "bg-amber-500/10", text: "text-amber-600", icon: "text-amber-500" },
    blue: { bg: "bg-blue-500/10", text: "text-blue-600", icon: "text-blue-500" },
    green: { bg: "bg-green-500/10", text: "text-green-600", icon: "text-green-500" },
    purple: { bg: "bg-purple-500/10", text: "text-purple-600", icon: "text-purple-500" },
    teal: { bg: "bg-teal-500/10", text: "text-teal-600", icon: "text-teal-500" },
  };

  const colors = colorClasses[color] || colorClasses.red;

  return (
    <div className="glass rounded-2xl p-5 hover:shadow-lg transition-all duration-300 group">
      <div className={`w-10 h-10 ${colors.bg} rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
        <div className={colors.icon}>{icon}</div>
      </div>
      <div className="flex items-end justify-between">
        <div>
          <div className={`text-2xl font-bold ${colors.text}`}>
            {typeof value === "number" ? value.toLocaleString() : value}
            {unit && <span className="text-sm font-normal ml-1">{unit}</span>}
          </div>
          <div className="text-sm text-muted-foreground mt-1">{label}</div>
        </div>
        {trend !== undefined && (
          <span className={`flex items-center gap-0.5 text-xs font-medium ${trend >= 0 ? "text-green-600" : "text-red-600"}`}>
            {trend >= 0 ? (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3 h-3">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3 h-3">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
              </svg>
            )}
            {Math.abs(trend).toFixed(1)}%
          </span>
        )}
      </div>
    </div>
  );
};

// 时间选择器
const TimeRangeSelector: React.FC<{
  value: TimeRange;
  onChange: (value: TimeRange) => void;
}> = ({ value, onChange }) => {
  const options = [
    { key: "today" as const, label: "今日" },
    { key: "week" as const, label: "本周" },
    { key: "month" as const, label: "本月" },
    { key: "quarter" as const, label: "本季" },
    { key: "year" as const, label: "本年" },
  ];

  return (
    <div className="flex items-center gap-1 glass rounded-xl p-1">
      {options.map((option) => (
        <button
          key={option.key}
          onClick={() => onChange(option.key)}
          className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
            value === option.key
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
};

// 图表卡片容器
const ChartCard: React.FC<{
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
}> = ({ title, subtitle, children, className = "" }) => (
  <div className={`glass rounded-2xl p-5 ${className}`}>
    <div className="mb-4">
      <h3 className="text-lg font-semibold text-foreground">{title}</h3>
      {subtitle && <p className="text-sm text-muted-foreground mt-0.5">{subtitle}</p>}
    </div>
    {children}
  </div>
);

// 排行榜项
const RankingItem: React.FC<{
  rank: number;
  name: string;
  subtitle?: string;
  value: string | number;
  valueLabel?: string;
  trend?: number;
}> = ({ rank, name, subtitle, value, valueLabel, trend }) => {
  const getRankBadge = (r: number) => {
    if (r === 1) return <span className="text-lg">🥇</span>;
    if (r === 2) return <span className="text-lg">🥈</span>;
    if (r === 3) return <span className="text-lg">🥉</span>;
    return (
      <span className="w-6 h-6 rounded-full bg-muted text-muted-foreground text-xs font-medium flex items-center justify-center">
        {r}
      </span>
    );
  };

  return (
    <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-muted/30 transition-colors">
      {getRankBadge(rank)}
      <div className="flex-1 min-w-0">
        <div className="font-medium text-foreground truncate">{name}</div>
        {subtitle && <div className="text-xs text-muted-foreground">{subtitle}</div>}
      </div>
      <div className="text-right">
        <div className="text-lg font-bold text-primary">{value}</div>
        {valueLabel && <div className="text-xs text-muted-foreground">{valueLabel}</div>}
      </div>
      {trend !== undefined && (
        <span className={`text-xs font-medium ${trend >= 0 ? "text-green-600" : "text-red-600"}`}>
          {trend >= 0 ? "↑" : "↓"}{Math.abs(trend).toFixed(1)}%
        </span>
      )}
    </div>
  );
};

// 进度条组件
const ProgressBar: React.FC<{
  label: string;
  value: number;
  max: number;
  color?: string;
  showPercentage?: boolean;
}> = ({ label, value, max, color = "#C4161C", showPercentage = true }) => {
  const percentage = (value / max) * 100;
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-sm">
        <span className="text-foreground">{label}</span>
        <span className="text-muted-foreground">
          {showPercentage ? `${percentage.toFixed(1)}%` : value.toLocaleString()}
        </span>
      </div>
      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${percentage}%`, backgroundColor: color }}
        />
      </div>
    </div>
  );
};

// 状态标签
const StatusBadge: React.FC<{ status: string }> = ({ status }) => {
  const statusClasses: Record<string, string> = {
    "待补充": "bg-amber-500/10 text-amber-600 border-amber-500/20",
    "处理中": "bg-blue-500/10 text-blue-600 border-blue-500/20",
    "已更新": "bg-green-500/10 text-green-600 border-green-500/20",
  };
  return (
    <span className={`px-2 py-0.5 text-xs font-medium rounded-full border ${statusClasses[status] || "bg-gray-500/10 text-gray-600"}`}>
      {status}
    </span>
  );
};

// ============ 主组件 ============

export const DashboardPage: React.FC<DashboardPageProps> = ({ onBack }) => {
  const [timeRange, setTimeRange] = useState<TimeRange>("month");

  // 获取数据
  const aiUsageStats = getAIUsageStats();
  const functionUsage = getFunctionUsageData();
  const knowledgeBaseUsage = getKnowledgeBaseUsage();
  const hotKeywords = getHotKeywords();
  const topProducts = getTopRecommendedProducts();
  const restaurantTypes = getRestaurantTypeDistribution();
  const regionData = getRegionDistribution();
  const dailyTrend = getDailyTrendData();
  const hourlyData = getHourlyDistribution();
  const feedbackStats = getFeedbackStats();
  const salesRanking = getSalesRanking();
  const knowledgeGaps = getKnowledgeGaps();

  // 计算总知识库调用次数用于进度条
  const maxKnowledgeCalls = Math.max(...knowledgeBaseUsage.map((k) => k.calls));

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Header */}
      <header className="h-16 flex items-center justify-between px-4 md:px-8 relative z-20 border-b border-border/40 flex-shrink-0">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2 -ml-2 text-muted-foreground hover:text-primary hover:bg-card/50 rounded-xl transition-all"
          >
            <BackIcon className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2.5 px-4 py-2 glass rounded-full">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-4 h-4 text-primary"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6"
              />
            </svg>
            <span className="text-xs font-bold text-primary tracking-wider uppercase">
              AI 销售助手数据看板
            </span>
          </div>
        </div>
        <div className="hidden md:block">
          <TimeRangeSelector value={timeRange} onChange={setTimeRange} />
        </div>
      </header>

      {/* Mobile Time Selector */}
      <div className="md:hidden px-4 py-3 border-b border-border/40 flex-shrink-0">
        <TimeRangeSelector value={timeRange} onChange={setTimeRange} />
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto px-4 md:px-8 py-6 custom-scrollbar">
        <div className="max-w-[1800px] mx-auto space-y-6">
          
          {/* ===== 第一行：核心 KPI 指标 ===== */}
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
            <KPICard
              label="总对话数"
              value={aiUsageStats.totalConversations}
              trend={aiUsageStats.conversationsTrend}
              color="red"
              icon={
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155" />
                </svg>
              }
            />
            <KPICard
              label="活跃销售"
              value={aiUsageStats.activeUsers}
              unit="人"
              trend={aiUsageStats.activeUsersTrend}
              color="blue"
              icon={
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
                </svg>
              }
            />
            <KPICard
              label="平均对话时长"
              value={aiUsageStats.avgSessionDuration}
              unit="分钟"
              trend={aiUsageStats.durationTrend}
              color="amber"
              icon={
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              }
            />
            <KPICard
              label="回答满意度"
              value={aiUsageStats.satisfactionRate}
              unit="%"
              trend={aiUsageStats.satisfactionTrend}
              color="green"
              icon={
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6.633 10.5c.806 0 1.533-.446 2.031-1.08a9.041 9.041 0 012.861-2.4c.723-.384 1.35-.956 1.653-1.715a4.498 4.498 0 00.322-1.672V3a.75.75 0 01.75-.75A2.25 2.25 0 0116.5 4.5c0 1.152-.26 2.243-.723 3.218-.266.558.107 1.282.725 1.282h3.126c1.026 0 1.945.694 2.054 1.715.045.422.068.85.068 1.285a11.95 11.95 0 01-2.649 7.521c-.388.482-.987.729-1.605.729H13.48c-.483 0-.964-.078-1.423-.23l-3.114-1.04a4.501 4.501 0 00-1.423-.23H5.904M14.25 9h2.25M5.904 18.75c.083.205.173.405.27.602.197.4-.078.898-.523.898h-.908c-.889 0-1.713-.518-1.972-1.368a12 12 0 01-.521-3.507c0-1.553.295-3.036.831-4.398C3.387 10.203 4.167 9.75 5 9.75h1.053c.472 0 .745.556.5.96a8.958 8.958 0 00-1.302 4.665c0 1.194.232 2.333.654 3.375z" />
                </svg>
              }
            />
            <KPICard
              label="推荐采纳率"
              value={aiUsageStats.recommendationAdoption}
              unit="%"
              trend={aiUsageStats.adoptionTrend}
              color="purple"
              icon={
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              }
            />
            <KPICard
              label="查询成功率"
              value={aiUsageStats.querySuccessRate}
              unit="%"
              trend={aiUsageStats.successTrend}
              color="teal"
              icon={
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                </svg>
              }
            />
          </div>

          {/* ===== 第二行：使用趋势 & 功能分布 ===== */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* 对话趋势图 */}
            <ChartCard title="对话趋势" subtitle="近30天日对话量变化" className="lg:col-span-2">
              <div className="h-[280px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={dailyTrend}>
                    <defs>
                      <linearGradient id="colorConversations" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#C4161C" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#C4161C" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" fontSize={11} />
                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "12px",
                      }}
                    />
                    <Legend />
                    <Area
                      type="monotone"
                      dataKey="conversations"
                      name="对话数"
                      stroke="#C4161C"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#colorConversations)"
                    />
                    <Line
                      type="monotone"
                      dataKey="uniqueUsers"
                      name="独立用户"
                      stroke="#4A90A4"
                      strokeWidth={2}
                      dot={false}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </ChartCard>

            {/* 功能使用分布 */}
            <ChartCard title="功能使用分布" subtitle="各功能模块调用占比">
              <div className="h-[200px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={functionUsage}
                      cx="50%"
                      cy="50%"
                      innerRadius={45}
                      outerRadius={75}
                      paddingAngle={3}
                      dataKey="value"
                    >
                      {functionUsage.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "12px",
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-2">
                {functionUsage.map((item) => (
                  <div key={item.name} className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-xs text-muted-foreground truncate">{item.name}</span>
                  </div>
                ))}
              </div>
            </ChartCard>
          </div>

          {/* ===== 第三行：知识库 & 热门产品 ===== */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* 知识库调用分析 */}
            <ChartCard title="知识库调用分析" subtitle="各知识库访问频次与成功率">
              <div className="space-y-4">
                {knowledgeBaseUsage.map((kb) => (
                  <div key={kb.name} className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-foreground font-medium">{kb.name}</span>
                      <div className="flex items-center gap-3">
                        <span className="text-muted-foreground">{kb.calls.toLocaleString()} 次</span>
                        <span className={`text-xs font-medium ${kb.successRate >= 95 ? "text-green-600" : kb.successRate >= 90 ? "text-amber-600" : "text-red-600"}`}>
                          {kb.successRate}%
                        </span>
                      </div>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${(kb.calls / maxKnowledgeCalls) * 100}%`,
                          backgroundColor: kb.successRate >= 95 ? "#50C878" : kb.successRate >= 90 ? "#E8A838" : "#C4161C",
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </ChartCard>

            {/* 热门推荐产品 */}
            <ChartCard title="热门推荐产品 Top 8" subtitle="产品被推荐次数及采纳率">
              <div className="space-y-1 max-h-[280px] overflow-auto custom-scrollbar">
                {topProducts.map((product, index) => (
                  <RankingItem
                    key={product.name}
                    rank={index + 1}
                    name={product.name}
                    subtitle={`采纳率 ${product.adoptionRate}%`}
                    value={product.recommendations}
                    valueLabel="次推荐"
                  />
                ))}
              </div>
            </ChartCard>
          </div>

          {/* ===== 第四行：热门关键词 & 餐厅类型 & 使用时段 ===== */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* 热门查询关键词 */}
            <ChartCard title="热门查询关键词" subtitle="用户搜索热度排行">
              <div className="space-y-2">
                {hotKeywords.map((kw, index) => (
                  <div key={kw.keyword} className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/30 transition-colors">
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                      index < 3 ? "bg-primary text-white" : "bg-muted text-muted-foreground"
                    }`}>
                      {index + 1}
                    </span>
                    <span className="flex-1 font-medium text-foreground">{kw.keyword}</span>
                    <span className="text-sm text-muted-foreground">{kw.count}</span>
                    <span className={`text-xs font-medium ${kw.trend >= 0 ? "text-green-600" : "text-red-600"}`}>
                      {kw.trend >= 0 ? "↑" : "↓"}{Math.abs(kw.trend).toFixed(1)}%
                    </span>
                  </div>
                ))}
              </div>
            </ChartCard>

            {/* 餐厅类型分布 */}
            <ChartCard title="查询餐厅类型分布" subtitle="目标客户餐厅画像">
              <div className="h-[180px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={restaurantTypes}
                      cx="50%"
                      cy="50%"
                      outerRadius={70}
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`}
                      labelLine={false}
                      fontSize={10}
                    >
                      {restaurantTypes.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-4 gap-1 mt-2">
                {restaurantTypes.map((item) => (
                  <div key={item.name} className="flex items-center gap-1 text-xs">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-muted-foreground truncate">{item.name}</span>
                  </div>
                ))}
              </div>
            </ChartCard>

            {/* 使用时段分布 */}
            <ChartCard title="使用时段分布" subtitle="销售人员活跃时间">
              <div className="h-[200px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={hourlyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="hour" stroke="hsl(var(--muted-foreground))" fontSize={9} interval={2} />
                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={10} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "12px",
                      }}
                    />
                    <Bar dataKey="usage" name="使用量" fill="#C4161C" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="flex items-center justify-center gap-4 mt-2 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <span className="w-3 h-3 rounded bg-primary/80"></span>
                  上午高峰 9:00-12:00
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-3 h-3 rounded bg-primary"></span>
                  下午高峰 14:00-18:00
                </span>
              </div>
            </ChartCard>
          </div>

          {/* ===== 第五行：销售排行 & 地区分布 & 反馈统计 ===== */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* 销售人员使用排行 */}
            <ChartCard title="销售使用排行 Top 8" subtitle="按对话数排名">
              <div className="space-y-1 max-h-[280px] overflow-auto custom-scrollbar">
                {salesRanking.map((user, index) => (
                  <div key={user.name} className="flex items-center gap-3 p-2 rounded-xl hover:bg-muted/30 transition-colors">
                    {index === 0 ? <span className="text-lg">🥇</span> :
                     index === 1 ? <span className="text-lg">🥈</span> :
                     index === 2 ? <span className="text-lg">🥉</span> :
                     <span className="w-6 h-6 rounded-full bg-muted text-muted-foreground text-xs font-medium flex items-center justify-center">{index + 1}</span>}
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                      {user.name.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-foreground">{user.name}</div>
                      <div className="text-xs text-muted-foreground">{user.region} · 采纳率 {user.adoptionRate}%</div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-primary">{user.conversations}</div>
                      <div className="text-xs text-muted-foreground">对话</div>
                    </div>
                  </div>
                ))}
              </div>
            </ChartCard>

            {/* 地区分布 */}
            <ChartCard title="地区使用分布" subtitle="各区域销售团队活跃度">
              <div className="h-[240px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={regionData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis type="number" stroke="hsl(var(--muted-foreground))" fontSize={11} />
                    <YAxis dataKey="region" type="category" stroke="hsl(var(--muted-foreground))" fontSize={11} width={50} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "12px",
                      }}
                    />
                    <Legend />
                    <Bar dataKey="users" name="活跃用户" fill="#4A90A4" radius={[0, 4, 4, 0]} />
                    <Bar dataKey="conversations" name="对话数" fill="#C4161C" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </ChartCard>

            {/* 反馈统计 */}
            <ChartCard title="用户反馈统计" subtitle="AI回答质量追踪">
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 bg-green-500/10 rounded-xl">
                    <div className="text-2xl font-bold text-green-600">{feedbackStats.helpful}</div>
                    <div className="text-xs text-green-600/70">有帮助</div>
                  </div>
                  <div className="p-3 bg-red-500/10 rounded-xl">
                    <div className="text-2xl font-bold text-red-600">{feedbackStats.notHelpful}</div>
                    <div className="text-xs text-red-600/70">无帮助</div>
                  </div>
                </div>
                <ProgressBar
                  label="满意度"
                  value={feedbackStats.helpful}
                  max={feedbackStats.totalFeedback}
                  color="#50C878"
                />
                <div className="pt-2 border-t border-border/50">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-foreground font-medium">纠错工单</span>
                    <span className="text-muted-foreground">{feedbackStats.correctionTickets} 条</span>
                  </div>
                  <div className="flex gap-2">
                    <div className="flex-1 p-2 bg-amber-500/10 rounded-lg text-center">
                      <div className="text-lg font-bold text-amber-600">{feedbackStats.pendingCorrections}</div>
                      <div className="text-xs text-amber-600/70">待处理</div>
                    </div>
                    <div className="flex-1 p-2 bg-green-500/10 rounded-lg text-center">
                      <div className="text-lg font-bold text-green-600">{feedbackStats.resolvedCorrections}</div>
                      <div className="text-xs text-green-600/70">已解决</div>
                    </div>
                  </div>
                </div>
                <div className="text-xs text-muted-foreground flex items-center justify-between">
                  <span>平均响应时间</span>
                  <span className="font-medium text-foreground">{feedbackStats.avgResponseTime} 小时</span>
                </div>
              </div>
            </ChartCard>
          </div>

          {/* ===== 第六行：知识缺口分析 ===== */}
          <ChartCard title="知识缺口分析" subtitle="AI无法完整回答的查询，需优化知识库">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border/50">
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">查询内容</th>
                    <th className="text-center py-3 px-4 text-sm font-medium text-muted-foreground">出现次数</th>
                    <th className="text-center py-3 px-4 text-sm font-medium text-muted-foreground">状态</th>
                  </tr>
                </thead>
                <tbody>
                  {knowledgeGaps.map((gap, index) => (
                    <tr key={index} className="border-b border-border/30 hover:bg-muted/20 transition-colors">
                      <td className="py-3 px-4 text-sm text-foreground">{gap.query}</td>
                      <td className="py-3 px-4 text-sm text-center text-muted-foreground">{gap.count}</td>
                      <td className="py-3 px-4 text-center">
                        <StatusBadge status={gap.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ChartCard>

        </div>
      </div>
    </div>
  );
};
