/**
 * Cloudflare R2 存储模块
 * 使用 S3 兼容 API，可无缝迁移到其他 S3 兼容服务
 */

import {
  S3Client,
  PutObjectCommand,
  DeleteObjectCommand,
  ListObjectsV2Command,
  GetObjectCommand,
  HeadObjectCommand,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

// ============ S3 客户端配置 ============

const s3Client = new S3Client({
  region: process.env.S3_REGION || "auto",
  endpoint: process.env.S3_ENDPOINT,
  credentials: {
    accessKeyId: process.env.S3_ACCESS_KEY_ID!,
    secretAccessKey: process.env.S3_SECRET_ACCESS_KEY!,
  },
});

const BUCKET = process.env.S3_BUCKET!;

// ============ 检查配置是否完整 ============

export function isR2Configured(): boolean {
  return Boolean(
    process.env.S3_ENDPOINT &&
    process.env.S3_ACCESS_KEY_ID &&
    process.env.S3_SECRET_ACCESS_KEY &&
    process.env.S3_BUCKET
  );
}

// ============ 上传文件 ============

export interface UploadResult {
  key: string;
  url: string;
}

export async function uploadFile(
  key: string,
  body: Buffer | Uint8Array,
  contentType: string
): Promise<UploadResult> {
  await s3Client.send(
    new PutObjectCommand({
      Bucket: BUCKET,
      Key: key,
      Body: body,
      ContentType: contentType,
    })
  );

  // 生成预签名 URL（有效期 7 天）
  const url = await getSignedUrl(
    s3Client,
    new GetObjectCommand({
      Bucket: BUCKET,
      Key: key,
    }),
    { expiresIn: 7 * 24 * 60 * 60 } // 7 days
  );

  return { key, url };
}

// ============ 上传素材文件 ============

export async function uploadMaterial(
  file: {
    name: string;
    type: string;
    data: Buffer | Uint8Array;
  },
  folder: string = "materials"
): Promise<UploadResult> {
  // 生成唯一文件名
  const timestamp = Date.now();
  const randomStr = Math.random().toString(36).substring(2, 8);
  const ext = file.name.split(".").pop() || "";
  const key = `${folder}/${timestamp}-${randomStr}.${ext}`;

  return uploadFile(key, file.data, file.type);
}

// ============ 删除文件 ============

export async function deleteFile(key: string): Promise<void> {
  await s3Client.send(
    new DeleteObjectCommand({
      Bucket: BUCKET,
      Key: key,
    })
  );
}

// ============ 获取预签名下载 URL ============

export async function getDownloadUrl(
  key: string,
  expiresIn: number = 3600 // 默认 1 小时
): Promise<string> {
  const command = new GetObjectCommand({
    Bucket: BUCKET,
    Key: key,
  });

  return getSignedUrl(s3Client, command, { expiresIn });
}

// ============ 列出文件 ============

export interface FileInfo {
  key: string;
  size: number;
  lastModified: Date;
}

export async function listFiles(
  prefix: string = "",
  maxKeys: number = 1000
): Promise<FileInfo[]> {
  const command = new ListObjectsV2Command({
    Bucket: BUCKET,
    Prefix: prefix,
    MaxKeys: maxKeys,
  });

  const response = await s3Client.send(command);

  return (response.Contents || []).map((item) => ({
    key: item.Key!,
    size: item.Size || 0,
    lastModified: item.LastModified || new Date(),
  }));
}

// ============ 刷新预签名 URL ============

export async function refreshUrl(key: string): Promise<string> {
  return getDownloadUrl(key, 7 * 24 * 60 * 60); // 7 days
}

// ============ 获取预签名上传 URL（客户端直传）============

export interface PresignedUploadResult {
  key: string;
  uploadUrl: string;
  downloadUrl: string;
}

/**
 * 生成预签名上传 URL，允许客户端直接上传到 R2
 * @param fileName 原始文件名
 * @param contentType MIME 类型
 * @param folder 存储目录
 * @param expiresIn 上传 URL 有效期（秒），默认 1 小时
 */
export async function getPresignedUploadUrl(
  fileName: string,
  contentType: string,
  folder: string = "materials",
  expiresIn: number = 3600
): Promise<PresignedUploadResult> {
  // 生成唯一文件名
  const timestamp = Date.now();
  const randomStr = Math.random().toString(36).substring(2, 8);
  const ext = fileName.split(".").pop() || "";
  const key = `${folder}/${timestamp}-${randomStr}.${ext}`;

  // 生成预签名上传 URL
  const uploadCommand = new PutObjectCommand({
    Bucket: BUCKET,
    Key: key,
    ContentType: contentType,
  });

  const uploadUrl = await getSignedUrl(s3Client, uploadCommand, { expiresIn });

  // 生成预签名下载 URL（有效期 7 天）
  const downloadUrl = await getDownloadUrl(key, 7 * 24 * 60 * 60);

  return { key, uploadUrl, downloadUrl };
}

// ============ 检查文件是否存在 ============

export async function fileExists(key: string): Promise<boolean> {
  try {
    const command = new HeadObjectCommand({
      Bucket: BUCKET,
      Key: key,
    });
    await s3Client.send(command);
    return true;
  } catch {
    return false;
  }
}
