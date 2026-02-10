"use client";

import React, { useState, useMemo } from "react";
import { BackIcon } from "@/shared/ui/Icon";

interface AccountsPageProps {
  onBack: () => void;
}

// ============ 图标组件 ============

const UserIcon: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
  </svg>
);

const UsersIcon: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
  </svg>
);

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

const SearchIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
  </svg>
);

const ClockIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const MapPinIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
  </svg>
);

const BuildingIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" />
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
  messageCount: number;
  startTime: Date;
  endTime: Date;
  duration: number;
  feedback: "positive" | "negative" | null;
  topics: string[];
  messages: ChatMessage[];
}

interface UserAccount {
  id: string;
  name: string;
  region: string;
  company: string;
  role: string;
  avatar: string;
  totalConversations: number;
  positiveCount: number;
  negativeCount: number;
  lastActiveTime: Date;
  registeredTime: Date;
  conversations: Conversation[];
  // 个人信息 - 用于生成适配的销售话术
  personalInfo: {
    gender: "男" | "女";
    age: number;
    personality: string; // 性格特点
    workYears: number; // 从业年限
    preferredCommunication: string; // 偏好沟通方式
    interests: string[]; // 兴趣爱好
    phone: string;
    email: string;
  };
  // LBS 位置信息 - 用于推送附近餐厅
  location: {
    latitude: number;
    longitude: number;
    address: string;
    city: string;
    district: string;
    nearbyRestaurants: {
      name: string;
      type: string;
      distance: string;
      isClient: boolean;
    }[];
  };
}

// ============ 模拟数据生成 ============

