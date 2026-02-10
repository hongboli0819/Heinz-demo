"use client";

import React, { useState } from "react";
import { BackIcon, LightbulbIcon } from "@/shared/ui/Icon";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Legend,
} from "recharts";

interface StrategyInsightsPageProps {
  onBack: () => void;
}

// ============ 简约图标组件 ============

const TargetIcon: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const AlertIcon: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
  </svg>
);

const TrendUpIcon: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
  </svg>
);

const UsersIcon: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
  </svg>
);

const UserIcon: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
  </svg>
);

const BookIcon: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
  </svg>
);

const ChatIcon: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155" />
  </svg>
);

const ChartBarIcon: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
  </svg>
);

const ArrowRightIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
  </svg>
);

const CheckIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
  </svg>
);

const ChevronDownIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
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

const CalendarIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
  </svg>
);

// ============ 周数据 ============

interface WeekOption {
  id: string;
  label: string;
  dateRange: string;
  isCurrent: boolean;
}

const getWeekOptions = (): WeekOption[] => {
  const weeks: WeekOption[] = [];
  const today = new Date();
  
  for (let i = 0; i < 6; i++) {
    const weekStart = new Date(today);
    weekStart.setDate(today.getDate() - today.getDay() + 1 - i * 7);
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekStart.getDate() + 6);
    
    const formatDate = (d: Date) => `${d.getMonth() + 1}.${d.getDate()}`;
    
    weeks.push({
      id: `week-${i}`,
      label: i === 0 ? "本周" : i === 1 ? "上周" : `第 ${getWeekNumber(weekStart)} 周`,
      dateRange: `${formatDate(weekStart)} - ${formatDate(weekEnd)}`,
      isCurrent: i === 0,
    });
  }
  
  return weeks;
};

const getWeekNumber = (date: Date): number => {
  const firstDayOfYear = new Date(date.getFullYear(), 0, 1);
  const pastDaysOfYear = (date.getTime() - firstDayOfYear.getTime()) / 86400000;
  return Math.ceil((pastDaysOfYear + firstDayOfYear.getDay() + 1) / 7);
};

// ============ 洞察数据 ============

interface ProductInsight {
  id: string;
  type: "opportunity" | "warning" | "optimization";
  title: string;
  dataPoint: string;
  analysis: string;
  rootCause: string;
  recommendations: string[];
  expectedImpact: string;
  priority: "high" | "medium" | "low";
}

interface CustomerInsight {
  id: string;
  segment: string;
  finding: string;
  evidence: { metric: string; value: string }[];
  strategy: string;
  tactics: string[];
}

interface SalesInsight {
  id: string;
  salesName: string;
  region: string;
  strength: string;
  gap: string;
  recommendation: string;
}

interface KnowledgeGapItem {
  id: string;
  query: string;
  frequency: number;
  category: string;
  suggestedAction: string;
  priority: "urgent" | "important" | "normal";
}

