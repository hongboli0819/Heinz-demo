"use server";

/**
 * 知识图谱 Server Actions
 * 使用 Prisma + R2 存储
 */

import { prisma } from "@/shared/lib/prisma";
import {
  uploadMaterial,
  deleteFile,
  refreshUrl,
  isR2Configured,
  getPresignedUploadUrl,
  getDownloadUrl,
} from "@/shared/lib/r2Storage";
import { revalidatePath } from "next/cache";

// ============ 类型定义 ============

export interface MaterialData {
  id: string;
  name: string;
  type: string;
  size: number;
  key: string;
  url: string;
  createdAt: Date;
  tagIds: string[];
}

export interface TagData {
  id: string;
  name: string;
  parentId: string | null;
  order: number;
  children: TagData[];
}

// ============ 素材操作 ============

/**
 * 获取所有素材
 */
export async function getMaterials(): Promise<MaterialData[]> {
  const materials = await prisma.material.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      tags: {
        select: { tagId: true },
      },
    },
  });

  return materials.map((m: typeof materials[number]) => ({
    id: m.id,
    name: m.name,
    type: m.type,
    size: m.size,
    key: m.key,
    url: m.url,
    createdAt: m.createdAt,
    tagIds: m.tags.map((t: { tagId: string }) => t.tagId),
  }));
}

/**
 * 上传素材
 */
export async function uploadMaterialAction(
  formData: FormData
): Promise<{ success: boolean; material?: MaterialData; error?: string }> {
  try {
    if (!isR2Configured()) {
      return { success: false, error: "R2 存储未配置" };
    }

    const file = formData.get("file") as File;
    const tagIdsStr = formData.get("tagIds") as string;
    const tagIds: string[] = tagIdsStr ? JSON.parse(tagIdsStr) : [];

    if (!file) {
      return { success: false, error: "未找到文件" };
    }

    // 上传到 R2
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const r2Result = await uploadMaterial(
      { name: file.name, type: file.type, data: buffer },
      "materials"
    );

    // 保存到数据库
    const material = await prisma.material.create({
      data: {
        name: file.name,
        type: file.type,
        size: file.size,
        key: r2Result.key,
        url: r2Result.url,
        tags: {
          create: tagIds.map((tagId) => ({ tagId })),
        },
      },
      include: {
        tags: { select: { tagId: true } },
      },
    });

    revalidatePath("/");

    return {
      success: true,
      material: {
        id: material.id,
        name: material.name,
        type: material.type,
        size: material.size,
        key: material.key,
        url: material.url,
        createdAt: material.createdAt,
        tagIds: material.tags.map((t: { tagId: string }) => t.tagId),
      },
    };
  } catch (error) {
    console.error("[uploadMaterialAction] Error:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "上传失败",
    };
  }
}

/**
 * 批量上传素材
 */
export async function uploadMaterialsAction(
  formData: FormData
): Promise<{ success: boolean; materials: MaterialData[]; errors: string[] }> {
  const materials: MaterialData[] = [];
  const errors: string[] = [];

  if (!isR2Configured()) {
    return { success: false, materials: [], errors: ["R2 存储未配置"] };
  }

  const files = formData.getAll("files") as File[];
  const tagIdsStr = formData.get("tagIds") as string;
  const tagIds: string[] = tagIdsStr ? JSON.parse(tagIdsStr) : [];

  for (const file of files) {
    try {
      const arrayBuffer = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);

      // 上传到 R2
      const r2Result = await uploadMaterial(
        { name: file.name, type: file.type, data: buffer },
        "materials"
      );

      // 保存到数据库
      const material = await prisma.material.create({
        data: {
          name: file.name,
          type: file.type,
          size: file.size,
          key: r2Result.key,
          url: r2Result.url,
          tags: {
            create: tagIds.map((tagId) => ({ tagId })),
          },
        },
        include: {
          tags: { select: { tagId: true } },
        },
      });

      materials.push({
        id: material.id,
        name: material.name,
        type: material.type,
        size: material.size,
        key: material.key,
        url: material.url,
        createdAt: material.createdAt,
        tagIds: material.tags.map((t: { tagId: string }) => t.tagId),
      });
    } catch (error) {
      console.error(`[uploadMaterialsAction] Failed: ${file.name}`, error);
      errors.push(`${file.name}: ${error instanceof Error ? error.message : "上传失败"}`);
    }
  }

  if (materials.length > 0) {
    revalidatePath("/");
  }

  return { success: materials.length > 0, materials, errors };
}