const generateMockUsers = (): UserAccount[] => {
  const names = ["张伟", "李娜", "王强", "陈明", "刘洋", "赵静", "周杰", "吴敏", "孙磊", "马丽", 
                 "黄海", "林芳", "郭伟", "何敏", "罗刚", "谢丽", "杨帆", "徐晶", "朱明", "胡蓉",
                 "高峰", "郑娟", "梁勇", "宋慧", "唐杰", "董丽", "曹军", "袁芳", "邓超", "许静"];
  const regions = ["华东", "华南", "华北", "西南", "华中", "东北", "西北"];
  const companies = [
    "星巴克华东区", "肯德基上海分公司", "海底捞北京总部", "西贝莜面村", "外婆家餐饮",
    "呷哺呷哺", "老乡鸡", "太二酸菜鱼", "喜茶", "奈雪的茶",
    "蜜雪冰城", "瑞幸咖啡", "必胜客", "麦当劳", "汉堡王",
    "真功夫", "味千拉面", "永和大王", "吉野家", "食其家"
  ];
  const roles = ["采购经理", "区域主管", "店长", "供应链专员", "品控经理", "运营总监"];
  
  // 个人信息相关数据
  const personalities = [
    "务实稳重，注重数据和事实",
    "热情开朗，善于沟通交流",
    "严谨细致，追求完美品质",
    "果断高效，重视时间效率",
    "温和耐心，善于倾听需求",
    "创新进取，敢于尝试新事物",
    "谨慎保守，偏好稳定方案",
    "直接果断，喜欢简洁明了"
  ];
  const communicationStyles = [
    "微信沟通优先",
    "电话沟通优先",
    "面对面拜访优先",
    "邮件沟通优先",
    "视频会议优先"
  ];
  const interestsPool = [
    "美食探店", "户外运动", "阅读学习", "摄影", "旅行", 
    "烹饪", "品酒", "健身", "音乐", "电影"
  ];
  
  // 位置相关数据
  const locationData = [
    { city: "上海", district: "静安区", address: "南京西路1168号中信泰富广场", lat: 31.2304, lng: 121.4737 },
    { city: "上海", district: "浦东新区", address: "陆家嘴环路1000号恒生银行大厦", lat: 31.2353, lng: 121.5050 },
    { city: "北京", district: "朝阳区", address: "建国门外大街1号国贸大厦", lat: 39.9087, lng: 116.4590 },
    { city: "北京", district: "海淀区", address: "中关村大街27号中关村广场", lat: 39.9839, lng: 116.3178 },
    { city: "广州", district: "天河区", address: "天河路383号太古汇", lat: 23.1291, lng: 113.3325 },
    { city: "深圳", district: "福田区", address: "福华三路与益田路交汇处皇庭广场", lat: 22.5333, lng: 114.0535 },
    { city: "杭州", district: "西湖区", address: "学院路999号西溪银泰城", lat: 30.2741, lng: 120.1551 },
    { city: "成都", district: "锦江区", address: "红星路三段1号IFS国际金融中心", lat: 30.6580, lng: 104.0635 },
    { city: "南京", district: "鼓楼区", address: "中山北路1号新街口广场", lat: 32.0584, lng: 118.7965 },
    { city: "武汉", district: "江汉区", address: "解放大道688号武汉广场", lat: 30.5844, lng: 114.2734 },
  ];
  
  const nearbyRestaurantsPool = [
    { name: "KCOOKING韩式餐厅", type: "韩式料理", isClient: true },
    { name: "炸鸡工坊", type: "炸鸡专门店", isClient: true },
    { name: "首尔烤肉", type: "韩式烤肉", isClient: false },
    { name: "韩味轩", type: "韩式简餐", isClient: false },
    { name: "炸鸡研究所", type: "炸鸡专门店", isClient: true },
    { name: "味千拉面", type: "日式拉面", isClient: true },
    { name: "必胜客", type: "西式快餐", isClient: true },
    { name: "肯德基", type: "西式快餐", isClient: true },
    { name: "汉堡王", type: "西式快餐", isClient: false },
    { name: "德克士", type: "西式快餐", isClient: false },
    { name: "太二酸菜鱼", type: "川菜", isClient: true },
    { name: "海底捞", type: "火锅", isClient: false },
    { name: "喜茶", type: "茶饮", isClient: false },
    { name: "瑞幸咖啡", type: "咖啡", isClient: true },
  ];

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
  ];

  const users: UserAccount[] = [];
  const now = new Date();

  for (let i = 0; i < 45; i++) {
    const conversationCount = Math.floor(Math.random() * 15) + 3;
    const registeredTime = new Date(now.getTime() - Math.random() * 180 * 24 * 60 * 60 * 1000);
    
    const conversations: Conversation[] = [];
    let positiveCount = 0;
    let negativeCount = 0;
    let lastActiveTime = registeredTime;

    for (let j = 0; j < conversationCount; j++) {
      const messageCount = Math.floor(Math.random() * 10) + 4;
      const startTime = new Date(registeredTime.getTime() + Math.random() * (now.getTime() - registeredTime.getTime()));
      const duration = Math.floor(Math.random() * 25) + 5;
      const endTime = new Date(startTime.getTime() + duration * 60 * 1000);
      
      if (endTime > lastActiveTime) lastActiveTime = endTime;

      const topicIndex = Math.floor(Math.random() * topics.length);
      const questionIndex = Math.floor(Math.random() * userQuestions.length);

      const messages: ChatMessage[] = [];
      let currentTime = new Date(startTime);
      
      for (let k = 0; k < messageCount; k++) {
        const isUser = k % 2 === 0;
        messages.push({
          id: `msg-${i}-${j}-${k}`,
          role: isUser ? "user" : "assistant",
          content: isUser 
            ? userQuestions[(questionIndex + Math.floor(k / 2)) % userQuestions.length]
            : assistantResponses[(questionIndex + Math.floor(k / 2)) % assistantResponses.length],
          timestamp: currentTime,
        });
        currentTime = new Date(currentTime.getTime() + (Math.random() * 2 + 0.5) * 60 * 1000);
      }

      const feedbackRand = Math.random();
      let feedback: "positive" | "negative" | null = null;
      if (feedbackRand > 0.5) {
        feedback = "positive";
        positiveCount++;
      } else if (feedbackRand > 0.8) {
        feedback = "negative";
        negativeCount++;
      }

      conversations.push({
        id: `conv-${i}-${j}`,
        title: userQuestions[questionIndex].slice(0, 20) + "...",
        summary: userQuestions[questionIndex],
        messageCount,
        startTime,
        endTime,
        duration,
        feedback,
        topics: topics[topicIndex],
        messages,
      });
    }

    conversations.sort((a, b) => b.startTime.getTime() - a.startTime.getTime());
    
    // 生成个人信息
    const isFemale = ["娜", "静", "敏", "丽", "芳", "晶", "蓉", "娟", "慧"].some(
      char => names[i % names.length].includes(char)
    );
    const randomInterests: string[] = [];
    const interestsCopy = [...interestsPool];
    for (let k = 0; k < 3; k++) {
      const idx = Math.floor(Math.random() * interestsCopy.length);
      randomInterests.push(interestsCopy.splice(idx, 1)[0]);
    }
    
    // 生成位置信息
    const locIndex = Math.floor(Math.random() * locationData.length);
    const loc = locationData[locIndex];
    const nearbyCount = Math.floor(Math.random() * 4) + 2;
    const nearbyRestaurants: { name: string; type: string; distance: string; isClient: boolean }[] = [];
    const restaurantsCopy = [...nearbyRestaurantsPool];
    for (let k = 0; k < nearbyCount; k++) {
      const idx = Math.floor(Math.random() * restaurantsCopy.length);
      const restaurant = restaurantsCopy.splice(idx, 1)[0];
      nearbyRestaurants.push({
        ...restaurant,
        distance: `${(Math.random() * 2 + 0.1).toFixed(1)}km`
      });
    }
    nearbyRestaurants.sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance));

    users.push({
      id: `user-${i}`,
      name: names[i % names.length],
      region: regions[Math.floor(Math.random() * regions.length)],
      company: companies[Math.floor(Math.random() * companies.length)],
      role: roles[Math.floor(Math.random() * roles.length)],
      avatar: names[i % names.length].charAt(0),
      totalConversations: conversationCount,
      positiveCount,
      negativeCount,
      lastActiveTime,
      registeredTime,
      conversations,
      personalInfo: {
        gender: isFemale ? "女" : "男",
        age: Math.floor(Math.random() * 20) + 28,
        personality: personalities[Math.floor(Math.random() * personalities.length)],
        workYears: Math.floor(Math.random() * 15) + 2,
        preferredCommunication: communicationStyles[Math.floor(Math.random() * communicationStyles.length)],
        interests: randomInterests,
        phone: `1${[3, 5, 7, 8, 9][Math.floor(Math.random() * 5)]}${String(Math.floor(Math.random() * 1000000000)).padStart(9, '0')}`,
        email: `${names[i % names.length].toLowerCase().replace(/\s/g, '')}${Math.floor(Math.random() * 100)}@${["company", "work", "business"][Math.floor(Math.random() * 3)]}.com`,
      },
      location: {
        latitude: loc.lat + (Math.random() - 0.5) * 0.02,
        longitude: loc.lng + (Math.random() - 0.5) * 0.02,
        address: loc.address,
        city: loc.city,
        district: loc.district,
        nearbyRestaurants,
      },
    });
  }

  return users.sort((a, b) => b.lastActiveTime.getTime() - a.lastActiveTime.getTime());
};

