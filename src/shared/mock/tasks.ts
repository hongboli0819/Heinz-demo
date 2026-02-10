// Mock 任务数据

export interface MaterialTask {
  id: string;
  name: string;
  status: "pending" | "processing" | "completed" | "failed";
  progress: number;
  created_at: string;
  updated_at: string;
  file_count: number;
  matched_count: number;
  error_message?: string;
}

// 模拟任务数据
export const mockTasks: MaterialTask[] = [
  {
    id: "task-1",
    name: "2026-01-Week4-Posts.zip",
    status: "completed",
    progress: 100,
    created_at: "2026-01-28T10:00:00Z",
    updated_at: "2026-01-28T10:05:32Z",
    file_count: 156,
    matched_count: 142,
  },
  {
    id: "task-2",
    name: "2026-01-Week3-Posts.zip",
    status: "completed",
    progress: 100,
    created_at: "2026-01-21T14:30:00Z",
    updated_at: "2026-01-21T14:38:45Z",
    file_count: 203,
    matched_count: 198,
  },
  {
    id: "task-3",
    name: "2026-01-Week2-Posts.zip",
    status: "completed",
    progress: 100,
    created_at: "2026-01-14T09:15:00Z",
    updated_at: "2026-01-14T09:22:10Z",
    file_count: 178,
    matched_count: 165,
  },
  {
    id: "task-4",
    name: "2026-01-Week1-Posts.zip",
    status: "failed",
    progress: 45,
    created_at: "2026-01-07T16:00:00Z",
    updated_at: "2026-01-07T16:02:33Z",
    file_count: 89,
    matched_count: 0,
    error_message: "文件格式错误：部分图片无法解析",
  },
  {
    id: "task-5",
    name: "2025-12-Week4-Posts.zip",
    status: "completed",
    progress: 100,
    created_at: "2025-12-28T11:20:00Z",
    updated_at: "2025-12-28T11:28:15Z",
    file_count: 234,
    matched_count: 228,
  },
];

// 获取所有任务
export function getMockTasks(): MaterialTask[] {
  return mockTasks;
}

// 根据ID获取任务
export function getMockTaskById(id: string): MaterialTask | undefined {
  return mockTasks.find((t) => t.id === id);
}