// 产品策略洞察
const productInsights: ProductInsight[] = [
  {
    id: "1",
    type: "opportunity",
    title: "琥珀炸鸡酱存在爆发潜力",
    dataPoint: "查询量周环比 +67%，但推荐采纳率仅 68%（低于均值 72%）",
    analysis: "琥珀炸鸡酱搜索热度激增说明销售团队感知到市场需求，但采纳率偏低表明现有话术未能有效说服客户。分析发现话术中缺少「性价比对比」数据、未提及成功案例、烹饪建议过于简单。",
    rootCause: "话术缺少三个关键要素：成本收益数据、同行成功案例、具体操作指南",
    recommendations: [
      "更新话术：增加「单份成本仅增加 ¥0.8，售价可提升 ¥5-8」的数据",
      "补充成功案例：叫了只炸鸡月销提升 23%、校园连锁新品首周售罄",
      "完善烹饪指南：炸鸡与琥珀酱 4:1 配比，出锅前 30 秒裹酱保持酥脆，可搭配韩式年糕、石锅拌饭",
    ],
    expectedImpact: "预计采纳率提升至 78%，月增销售额约 ¥45 万",
    priority: "high",
  },
  {
    id: "2",
    type: "warning",
    title: "甜辣酱品类面临竞品冲击",
    dataPoint: "本月竞品分析查询中「正大甜辣酱」出现频次 +156%",
    analysis: "销售团队频繁查询正大的对比信息说明终端客户正在考虑切换品牌。正大近期推出「买三送一」促销，客户认为口味差异不大且价格优惠 15%。",
    rootCause: "缺少针对竞品的差异化价值主张，未突出品质优势",
    recommendations: [
      "更新竞品话术：强调美味源甜辣酱「天然辣椒提取」vs 正大「人工色素」的品质差异",
      "申请促销政策：对竞品客户提供首单 9 折 + 免费试用装",
      "准备盲测素材：组织 5 家餐厅做口味盲测，收集真实反馈",
    ],
    expectedImpact: "预计挽回流失风险客户 12 家，保住月销售额约 ¥28 万",
    priority: "high",
  },
  {
    id: "3",
    type: "optimization",
    title: "炸鸡酱系列存在交叉销售机会",
    dataPoint: "购买琥珀炸鸡酱的客户中仅 23% 同时购买糖醋炸鸡酱（行业均值 45%）",
    analysis: "炸鸡店通常需要 2-3 款炸鸡酱轮换使用满足不同口味需求，我们的交叉销售率明显偏低。分析发现销售习惯「单品突破」，缺少组合推荐意识。",
    rootCause: "知识库中无「炸鸡酱搭配矩阵」内容，销售缺少组合销售话术",
    recommendations: [
      "创建「炸鸡酱组合推荐卡」：琥珀炸鸡酱 + 糖醋炸鸡酱 + 蜂蜜芥末酱的黄金组合",
      "设计组合优惠：三款炸鸡酱套餐享 8.5 折",
      "更新话术：「琥珀酱配韩式炸鸡、糖醋酱配经典炸鸡、蜂蜜芥末配鸡柳汉堡」",
    ],
    expectedImpact: "预计交叉销售率提升至 38%，增量销售额约 ¥18 万/月",
    priority: "medium",
  },
  {
    id: "4",
    type: "opportunity",
    title: "芝士酱在快餐赛道需求快速增长",
    dataPoint: "「芝士酱」相关查询月环比 +89%，但知识库命中率仅 62%",
    analysis: "快餐品类对芝士酱需求持续扩张（市场规模 +12% YoY），销售团队有拓展意愿但缺乏知识支撑。当前知识库芝士相关内容仅 3 条。",
    rootCause: "芝士应用场景知识缺失：无搭配方案、无连锁合作案例、无专属话术",
    recommendations: [
      "补充芝士知识模块：热狗 + 芝士酱、三明治 + 芝士酱、炸鸡 + 芝士酱的经典搭配方案",
      "整理快餐连锁合作案例：华莱士、正新鸡排等至少 3 个成功案例",
      "开发芝士专属话术：针对「热狗站」「炸鸡店」「早餐店」三个场景",
    ],
    expectedImpact: "知识库命中率提升至 85%，预计开发快餐客户 15-20 家/月",
    priority: "high",
  },
];