const mockUsers = generateMockUsers();

// ============ 筛选类型 ============

type TimeFilter = "all" | "today" | "week" | "month";
type FeedbackFilter = "all" | "positive" | "negative" | "none";

// ============ 用户详情弹窗 ============

const UserDetailModal: React.FC<{
  user: UserAccount;
  onClose: () => void;
}> = ({ user, onClose }) => {
  const [timeFilter, setTimeFilter] = useState<TimeFilter>("all");
  const [feedbackFilter, setFeedbackFilter] = useState<FeedbackFilter>("all");
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null);

  const filteredConversations = useMemo(() => {
    let result = [...user.conversations];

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

    if (feedbackFilter === "positive") {
      result = result.filter((c) => c.feedback === "positive");
    } else if (feedbackFilter === "negative") {
      result = result.filter((c) => c.feedback === "negative");
    } else if (feedbackFilter === "none") {
      result = result.filter((c) => c.feedback === null);
    }

    return result;
  }, [user.conversations, timeFilter, feedbackFilter]);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" });
  };

  const formatDate = (date: Date) => {
    const now = new Date();
    const diffDays = Math.floor((now.getTime() - date.getTime()) / (24 * 60 * 60 * 1000));
    
    if (diffDays === 0) return `今天 ${formatTime(date)}`;
    if (diffDays === 1) return `昨天 ${formatTime(date)}`;
    if (diffDays < 7) return `${diffDays} 天前`;
    return date.toLocaleDateString("zh-CN", { month: "short", day: "numeric" });
  };

  // 对话详情视图
  if (selectedConversation) {
    return (
      <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm overflow-hidden flex flex-col">
        <header className="h-16 flex items-center justify-between px-4 md:px-8 border-b border-border/40 flex-shrink-0">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSelectedConversation(null)}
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
              <span>{user.name}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <ClockIcon className="w-4 h-4" />
              <span>{selectedConversation.duration} 分钟</span>
            </div>
          </div>
        </header>

        <div className="px-4 md:px-8 py-4 border-b border-border/40 bg-muted/30">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-lg font-medium text-foreground">{selectedConversation.summary}</h2>
            <div className="flex items-center gap-3 mt-2 text-sm text-muted-foreground">
              <span>{selectedConversation.startTime.toLocaleDateString("zh-CN")} {formatTime(selectedConversation.startTime)}</span>
              <span>•</span>
              <span>{selectedConversation.messageCount} 条消息</span>
              {selectedConversation.feedback && (
                <>
                  <span>•</span>
                  <span className={selectedConversation.feedback === "positive" ? "text-green-600" : "text-red-500"}>
                    {selectedConversation.feedback === "positive" ? "已点赞" : "已点踩"}
                  </span>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-auto custom-scrollbar">
          <div className="max-w-4xl mx-auto px-4 md:px-8 py-6 space-y-4">
            {selectedConversation.messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div className={`max-w-[80%]`}>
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
  }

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
            <UserIcon className="w-4 h-4 text-primary" />
            <span className="text-xs font-bold text-primary tracking-wider uppercase">用户详情</span>
          </div>
        </div>
      </header>

      {/* 用户基础信息 */}
      <div className="px-4 md:px-8 py-6 border-b border-border/40 bg-muted/30">
        <div className="max-w-4xl mx-auto flex items-start gap-6">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary text-2xl font-bold">
            {user.avatar}
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-semibold text-foreground">{user.name}</h2>
            <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <BuildingIcon className="w-4 h-4" />
                <span>{user.company}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPinIcon className="w-4 h-4" />
                <span>{user.region}</span>
              </div>
              <span className="px-2 py-0.5 bg-muted rounded text-xs">{user.role}</span>
            </div>
            <div className="flex items-center gap-6 mt-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-foreground">{user.totalConversations}</div>
                <div className="text-xs text-muted-foreground">总对话</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">{user.positiveCount}</div>
                <div className="text-xs text-muted-foreground">点赞</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-red-500">{user.negativeCount}</div>
                <div className="text-xs text-muted-foreground">点踩</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-medium text-foreground">
                  {formatDate(user.lastActiveTime)}
                </div>
                <div className="text-xs text-muted-foreground">最近活跃</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 个人信息 & LBS位置 - 双栏布局 */}
      <div className="px-4 md:px-8 py-4 border-b border-border/40">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* 个人信息卡片 */}
          <div className="glass rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <UserIcon className="w-4 h-4 text-primary" />
              <span className="text-sm font-semibold text-foreground">个人信息</span>
              <span className="text-[10px] text-muted-foreground bg-muted px-1.5 py-0.5 rounded">用于生成适配话术</span>
            </div>
            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">性别 / 年龄</span>
                <span className="text-foreground">{user.personalInfo.gender} / {user.personalInfo.age}岁</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">从业年限</span>
                <span className="text-foreground">{user.personalInfo.workYears}年</span>
              </div>
              <div className="flex justify-between items-start">
                <span className="text-muted-foreground">性格特点</span>
                <span className="text-foreground text-right max-w-[180px]">{user.personalInfo.personality}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">偏好沟通</span>
                <span className="text-foreground">{user.personalInfo.preferredCommunication}</span>
              </div>
              <div className="flex justify-between items-start">
                <span className="text-muted-foreground">兴趣爱好</span>
                <div className="flex flex-wrap gap-1 justify-end max-w-[180px]">
                  {user.personalInfo.interests.map((interest) => (
                    <span key={interest} className="px-1.5 py-0.5 bg-muted rounded text-xs text-foreground">
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
              <div className="pt-2 mt-2 border-t border-border/40 space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">联系电话</span>
                  <span className="text-foreground font-mono text-xs">{user.personalInfo.phone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">电子邮箱</span>
                  <span className="text-foreground text-xs truncate max-w-[180px]">{user.personalInfo.email}</span>
                </div>
              </div>
            </div>
          </div>

          {/* LBS 位置信息卡片 */}
          <div className="glass rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <MapPinIcon className="w-4 h-4 text-primary" />
              <span className="text-sm font-semibold text-foreground">位置信息</span>
              <span className="text-[10px] text-muted-foreground bg-muted px-1.5 py-0.5 rounded">用于推荐附近餐厅</span>
            </div>
            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">当前城市</span>
                <span className="text-foreground">{user.location.city} · {user.location.district}</span>
              </div>
              <div className="flex justify-between items-start">
                <span className="text-muted-foreground">详细地址</span>
                <span className="text-foreground text-right max-w-[200px] text-xs">{user.location.address}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">GPS坐标</span>
                <span className="text-foreground font-mono text-xs">
                  {user.location.latitude.toFixed(4)}, {user.location.longitude.toFixed(4)}
                </span>
              </div>
              
              <div className="pt-2 mt-2 border-t border-border/40">
                <div className="flex items-center gap-1.5 mb-2">
                  <span className="text-muted-foreground text-xs">附近餐厅</span>
                  <span className="text-[10px] text-green-600 bg-green-50 px-1.5 py-0.5 rounded">
                    {user.location.nearbyRestaurants.filter(r => r.isClient).length} 家合作客户
                  </span>
                </div>
                <div className="space-y-1.5 max-h-[120px] overflow-auto custom-scrollbar">
                  {user.location.nearbyRestaurants.map((restaurant, idx) => (
                    <div key={idx} className="flex items-center justify-between py-1 px-2 bg-muted/30 rounded-lg">
                      <div className="flex items-center gap-2">
                        <span className={`w-1.5 h-1.5 rounded-full ${restaurant.isClient ? "bg-green-500" : "bg-gray-400"}`} />
                        <span className="text-foreground text-xs">{restaurant.name}</span>
                        <span className="text-muted-foreground text-[10px]">{restaurant.type}</span>
                      </div>
                      <span className="text-muted-foreground text-xs">{restaurant.distance}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 筛选栏 */}
      <div className="px-4 md:px-8 py-4 border-b border-border/40 flex-shrink-0">
        <div className="max-w-4xl mx-auto flex items-center gap-4">
          <span className="text-sm font-medium text-foreground">对话记录</span>
          <div className="flex-1" />
          <div className="flex items-center gap-2">
            <CalendarIcon className="w-4 h-4 text-muted-foreground" />
            <select
              value={timeFilter}
              onChange={(e) => setTimeFilter(e.target.value as TimeFilter)}
              className="px-3 py-1.5 bg-muted/50 border border-border/50 rounded-lg text-sm focus:outline-none"
            >
              <option value="all">全部时间</option>
              <option value="today">今天</option>
              <option value="week">近 7 天</option>
              <option value="month">近 30 天</option>
            </select>
          </div>
          <div className="flex items-center gap-2">
            <FilterIcon className="w-4 h-4 text-muted-foreground" />
            <select
              value={feedbackFilter}
              onChange={(e) => setFeedbackFilter(e.target.value as FeedbackFilter)}
              className="px-3 py-1.5 bg-muted/50 border border-border/50 rounded-lg text-sm focus:outline-none"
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
        <div className="max-w-4xl mx-auto px-4 md:px-8 py-4">
          {filteredConversations.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
              <ChatIcon className="w-10 h-10 mb-3" />
              <p>没有找到符合条件的对话</p>
            </div>
          ) : (
            <div className="space-y-2">
              {filteredConversations.map((conversation) => (
                <div
                  key={conversation.id}
                  onClick={() => setSelectedConversation(conversation)}
                  className="glass rounded-xl p-4 hover:bg-muted/50 cursor-pointer transition-all group"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate group-hover:text-primary transition-colors">
                        {conversation.summary}
                      </p>
                      <div className="flex items-center gap-3 mt-1.5 text-xs text-muted-foreground">
                        <span>{formatDate(conversation.startTime)}</span>
                        <span>•</span>
                        <span>{conversation.messageCount} 条消息</span>
                        <span>•</span>
                        <span>{conversation.duration} 分钟</span>
                        <div className="flex gap-1 ml-2">
                          {conversation.topics.map((topic) => (
                            <span key={topic} className="px-1.5 py-0.5 bg-muted rounded">
                              {topic}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 ml-4">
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
    </div>
  );
};

// ============ 主组件 ============

export const AccountsPage: React.FC<AccountsPageProps> = ({ onBack }) => {
  const [selectedUser, setSelectedUser] = useState<UserAccount | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 15;

  // 筛选用户
  const filteredUsers = useMemo(() => {
    if (!searchQuery) return mockUsers;
    
    const query = searchQuery.toLowerCase();
    return mockUsers.filter(
      (u) =>
        u.name.toLowerCase().includes(query) ||
        u.company.toLowerCase().includes(query) ||
        u.region.toLowerCase().includes(query) ||
        u.role.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  // 分页
  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
  const paginatedUsers = filteredUsers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const formatDate = (date: Date) => {
    const now = new Date();
    const diffDays = Math.floor((now.getTime() - date.getTime()) / (24 * 60 * 60 * 1000));
    
    if (diffDays === 0) return "今天";
    if (diffDays === 1) return "昨天";
    if (diffDays < 7) return `${diffDays} 天前`;
    return date.toLocaleDateString("zh-CN", { month: "short", day: "numeric" });
  };

  // 统计数据
  const stats = useMemo(() => {
    const total = mockUsers.length;
    const totalConversations = mockUsers.reduce((sum, u) => sum + u.totalConversations, 0);
    const activeToday = mockUsers.filter((u) => {
      const startOfDay = new Date();
      startOfDay.setHours(0, 0, 0, 0);
      return u.lastActiveTime >= startOfDay;
    }).length;
    return { total, totalConversations, activeToday };
  }, []);

  if (selectedUser) {
    return <UserDetailModal user={selectedUser} onClose={() => setSelectedUser(null)} />;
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
            <UsersIcon className="w-4 h-4 text-primary" />
            <span className="text-xs font-bold text-primary tracking-wider uppercase">账号管理</span>
          </div>
        </div>

        {/* 统计 */}
        <div className="flex items-center gap-6 text-sm">
          <div className="text-muted-foreground">
            共 <span className="font-semibold text-foreground">{stats.total}</span> 个用户
          </div>
          <div className="text-muted-foreground">
            <span className="font-semibold text-foreground">{stats.totalConversations}</span> 条对话
          </div>
          <div className="text-muted-foreground">
            今日活跃 <span className="font-semibold text-foreground">{stats.activeToday}</span>
          </div>
        </div>
      </header>

      {/* 搜索栏 */}
      <div className="px-4 md:px-8 py-4 border-b border-border/40 flex-shrink-0">
        <div className="max-w-md relative">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="搜索用户名、公司、地区..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full pl-10 pr-4 py-2.5 bg-muted/50 border border-border/50 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>
      </div>

      {/* 用户列表 */}
      <div className="flex-1 overflow-auto custom-scrollbar">
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-4">
          {paginatedUsers.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
              <UsersIcon className="w-12 h-12 mb-4" />
              <p>没有找到符合条件的用户</p>
            </div>
          ) : (
            <div className="space-y-2">
              {paginatedUsers.map((user) => (
                <div
                  key={user.id}
                  onClick={() => setSelectedUser(user)}
                  className="glass rounded-xl p-4 hover:bg-muted/50 cursor-pointer transition-all group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold flex-shrink-0">
                      {user.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3">
                        <h3 className="font-medium text-foreground group-hover:text-primary transition-colors">
                          {user.name}
                        </h3>
                        <span className="text-sm text-muted-foreground truncate">{user.company}</span>
                        <span className="px-1.5 py-0.5 bg-muted rounded text-xs text-muted-foreground">{user.region}</span>
                        <span className="px-1.5 py-0.5 bg-muted rounded text-xs text-muted-foreground">{user.role}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-6 text-sm">
                      <div className="flex items-center gap-1.5">
                        <ChatIcon className="w-4 h-4 text-muted-foreground" />
                        <span className="text-foreground font-medium">{user.totalConversations}</span>
                        <span className="text-muted-foreground text-xs">对话</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-green-600">
                        <ThumbUpIcon className="w-4 h-4" />
                        <span className="font-medium">{user.positiveCount}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-red-500">
                        <ThumbDownIcon className="w-4 h-4" />
                        <span className="font-medium">{user.negativeCount}</span>
                      </div>
                      <div className="text-sm text-muted-foreground min-w-[60px] text-right">
                        {formatDate(user.lastActiveTime)}
                      </div>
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
              显示 {(currentPage - 1) * itemsPerPage + 1} - {Math.min(currentPage * itemsPerPage, filteredUsers.length)} 个，共 {filteredUsers.length} 个用户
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