/**
 * 删除素材
 */
export async function deleteMaterialAction(
  id: string
): Promise<{ success: boolean; error?: string }> {
  try {
    const material = await prisma.material.findUnique({ where: { id } });

    if (!material) {
      return { success: false, error: "素材不存在" };
    }

    // 从 R2 删除
    if (isR2Configured()) {
      try {
        await deleteFile(material.key);
      } catch (error) {
        console.error("[deleteMaterialAction] R2 delete failed:", error);
      }
    }

    // 从数据库删除
    await prisma.material.delete({ where: { id } });

    revalidatePath("/");
    return { success: true };
  } catch (error) {
    console.error("[deleteMaterialAction] Error:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "删除失败",
    };
  }
}

/**
 * 更新素材标签
 */
export async function updateMaterialTagsAction(
  id: string,
  tagIds: string[]
): Promise<{ success: boolean; error?: string }> {
  try {
    // 先删除所有现有关联
    await prisma.materialTag.deleteMany({ where: { materialId: id } });

    // 创建新关联
    if (tagIds.length > 0) {
      await prisma.materialTag.createMany({
        data: tagIds.map((tagId) => ({ materialId: id, tagId })),
      });
    }

    revalidatePath("/");
    return { success: true };
  } catch (error) {
    console.error("[updateMaterialTagsAction] Error:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "更新失败",
    };
  }
}

/**
 * 刷新素材 URL（预签名 URL 过期时调用）
 */
export async function refreshMaterialUrlsAction(): Promise<{
  success: boolean;
  count: number;
  error?: string;
}> {
  try {
    if (!isR2Configured()) {
      return { success: false, count: 0, error: "R2 未配置" };
    }

    const materials = await prisma.material.findMany({
      select: { id: true, key: true },
    });

    let count = 0;
    for (const material of materials) {
      try {
        const newUrl = await refreshUrl(material.key);
        await prisma.material.update({
          where: { id: material.id },
          data: { url: newUrl },
        });
        count++;
      } catch (error) {
        console.error(`[refreshMaterialUrlsAction] Failed for ${material.id}:`, error);
      }
    }

    return { success: true, count };
  } catch (error) {
    console.error("[refreshMaterialUrlsAction] Error:", error);
    return {
      success: false,
      count: 0,
      error: error instanceof Error ? error.message : "刷新失败",
    };
  }
}

// ============ 预签名直传（高性能上传）============

export interface PresignedUploadData {
  key: string;
  uploadUrl: string;
  downloadUrl: string;
}

/**
 * 获取预签名上传 URL（客户端直传 R2）
 * 支持所有文件格式：图片、视频、音频、文档等
 */
export async function getUploadUrlAction(
  fileName: string,
  fileType: string,
  fileSize: number
): Promise<{ success: boolean; data?: PresignedUploadData; error?: string }> {
  try {
    if (!isR2Configured()) {
      return { success: false, error: "R2 存储未配置" };
    }

    // 文件大小限制检查（可选，这里设置 5GB）
    const MAX_FILE_SIZE = 5 * 1024 * 1024 * 1024; // 5GB
    if (fileSize > MAX_FILE_SIZE) {
      return { success: false, error: `文件大小超过限制 (最大 5GB)` };
    }

    const result = await getPresignedUploadUrl(fileName, fileType, "materials");

    return {
      success: true,
      data: {
        key: result.key,
        uploadUrl: result.uploadUrl,
        downloadUrl: result.downloadUrl,
      },
    };
  } catch (error) {
    console.error("[getUploadUrlAction] Error:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "获取上传地址失败",
    };
  }
}

/**
 * 确认上传完成，保存元数据到数据库
 */
export async function confirmUploadAction(
  key: string,
  fileName: string,
  fileType: string,
  fileSize: number,
  tagIds: string[]
): Promise<{ success: boolean; material?: MaterialData; error?: string }> {
  try {
    // 生成下载 URL
    const downloadUrl = await getDownloadUrl(key, 7 * 24 * 60 * 60);

    // 保存到数据库
    const material = await prisma.material.create({
      data: {
        name: fileName,
        type: fileType,
        size: fileSize,
        key: key,
        url: downloadUrl,
        tags: {
          create: tagIds.map((tagId) => ({ tagId })),
        },
      },
      include: {
        tags: { select: { tagId: true } },
      },
    });

    revalidatePath("/");

    return {
      success: true,
      material: {
        id: material.id,
        name: material.name,
        type: material.type,
        size: material.size,
        key: material.key,
        url: material.url,
        createdAt: material.createdAt,
        tagIds: material.tags.map((t: { tagId: string }) => t.tagId),
      },
    };
  } catch (error) {
    console.error("[confirmUploadAction] Error:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "确认上传失败",
    };
  }
}