// 客户分层策略
const customerInsights: CustomerInsight[] = [
  {
    id: "1",
    segment: "高端中餐（人均 ¥150+）",
    finding: "该客群对「食材溯源」和「健康认证」敏感度最高，但销售话术覆盖率仅 34%",
    evidence: [
      { metric: "平均决策周期", value: "12 天" },
      { metric: "价格敏感度", value: "低" },
      { metric: "复购率", value: "78%" },
    ],
    strategy: "品质导向 + 故事营销",
    tactics: [
      "话术必须包含「新疆番茄产地直供」「欧盟品质认证」等信息",
      "准备品牌故事短视频素材",
      "提供定制标签服务（餐厅 Logo + 亨氏联名）",
    ],
  },
  {
    id: "2",
    segment: "连锁快餐（门店 10+）",
    finding: "该客群最关注「供应稳定性」和「成本控制」，但销售对批量采购政策了解不足",
    evidence: [
      { metric: "批量采购意愿", value: "92%" },
      { metric: "最关注问题", value: "断货风险" },
      { metric: "决策者", value: "采购总监" },
    ],
    strategy: "供应链保障 + 总部直签",
    tactics: [
      "直接对接总部采购，而非门店经理",
      "话术强调「华东仓 3 日达、华南仓 2 日达」的供应保障",
      "准备阶梯价格表：100 箱 9 折、500 箱 85 折、1000 箱 8 折",
    ],
  },
  {
    id: "3",
    segment: "新派创意餐厅",
    finding: "该客群对「新品尝鲜」热情最高，是新品推广的最佳试点对象",
    evidence: [
      { metric: "新品尝试率", value: "67%" },
      { metric: "社交媒体活跃度", value: "高" },
      { metric: "客单价提升接受度", value: "83%" },
    ],
    strategy: "新品首发 + 社媒联动",
    tactics: [
      "新品上市优先推荐，收集真实使用反馈",
      "提供拍摄素材包支持社交媒体发布",
      "策划「亨氏新品共创计划」，邀请参与新口味开发",
    ],
  },
];

// 销售团队洞察
const salesInsights: SalesInsight[] = [
  {
    id: "1",
    salesName: "张伟",
    region: "华东",
    strength: "AI 客户分析功能使用频率是团队均值的 2.3 倍，客户档案完整度 95%，转化率高出均值 18%",
    gap: "新品美味源甜辣酱推荐次数仅 12 次（团队均值 28 次），对新品信心不足",
    recommendation: "安排参加新品培训会，并与新品推广达人李娜进行经验分享",
  },
  {
    id: "2",
    salesName: "李娜",
    region: "华南",
    strength: "自定义话术保存次数最多（34 条），其中 8 条被系统采纳为推荐话术",
    gap: "服务客户数 45 家（团队均值 62 家），过于聚焦大客户",
    recommendation: "设定「每周拓展 3 家新客户」目标，提供中小客户名单支持",
  },
  {
    id: "3",
    salesName: "王强",
    region: "华北",
    strength: "竞品分析功能使用最频繁，成功从竞品手中抢回 8 家客户",
    gap: "仅使用「产品查询」「竞品分析」两个功能，未使用「话术生成」「趋势洞察」",
    recommendation: "安排 1 对 1 AI 工具培训，重点演示话术生成和趋势洞察功能价值",
  },
];

// 知识库缺口
const knowledgeGaps: KnowledgeGapItem[] = [
  {
    id: "1",
    query: "亨氏酱料和好丽友的区别",
    frequency: 45,
    category: "竞品对比",
    suggestedAction: "补充好丽友酱料系列的竞品分析卡片",
    priority: "urgent",
  },
  {
    id: "2",
    query: "清真认证产品清单",
    frequency: 38,
    category: "产品合规",
    suggestedAction: "整理并上传清真认证产品完整清单",
    priority: "urgent",
  },
  {
    id: "3",
    query: "火锅底料如何搭配亨氏产品",
    frequency: 32,
    category: "应用场景",
    suggestedAction: "创建「火锅场景解决方案」知识条目",
    priority: "important",
  },
  {
    id: "4",
    query: "低钠产品线有哪些",
    frequency: 28,
    category: "产品属性",
    suggestedAction: "整理低钠产品清单及健康卖点话术",
    priority: "important",
  },
  {
    id: "5",
    query: "学校食堂采购流程",
    frequency: 25,
    category: "渠道知识",
    suggestedAction: "补充学校/团餐渠道的采购特点和准入资质",
    priority: "normal",
  },
];

