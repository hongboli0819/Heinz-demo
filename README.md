# HEINZ Shell - Next.js

基于 Next.js 15 + React 19 + TypeScript 的 HEINZ Studio 前端壳子项目。

## 项目说明

这是 `heinz-style-studio` 的前端壳子复现版本，采用 Next.js L-Project 架构规范，使用 Mock 数据模拟所有功能，无需连接真实数据库。

## 技术栈

- **框架**: Next.js 15 (App Router)
- **语言**: TypeScript
- **UI**: React 19 + Tailwind CSS 4
- **状态管理**: TanStack Query 5
- **图表**: Recharts 3
- **样式**: 玻璃拟态 (Glassmorphism) + HEINZ Red 主题

## 功能模块

| 模块 | 状态 | 说明 |
|------|------|------|
| 聊天页面 | ✅ 完成 | AI 对话界面 |
| 数据看板 | ✅ 完成 | KPI、趋势图、分布图 |
| 素材库 | ✅ 完成 | ZIP 上传任务管理 |
| 内容分析 | ✅ 完成 | AI 内容质量评估 |
| 投流列表 | 🔄 占位 | 功能开发中页面 |
| 策略洞察 | 🔄 占位 | 功能开发中页面 |
| 规则管理 | 🔄 占位 | 功能开发中页面 |
| 账号管理 | 🔄 占位 | 功能开发中页面 |
| 历史数据 | 🔄 占位 | 功能开发中页面 |

## 快速开始

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

访问 http://localhost:3000

### 构建生产版本

```bash
npm run build
npm start
```

## 目录结构

```
src/
├─ app/                       # Next.js App Router
│  ├─ layout.tsx              # 根布局
│  ├─ page.tsx                # 首页
│  └─ globals.css             # 全局样式
│
├─ components/                # 页面级组件
│  ├─ layout/
│  │  └─ AppShell.tsx         # 主布局
│  └─ pages/
│      ├─ ChatPage.tsx        # 聊天页面
│      ├─ DashboardPage.tsx   # 数据看板
│      ├─ MaterialLibraryPage.tsx
│      └─ ContentAnalysisPage.tsx
│
├─ shared/
│  ├─ lib/
│  │  ├─ QueryProvider.tsx    # TanStack Query 配置
│  │  └─ utils.ts
│  ├─ ui/                     # 基础 UI 组件
│  │  ├─ Icon.tsx
│  │  └─ Sidebar.tsx
│  └─ mock/                   # Mock 数据
│      ├─ posts.ts
│      ├─ tasks.ts
│      └─ stats.ts
│
└─ packages/                  # 子 L-Project (空)
```

## 设计特点

- **玻璃拟态设计**: 半透明背景 + 模糊效果
- **HEINZ Red 主题**: 经典的亨氏红配色 RGB(125, 33, 17)
- **动态背景**: 彩色光斑 + 网格图案
- **响应式布局**: 支持移动端和桌面端
- **亮度调节**: 可调节背景亮度

## 基于项目

- 模板项目: tiffany-shell-nextjs
- 架构规范: [Next.js开发规范.md](../Next.js开发规范.md)

## License

MIT
