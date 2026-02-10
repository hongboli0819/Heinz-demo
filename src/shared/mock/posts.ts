// Mock 帖子数据

export interface XHSPost {
  id: string;
  post_id: string;
  title: string;
  content: string;
  cover_url: string;
  first_image_url: string | null;
  first_image_thumbnail: string | null;
  likes: number;
  favorites: number;
  comments: number;
  shares: number;
  interactions: number;
  publish_time: string;
  account_id: string;
  xhs_accounts?: XHSAccount;
  first_touchpoint_analysis?: AnalysisResult;
  interaction_analysis?: AnalysisResult;
  aesthetic_analysis?: AnalysisResult;
}

export interface XHSAccount {
  id: string;
  nickname: string;
  avatar: string | null;
  fans_count: number;
  posts_count: number;
}

export interface AnalysisResult {
  rating: "A" | "B" | "C";
  summary: string;
  details?: string;
}

// 模拟账号数据
export const mockAccounts: XHSAccount[] = [
  {
    id: "acc-1",
    nickname: "HEINZ官方",
    avatar: "https://picsum.photos/seed/heinz1/100/100",
    fans_count: 125000,
    posts_count: 45,
  },
  {
    id: "acc-2",
    nickname: "珠宝搭配师",
    avatar: "https://picsum.photos/seed/heinz2/100/100",
    fans_count: 89000,
    posts_count: 32,
  },
  {
    id: "acc-3",
    nickname: "时尚买手Lisa",
    avatar: "https://picsum.photos/seed/heinz3/100/100",
    fans_count: 156000,
    posts_count: 67,
  },
  {
    id: "acc-4",
    nickname: "轻奢生活家",
    avatar: "https://picsum.photos/seed/heinz4/100/100",
    fans_count: 78000,
    posts_count: 28,
  },
  {
    id: "acc-5",
    nickname: "珠宝鉴赏官",
    avatar: "https://picsum.photos/seed/heinz5/100/100",
    fans_count: 203000,
    posts_count: 89,
  },
];

// 生成更多模拟帖子数据
const generateMockPosts = (): XHSPost[] => {
  const titles = [
    "美食创意 | 今年最火的美味搭配",
    "520礼物攻略 | 男朋友送这个准没错",
    "开箱｜等了三个月的限定款终于到了！",
    "日常通勤珠宝怎么选？分享我的心得",
    "年度爱用珠宝盘点｜这几件回购无数次",
    "新年第一件珠宝，给自己的礼物",
    "情人节约会穿搭｜这样搭配男友眼睛都亮了",
    "珠宝保养小技巧，让你的珠宝常戴常新",
    "职场穿搭｜低调又高级的珠宝选择",
    "闺蜜生日送什么？这份清单请收好",
    "婚礼珠宝怎么选？新娘必看攻略",
    "夏日清凉感穿搭，这几件珠宝超加分",
    "秋冬氛围感穿搭，温柔又优雅",
    "约会必备｜让你一秒变精致的小心机",
    "节日限定款开箱，美到不敢眨眼",
    "日常百搭款推荐，闭眼入不踩雷",
  ];
  
  const contents = [
    "分享一组超美味的美食搭配，这个口味真的太经典了！",
    "整理了一份超实用的礼物清单，各个价位都有，快转发给你的男朋友看！",
    "期待已久的限定款终于到手了！包装太精致了，完全舍不得拆开...",
    "作为一个珠宝爱好者，分享一下我日常通勤的珠宝搭配经验，既优雅又不夸张～",
    "年末盘点一下这一年最爱的几件珠宝，每一件都是我的心头好！",
  ];
  
  const ratings: ("A" | "B" | "C")[] = ["A", "A", "A", "B", "B", "B", "C"];
  
  const posts: XHSPost[] = [];
  
  for (let i = 0; i < 24; i++) {
    const accountIndex = i % mockAccounts.length;
    const titleIndex = i % titles.length;
    const contentIndex = i % contents.length;
    const date = new Date();
    date.setDate(date.getDate() - i);
    
    const likes = Math.floor(Math.random() * 20000) + 1000;
    const favorites = Math.floor(likes * (0.5 + Math.random() * 0.3));
    const comments = Math.floor(likes * (0.02 + Math.random() * 0.05));
    const shares = Math.floor(likes * (0.01 + Math.random() * 0.03));
    
    const getRandomRating = () => ratings[Math.floor(Math.random() * ratings.length)];
    
    posts.push({
      id: `post-${i + 1}`,
      post_id: `xhs-${String(i + 1).padStart(3, "0")}`,
      title: titles[titleIndex],
      content: contents[contentIndex],
      cover_url: `https://picsum.photos/seed/post${i + 1}/400/500`,
      first_image_url: `https://picsum.photos/seed/post${i + 1}/800/1000`,
      first_image_thumbnail: `https://picsum.photos/seed/post${i + 1}/200/250`,
      likes,
      favorites,
      comments,
      shares,
      interactions: likes + favorites + comments + shares,
      publish_time: date.toISOString(),
      account_id: mockAccounts[accountIndex].id,
      xhs_accounts: mockAccounts[accountIndex],
      first_touchpoint_analysis: { 
        rating: getRandomRating(), 
        summary: getRandomRating() === "A" 
          ? "视觉冲击力强，标题吸引人，能有效驱动点击"
          : getRandomRating() === "B"
          ? "整体表现良好，但标题吸引力有待提升"
          : "标题与封面匹配度不高，建议优化"
      },
      interaction_analysis: { 
        rating: getRandomRating(), 
        summary: getRandomRating() === "A"
          ? "互动率极高，评论质量优秀，用户参与度强"
          : getRandomRating() === "B"
          ? "互动表现中等，可通过增加互动引导提升"
          : "互动率偏低，建议优化正文内容结构"
      },
      aesthetic_analysis: { 
        rating: getRandomRating(), 
        summary: getRandomRating() === "A"
          ? "构图精美，色彩和谐，符合高端调性"
          : getRandomRating() === "B"
          ? "整体美感尚可，部分细节可优化"
          : "图片质量有待提升，建议重新拍摄"
      },
    });
  }
  
  return posts;
};

// 模拟帖子数据
export const mockPosts: XHSPost[] = generateMockPosts();


// 获取所有帖子
export function getMockPosts(): XHSPost[] {
  return mockPosts;
}

// 获取所有账号
export function getMockAccounts(): XHSAccount[] {
  return mockAccounts;
}

// 根据ID获取帖子
export function getMockPostById(id: string): XHSPost | undefined {
  return mockPosts.find((p) => p.id === id);
}

// 根据ID获取账号
export function getMockAccountById(id: string): XHSAccount | undefined {
  return mockAccounts.find((a) => a.id === id);
}

// 获取账号的帖子
export function getMockPostsByAccountId(accountId: string): XHSPost[] {
  return mockPosts.filter((p) => p.account_id === accountId);
}