// 话术效果数据
const scriptPerformanceData = [
  { name: "开场白A（痛点切入）", adoption: 78, conversion: 45 },
  { name: "开场白B（利益先行）", adoption: 82, conversion: 52 },
  { name: "开场白C（案例引入）", adoption: 85, conversion: 58 },
  { name: "异议处理（价格质疑）", adoption: 72, conversion: 38 },
  { name: "异议处理（品牌顾虑）", adoption: 79, conversion: 48 },
];

// 转化漏斗数据
const conversionFunnel = [
  { stage: "AI 推荐产品", count: 12847, rate: 100 },
  { stage: "销售采纳推荐", count: 9267, rate: 72.1 },
  { stage: "客户表示兴趣", count: 5893, rate: 63.6 },
  { stage: "索要报价/样品", count: 2834, rate: 48.1 },
  { stage: "确认成交", count: 1245, rate: 43.9 },
];

// ============ 组件 ============

// 区块标题组件
const SectionTitle: React.FC<{
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
}> = ({ icon, title, subtitle }) => (
  <div className="flex items-center gap-3 mb-6">
    <div className="w-10 h-10 rounded-xl bg-muted/50 flex items-center justify-center text-muted-foreground">
      {icon}
    </div>
    <div>
      <h2 className="text-lg font-semibold text-foreground">{title}</h2>
      {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
    </div>
  </div>
);

// 产品洞察卡片
const InsightCard: React.FC<{
  insight: ProductInsight;
  isExpanded: boolean;
  onToggle: () => void;
}> = ({ insight, isExpanded, onToggle }) => {
  const typeLabel = {
    opportunity: "机会",
    warning: "预警",
    optimization: "优化",
  };

  return (
    <div className="glass rounded-xl overflow-hidden">
      <div
        className="p-5 cursor-pointer hover:bg-muted/30 transition-colors"
        onClick={onToggle}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                insight.type === "opportunity" ? "bg-foreground/10 text-foreground" :
                insight.type === "warning" ? "bg-foreground/10 text-foreground" :
                "bg-foreground/10 text-foreground"
              }`}>
                {typeLabel[insight.type]}
              </span>
              {insight.priority === "high" && (
                <span className="px-2 py-0.5 rounded text-xs font-medium bg-primary/10 text-primary">
                  高优先级
                </span>
              )}
            </div>
            <h3 className="text-base font-medium text-foreground mb-1">{insight.title}</h3>
            <p className="text-sm text-muted-foreground">{insight.dataPoint}</p>
          </div>
          <ChevronDownIcon className={`w-5 h-5 text-muted-foreground transition-transform flex-shrink-0 ${isExpanded ? "rotate-180" : ""}`} />
        </div>
      </div>

      {isExpanded && (
        <div className="px-5 pb-5 space-y-4 border-t border-border/50">
          <div className="pt-4">
            <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">分析</div>
            <p className="text-sm text-foreground leading-relaxed">{insight.analysis}</p>
          </div>

          <div>
            <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">根本原因</div>
            <p className="text-sm text-foreground">{insight.rootCause}</p>
          </div>

          <div>
            <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">建议行动</div>
            <div className="space-y-2">
              {insight.recommendations.map((rec, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-muted flex items-center justify-center text-xs text-muted-foreground flex-shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <p className="text-sm text-foreground">{rec}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="p-3 bg-muted/30 rounded-lg">
            <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">预期影响</div>
            <p className="text-sm font-medium text-primary">{insight.expectedImpact}</p>
          </div>
        </div>
      )}
    </div>
  );
};

// 客户分层卡片
const CustomerCard: React.FC<{ insight: CustomerInsight }> = ({ insight }) => (
  <div className="glass rounded-xl p-5">
    <h3 className="text-base font-medium text-foreground mb-3">{insight.segment}</h3>
    
    <p className="text-sm text-muted-foreground mb-4 pb-4 border-b border-border/50">{insight.finding}</p>

    <div className="flex gap-4 mb-4">
      {insight.evidence.map((e, idx) => (
        <div key={idx} className="flex-1 text-center">
          <div className="text-lg font-semibold text-foreground">{e.value}</div>
          <div className="text-xs text-muted-foreground">{e.metric}</div>
        </div>
      ))}
    </div>

    <div className="mb-3">
      <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">策略：</span>
      <span className="text-sm text-foreground ml-2">{insight.strategy}</span>
    </div>

    <div className="space-y-1.5">
      {insight.tactics.map((tactic, idx) => (
        <div key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
          <CheckIcon className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
          <span>{tactic}</span>
        </div>
      ))}
    </div>
  </div>
);

// 销售档案卡片
const SalesCard: React.FC<{ insight: SalesInsight }> = ({ insight }) => (
  <div className="glass rounded-xl p-5">
    <div className="flex items-center gap-3 mb-4">
      <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-foreground font-medium">
        {insight.salesName.charAt(0)}
      </div>
      <div>
        <div className="font-medium text-foreground">{insight.salesName}</div>
        <div className="text-xs text-muted-foreground">{insight.region}</div>
      </div>
    </div>

    <div className="space-y-3">
      <div>
        <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">优势</div>
        <p className="text-sm text-foreground">{insight.strength}</p>
      </div>
      <div>
        <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">待提升</div>
        <p className="text-sm text-foreground">{insight.gap}</p>
      </div>
      <div className="p-3 bg-muted/30 rounded-lg">
        <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">建议</div>
        <p className="text-sm text-foreground">{insight.recommendation}</p>
      </div>
    </div>
  </div>
);

// ============ 主组件 ============

// 周选择器组件
const WeekSelector: React.FC<{
  weeks: WeekOption[];
  selectedWeek: string;
  onSelect: (weekId: string) => void;
}> = ({ weeks, selectedWeek, onSelect }) => {
  const currentIndex = weeks.findIndex(w => w.id === selectedWeek);
  const selectedWeekData = weeks.find(w => w.id === selectedWeek);
  
  const canGoNext = currentIndex > 0;
  const canGoPrev = currentIndex < weeks.length - 1;
  
  const goNext = () => {
    if (canGoNext) {
      onSelect(weeks[currentIndex - 1].id);
    }
  };
  
  const goPrev = () => {
    if (canGoPrev) {
      onSelect(weeks[currentIndex + 1].id);
    }
  };

  return (
    <div className="flex items-center gap-2">
      <CalendarIcon className="w-4 h-4 text-muted-foreground" />
      <button
        onClick={goPrev}
        disabled={!canGoPrev}
        className={`p-1.5 rounded-lg transition-colors ${
          canGoPrev 
            ? "hover:bg-muted text-muted-foreground hover:text-foreground" 
            : "text-muted-foreground/30 cursor-not-allowed"
        }`}
      >
        <ChevronLeftIcon className="w-4 h-4" />
      </button>
      
      <div className="flex items-center gap-2 px-3 py-1.5 bg-muted/50 rounded-lg min-w-[140px] justify-center">
        <span className="text-sm font-medium text-foreground">{selectedWeekData?.label}</span>
        <span className="text-xs text-muted-foreground">{selectedWeekData?.dateRange}</span>
      </div>
      
      <button
        onClick={goNext}
        disabled={!canGoNext}
        className={`p-1.5 rounded-lg transition-colors ${
          canGoNext 
            ? "hover:bg-muted text-muted-foreground hover:text-foreground" 
            : "text-muted-foreground/30 cursor-not-allowed"
        }`}
      >
        <ChevronRightIcon className="w-4 h-4" />
      </button>
      
      {selectedWeekData?.isCurrent && (
        <span className="px-2 py-0.5 bg-primary/10 text-primary text-xs font-medium rounded">
          最新
        </span>
      )}
    </div>
  );
};

export const StrategyInsightsPage: React.FC<StrategyInsightsPageProps> = ({ onBack }) => {
  const [expandedInsight, setExpandedInsight] = useState<string | null>("1");
  const [weeks] = useState<WeekOption[]>(getWeekOptions);
  const [selectedWeek, setSelectedWeek] = useState<string>("week-0");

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
            <LightbulbIcon className="w-4 h-4 text-primary" />
            <span className="text-xs font-bold text-primary tracking-wider uppercase">策略洞察</span>
          </div>
        </div>
        
        <WeekSelector
          weeks={weeks}
          selectedWeek={selectedWeek}
          onSelect={setSelectedWeek}
        />
      </header>

      {/* Main Content */}
      <div className="flex-1 overflow-auto custom-scrollbar">
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-8 space-y-12">
          
          {/* 产品策略洞察 */}
          <section>
            <SectionTitle
              icon={<TargetIcon className="w-5 h-5" />}
              title="产品策略洞察"
              subtitle="基于 AI 交互数据发现的产品机会与风险"
            />
            <div className="space-y-3">
              {productInsights.map((insight) => (
                <InsightCard
                  key={insight.id}
                  insight={insight}
                  isExpanded={expandedInsight === insight.id}
                  onToggle={() => setExpandedInsight(expandedInsight === insight.id ? null : insight.id)}
                />
              ))}
            </div>
          </section>

          {/* 客户分层策略 */}
          <section>
            <SectionTitle
              icon={<UsersIcon className="w-5 h-5" />}
              title="客户分层策略"
              subtitle="不同客群的特征分析与针对性策略"
            />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {customerInsights.map((insight) => (
                <CustomerCard key={insight.id} insight={insight} />
              ))}
            </div>
          </section>

          {/* 销售赋能诊断 */}
          <section>
            <SectionTitle
              icon={<UserIcon className="w-5 h-5" />}
              title="销售赋能诊断"
              subtitle="基于 AI 使用行为的销售能力画像"
            />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
              {salesInsights.map((insight) => (
                <SalesCard key={insight.id} insight={insight} />
              ))}
            </div>

            {/* 最佳实践 */}
            <div className="glass rounded-xl p-5">
              <div className="text-sm font-medium text-foreground mb-3">Top 销售最佳实践提炼</div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-3 bg-muted/30 rounded-lg">
                  <div className="text-sm font-medium text-foreground mb-1">客户分析先行</div>
                  <div className="text-xs text-muted-foreground">Top 销售拜访前平均使用 AI 客户分析 3.2 次</div>
                </div>
                <div className="p-3 bg-muted/30 rounded-lg">
                  <div className="text-sm font-medium text-foreground mb-1">案例驱动推荐</div>
                  <div className="text-xs text-muted-foreground">成功案例引用率高的销售转化率提升 42%</div>
                </div>
                <div className="p-3 bg-muted/30 rounded-lg">
                  <div className="text-sm font-medium text-foreground mb-1">个性化话术调整</div>
                  <div className="text-xs text-muted-foreground">Top 销售平均保存 28 条自定义话术</div>
                </div>
              </div>
            </div>
          </section>

          {/* 知识库优化 */}
          <section>
            <SectionTitle
              icon={<BookIcon className="w-5 h-5" />}
              title="知识库优化建议"
              subtitle="AI 无法完整回答的高频查询"
            />
            
            <div className="glass rounded-xl overflow-hidden mb-6">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border/50">
                    <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">查询内容</th>
                    <th className="text-center py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">频次</th>
                    <th className="text-center py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">分类</th>
                    <th className="text-center py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">优先级</th>
                    <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">建议行动</th>
                  </tr>
                </thead>
                <tbody>
                  {knowledgeGaps.map((gap) => (
                    <tr key={gap.id} className="border-b border-border/30 last:border-0">
                      <td className="py-3 px-4 text-sm text-foreground">{gap.query}</td>
                      <td className="py-3 px-4 text-sm text-center text-foreground font-medium">{gap.frequency}</td>
                      <td className="py-3 px-4 text-center">
                        <span className="px-2 py-0.5 bg-muted rounded text-xs text-muted-foreground">{gap.category}</span>
                      </td>
                      <td className="py-3 px-4 text-center">
                        <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                          gap.priority === "urgent" ? "bg-foreground/10 text-foreground" :
                          gap.priority === "important" ? "bg-foreground/5 text-muted-foreground" :
                          "bg-muted text-muted-foreground"
                        }`}>
                          {gap.priority === "urgent" ? "紧急" : gap.priority === "important" ? "重要" : "常规"}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm text-muted-foreground">{gap.suggestedAction}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* 知识库健康度 */}
            <div className="glass rounded-xl p-5">
              <div className="text-sm font-medium text-foreground mb-4">知识库健康度</div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-semibold text-foreground">94.2%</div>
                  <div className="text-xs text-muted-foreground mt-1">查询命中率</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-semibold text-foreground">87.5%</div>
                  <div className="text-xs text-muted-foreground mt-1">回答完整度</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-semibold text-foreground">1,247</div>
                  <div className="text-xs text-muted-foreground mt-1">知识条目数</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-semibold text-primary">23</div>
                  <div className="text-xs text-muted-foreground mt-1">待更新条目</div>
                </div>
              </div>
            </div>
          </section>

          {/* 效果分析 */}
          <section>
            <SectionTitle
              icon={<ChartBarIcon className="w-5 h-5" />}
              title="效果分析"
              subtitle="话术效果与转化漏斗"
            />
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* 话术效果对比 */}
              <div className="glass rounded-xl p-5">
                <div className="text-sm font-medium text-foreground mb-4">话术效果对比</div>
                <div className="h-[240px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={scriptPerformanceData} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis type="number" stroke="hsl(var(--muted-foreground))" fontSize={11} />
                      <YAxis dataKey="name" type="category" stroke="hsl(var(--muted-foreground))" fontSize={10} width={120} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "8px",
                        }}
                      />
                      <Legend />
                      <Bar dataKey="adoption" name="采纳率 %" fill="hsl(var(--muted-foreground))" radius={[0, 4, 4, 0]} />
                      <Bar dataKey="conversion" name="转化率 %" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-4 p-3 bg-muted/30 rounded-lg">
                  <p className="text-xs text-muted-foreground">
                    「案例引入」开场白转化率最高（58%），建议在销售培训中重点推广
                  </p>
                </div>
              </div>

              {/* 转化漏斗 */}
              <div className="glass rounded-xl p-5">
                <div className="text-sm font-medium text-foreground mb-4">AI 推荐转化漏斗</div>
                <div className="space-y-3">
                  {conversionFunnel.map((stage, idx) => (
                    <div key={stage.stage}>
                      <div className="flex items-center justify-between text-sm mb-1">
                        <span className="text-muted-foreground">{stage.stage}</span>
                        <span className="text-foreground font-medium">{stage.count.toLocaleString()}</span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary/60 rounded-full transition-all"
                          style={{ width: `${stage.rate}%` }}
                        />
                      </div>
                      {idx < conversionFunnel.length - 1 && (
                        <div className="text-xs text-muted-foreground text-right mt-1">
                          → {((conversionFunnel[idx + 1].count / stage.count) * 100).toFixed(1)}%
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                <div className="mt-4 p-3 bg-muted/30 rounded-lg">
                  <p className="text-xs text-muted-foreground">
                    关键瓶颈：「客户表示兴趣 → 索要报价」阶段流失率最高（51.9%）
                  </p>
                </div>
              </div>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
};
