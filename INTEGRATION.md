# HEINZ Shell 集成文档

## 概述

本项目是 HEINZ Studio 的前端壳子版本，采用 Next.js L-Project 架构，使用 Mock 数据运行，可独立部署。

## 架构说明

### L-Project 架构

```
┌─────────────────────────────────────────────────────────────┐
│                    heinz-shell-nextjs                       │
│                                                              │
│  ┌─────────────────────┐     ┌─────────────────────┐        │
│  │      L-App          │────▶│      L-Core         │        │
│  │  (Next.js 壳子)      │     │   (纯函数核心)       │        │
│  │  src/app/           │     │   (待实现)          │        │
│  │  src/components/    │     │                     │        │
│  └─────────────────────┘     └─────────────────────┘        │
│                                                              │
│  ┌─────────────────────────────────────────────────────────┐    │
│  │                    Mock 数据层                       │    │
│  │  src/shared/mock/                                    │    │
│  │  ├─ posts.ts      # 帖子数据                         │    │
│  │  ├─ tasks.ts      # 任务数据                         │    │
│  │  └─ stats.ts      # 统计数据                         │    │
│  └─────────────────────────────────────────────────────────┘    │
│                                                              │
│  ┌─────────────────────────────────────────────────────────┐    │
│  │                    packages/                         │    │
│  │  (子 L-Project，当前为空)                            │    │
│  └─────────────────────────────────────────────────────────┘    │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

## 数据源

当前使用 Mock 数据，位于 `src/shared/mock/` 目录：

| 文件 | 说明 |
|------|------|
| `posts.ts` | 帖子和账号数据 |
| `tasks.ts` | 素材库任务数据 |
| `stats.ts` | 数据看板统计数据 |

## 迁移到真实数据

如需连接真实数据库，按以下步骤操作：

### 1. 安装 Prisma

```bash
npm install prisma @prisma/client
npx prisma init
```

### 2. 配置数据库

编辑 `prisma/schema.prisma`，添加数据模型。

### 3. 创建 Server Actions

在 `src/actions/` 目录创建数据操作函数。

### 4. 替换 Mock 数据

将 `src/shared/mock/` 中的函数调用替换为 Server Actions。

## 部署

### Zeabur / Vercel

```bash
npm run build
```

### Docker

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 环境变量

当前无需环境变量。如需连接数据库，添加：

```env
# 数据库
DATABASE_URL="postgresql://..."

# 文件存储（可选）
S3_ENDPOINT="https://..."
S3_ACCESS_KEY_ID="..."
S3_SECRET_ACCESS_KEY="..."
S3_BUCKET="..."
S3_PUBLIC_URL="..."
```
