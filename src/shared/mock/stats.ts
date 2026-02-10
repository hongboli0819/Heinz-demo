// Mock 统计数据

export interface DashboardStats {
  totalPosts: number;
  totalInteractions: number;
  avgInteractions: number;
  activeAccounts: number;
  postsTrend: number;
  interactionsTrend: number;
  avgTrend: number;
  accountsTrend: number;
}

export interface TrendDataPoint {
  date: string;
  likes: number;
  favorites: number;
  comments: number;
  shares: number;
  total: number;
}

export interface DistributionData {
  name: string;
  value: number;
  color: string;
}

// 模拟 KPI 数据
export const mockStats: DashboardStats = {
  totalPosts: 156,
  totalInteractions: 245890,
  avgInteractions: 1576,
  activeAccounts: 12,
  postsTrend: 12.5,
  interactionsTrend: 8.3,
  avgTrend: -2.1,
  accountsTrend: 5.0,
};

// 模拟趋势数据
export const mockTrendData: TrendDataPoint[] = [
  { date: "26/01/22", likes: 8500, favorites: 6200, comments: 450, shares: 280, total: 15430 },
  { date: "26/01/23", likes: 9200, favorites: 7100, comments: 520, shares: 310, total: 17130 },
  { date: "26/01/24", likes: 12500, favorites: 9800, comments: 680, shares: 420, total: 23400 },
  { date: "26/01/25", likes: 7800, favorites: 5600, comments: 380, shares: 250, total: 14030 },
  { date: "26/01/26", likes: 15600, favorites: 11200, comments: 780, shares: 450, total: 28030 },
  { date: "26/01/27", likes: 11200, favorites: 8900, comments: 590, shares: 380, total: 21070 },
  { date: "26/01/28", likes: 13800, favorites: 10500, comments: 720, shares: 410, total: 25430 },
];

// 模拟互动分布数据
export const mockDistribution: DistributionData[] = [
  { name: "点赞", value: 78600, color: "#ef4444" },
  { name: "收藏", value: 59300, color: "#f59e0b" },
  { name: "评论", value: 4120, color: "#3b82f6" },
  { name: "分享", value: 2500, color: "#22c55e" },
];

// 获取 KPI 数据
export function getMockStats(): DashboardStats {
  return mockStats;
}

// 获取趋势数据
export function getMockTrendData(): TrendDataPoint[] {
  return mockTrendData;
}

// 获取分布数据
export function getMockDistribution(): DistributionData[] {
  return mockDistribution;
}
