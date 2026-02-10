/**
 * 测试 R2 连接
 * 运行: npx tsx scripts/test-r2.ts
 */

import { config } from "dotenv";
import { resolve } from "path";

// 加载 .env.local
config({ path: resolve(__dirname, "../.env.local") });

import {
  S3Client,
  PutObjectCommand,
  ListObjectsV2Command,
  DeleteObjectCommand,
} from "@aws-sdk/client-s3";

async function testR2() {
  console.log("🔍 检查 R2 配置...\n");

  const endpoint = process.env.S3_ENDPOINT;
  const accessKeyId = process.env.S3_ACCESS_KEY_ID;
  const secretAccessKey = process.env.S3_SECRET_ACCESS_KEY;
  const bucket = process.env.S3_BUCKET;

  console.log("Endpoint:", endpoint ? "✓ 已配置" : "✗ 未配置");
  console.log("Access Key ID:", accessKeyId ? "✓ 已配置" : "✗ 未配置");
  console.log("Secret Access Key:", secretAccessKey ? "✓ 已配置" : "✗ 未配置");
  console.log("Bucket:", bucket ? `✓ ${bucket}` : "✗ 未配置");

  if (!endpoint || !accessKeyId || !secretAccessKey || !bucket) {
    console.error("\n❌ R2 配置不完整，请检查 .env.local 文件");
    process.exit(1);
  }

  console.log("\n📡 连接 R2...\n");

  const s3Client = new S3Client({
    region: "auto",
    endpoint,
    credentials: {
      accessKeyId,
      secretAccessKey,
    },
  });

  try {
    // 1. 测试列出文件
    console.log("1️⃣ 测试列出存储桶文件...");
    const listResult = await s3Client.send(
      new ListObjectsV2Command({
        Bucket: bucket,
        MaxKeys: 5,
      })
    );
    console.log(`   ✓ 成功！存储桶中有 ${listResult.KeyCount || 0} 个文件\n`);

    // 2. 测试上传文件
    console.log("2️⃣ 测试上传文件...");
    const testKey = `test/r2-connection-test-${Date.now()}.txt`;
    const testContent = `R2 连接测试 - ${new Date().toISOString()}`;

    await s3Client.send(
      new PutObjectCommand({
        Bucket: bucket,
        Key: testKey,
        Body: Buffer.from(testContent, "utf-8"),
        ContentType: "text/plain",
      })
    );
    console.log(`   ✓ 成功！已上传测试文件: ${testKey}\n`);

    // 3. 删除测试文件
    console.log("3️⃣ 清理测试文件...");
    await s3Client.send(
      new DeleteObjectCommand({
        Bucket: bucket,
        Key: testKey,
      })
    );
    console.log(`   ✓ 成功！已删除测试文件\n`);

    console.log("🎉 R2 连接测试全部通过！上传功能已就绪。\n");
  } catch (error) {
    console.error("\n❌ R2 连接失败:", error);
    process.exit(1);
  }
}

testR2();
