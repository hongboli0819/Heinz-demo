/**
 * 知识图谱标签初始化脚本
 * 运行方式: npx tsx prisma/seed.ts
 */

import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";
import "dotenv/config";

// 创建连接池
const connectionString = process.env.DATABASE_URL;
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);

const prisma = new PrismaClient({
  adapter,
});

// 新的标签维度结构
const tagDimensions = [
  {
    name: "产品基本信息",
    children: [
      "产品规格",
      "产品成分",
      "产品包装",
      "保质期信息",
      "存储条件",
      "产品认证",
    ],
  },
  {
    name: "产品销售",
    children: [
      "价格体系",
      "促销政策",
      "销售渠道",
      "订货流程",
      "配送信息",
      "退换货政策",
    ],
  },
  {
    name: "产品竞品分析",
    children: [
      "竞品对比",
      "竞品价格",
      "竞品优劣势",
      "市场份额",
      "差异化卖点",
    ],
  },
  {
    name: "餐饮信息",
    children: [
      "餐饮客户案例",
      "菜品搭配建议",
      "后厨应用",
      "餐饮渠道政策",
      "连锁餐饮合作",
    ],
  },
  {
    name: "市场信息",
    children: [
      "行业趋势",
      "消费者洞察",
      "区域市场特点",
      "季节性需求",
      "新品动态",
    ],
  },
  {
    name: "拜访话术",
    children: [
      "开场白话术",
      "产品介绍话术",
      "异议处理",
      "成交话术",
      "客情维护话术",
    ],
  },
  {
    name: "销售人员信息",
    children: [
      "培训资料",
      "销售技巧",
      "业绩考核",
      "团队管理",
      "激励政策",
    ],
  },
];

async function main() {
  console.log("开始初始化标签维度...");

  // 先删除所有现有标签（可选，根据需要决定是否保留）
  // await prisma.materialTag.deleteMany({});
  // await prisma.tag.deleteMany({});

  for (let i = 0; i < tagDimensions.length; i++) {
    const dimension = tagDimensions[i];

    // 检查是否已存在同名顶级标签
    const existingTag = await prisma.tag.findFirst({
      where: {
        name: dimension.name,
        parentId: null,
      },
    });

    let parentTag;
    if (existingTag) {
      console.log(`标签 "${dimension.name}" 已存在，跳过创建`);
      parentTag = existingTag;
    } else {
      // 创建顶级标签
      parentTag = await prisma.tag.create({
        data: {
          name: dimension.name,
          parentId: null,
          order: i,
        },
      });
      console.log(`创建标签: ${dimension.name}`);
    }

    // 创建子标签
    if (dimension.children) {
      for (let j = 0; j < dimension.children.length; j++) {
        const childName = dimension.children[j];

        // 检查是否已存在同名子标签
        const existingChild = await prisma.tag.findFirst({
          where: {
            name: childName,
            parentId: parentTag.id,
          },
        });

        if (existingChild) {
          console.log(`  子标签 "${childName}" 已存在，跳过`);
        } else {
          await prisma.tag.create({
            data: {
              name: childName,
              parentId: parentTag.id,
              order: j,
            },
          });
          console.log(`  创建子标签: ${childName}`);
        }
      }
    }
  }

  console.log("标签初始化完成！");
}

main()
  .catch((e) => {
    console.error("初始化失败:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