/**
 * 批量获取预签名上传 URL
 */
export async function getBatchUploadUrlsAction(
  files: Array<{ name: string; type: string; size: number }>
): Promise<{
  success: boolean;
  data?: Array<PresignedUploadData & { fileName: string }>;
  error?: string;
}> {
  try {
    if (!isR2Configured()) {
      return { success: false, error: "R2 存储未配置" };
    }

    const results: Array<PresignedUploadData & { fileName: string }> = [];

    for (const file of files) {
      const result = await getPresignedUploadUrl(file.name, file.type, "materials");
      results.push({
        fileName: file.name,
        key: result.key,
        uploadUrl: result.uploadUrl,
        downloadUrl: result.downloadUrl,
      });
    }

    return { success: true, data: results };
  } catch (error) {
    console.error("[getBatchUploadUrlsAction] Error:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "获取上传地址失败",
    };
  }
}

// ============ 标签操作 ============

/**
 * 获取所有标签（树形结构）
 */
export async function getTags(): Promise<TagData[]> {
  const tags = await prisma.tag.findMany({
    orderBy: { order: "asc" },
  });

  // 构建树形结构
  const tagMap = new Map<string, TagData>();
  const rootTags: TagData[] = [];

  // 先创建所有节点
  for (const tag of tags) {
    tagMap.set(tag.id, {
      id: tag.id,
      name: tag.name,
      parentId: tag.parentId,
      order: tag.order,
      children: [],
    });
  }

  // 构建父子关系
  for (const tag of tags) {
    const tagData = tagMap.get(tag.id)!;
    if (tag.parentId) {
      const parent = tagMap.get(tag.parentId);
      if (parent) {
        parent.children.push(tagData);
      }
    } else {
      rootTags.push(tagData);
    }
  }

  return rootTags;
}

/**
 * 创建标签
 */
export async function createTagAction(
  name: string,
  parentId: string | null
): Promise<{ success: boolean; tag?: TagData; error?: string }> {
  try {
    // 获取同级标签数量作为 order
    const siblingCount = await prisma.tag.count({
      where: { parentId },
    });

    const tag = await prisma.tag.create({
      data: {
        name,
        parentId,
        order: siblingCount,
      },
    });

    revalidatePath("/");

    return {
      success: true,
      tag: {
        id: tag.id,
        name: tag.name,
        parentId: tag.parentId,
        order: tag.order,
        children: [],
      },
    };
  } catch (error) {
    console.error("[createTagAction] Error:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "创建失败",
    };
  }
}

/**
 * 重命名标签
 */
export async function renameTagAction(
  id: string,
  name: string
): Promise<{ success: boolean; error?: string }> {
  try {
    await prisma.tag.update({
      where: { id },
      data: { name },
    });

    revalidatePath("/");
    return { success: true };
  } catch (error) {
    console.error("[renameTagAction] Error:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "重命名失败",
    };
  }
}

/**
 * 删除标签（级联删除子标签）
 */
export async function deleteTagAction(
  id: string
): Promise<{ success: boolean; error?: string }> {
  try {
    // Prisma 会自动级联删除子标签（因为 onDelete: Cascade）
    await prisma.tag.delete({ where: { id } });

    revalidatePath("/");
    return { success: true };
  } catch (error) {
    console.error("[deleteTagAction] Error:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "删除失败",
    };
  }
}

// ============ 设置操作 ============

/**
 * 获取设置
 */
export async function getSettingAction<T>(
  key: string,
  defaultValue: T
): Promise<T> {
  try {
    const setting = await prisma.setting.findUnique({ where: { key } });
    return setting ? (setting.value as T) : defaultValue;
  } catch (error) {
    console.error("[getSettingAction] Error:", error);
    return defaultValue;
  }
}

/**
 * 保存设置
 */
export async function saveSettingAction<T>(
  key: string,
  value: T
): Promise<{ success: boolean; error?: string }> {
  try {
    await prisma.setting.upsert({
      where: { key },
      update: { value: value as any },
      create: { key, value: value as any },
    });
    return { success: true };
  } catch (error) {
    console.error("[saveSettingAction] Error:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "保存失败",
    };
  }
}
