"use client";

import React, { useRef, useEffect, useMemo, useCallback, useState } from "react";
import dynamic from "next/dynamic";
import type { ForceGraphMethods } from "react-force-graph-2d";
import { forceCollide } from "d3-force";

// 动态导入 ForceGraph2D 以避免 SSR 问题
const ForceGraph2D = dynamic(() => import("react-force-graph-2d"), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-full">
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
        <p className="text-sm text-muted-foreground">加载图谱...</p>
      </div>
    </div>
  ),
});

// ============ 类型定义 ============

interface MaterialFile {
  id: string;
  name: string;
  type: string;
  size: number;
  url: string;
  key: string;
  createdAt: Date;
  tagIds: string[];
}

interface Tag {
  id: string;
  name: string;
  parentId: string | null;
  children: Tag[];
}

interface GraphNode {
  id: string;
  name: string;
  type: "material" | "tag";
  material?: MaterialFile;
  tagId?: string;
  tagName?: string;
  dimensionIndex: number;
  color: string;
  x?: number;
  y?: number;
  fx?: number;
  fy?: number;
}

interface GraphLink {
  source: string;
  target: string;
  color: string;
}

interface GraphData {
  nodes: GraphNode[];
  links: GraphLink[];
}

interface KnowledgeGraphViewProps {
  materials: MaterialFile[];
  tags: Tag[];
  selectedTagId: string | null;
  onPreview: (file: MaterialFile) => void;
}

// ============ 维度颜色配置 ============

// 7种标签维度名称（顺序固定）
const DIMENSION_NAMES = [
  "产品基本信息",
  "产品销售",
  "产品竞品分析",
  "餐饮信息",
  "市场信息",
  "拜访话术",
  "销售人员信息",
];

// HSL 颜色值（与 globals.css 同步）
const DIMENSION_COLORS = [
  "hsl(9, 85%, 45%)",     // 产品基本信息 - HEINZ红
  "hsl(217, 91%, 55%)",   // 产品销售 - 蓝色
  "hsl(270, 70%, 55%)",   // 产品竞品分析 - 紫色
  "hsl(142, 70%, 42%)",   // 餐饮信息 - 绿色
  "hsl(38, 92%, 50%)",    // 市场信息 - 橙色
  "hsl(330, 70%, 55%)",   // 拜访话术 - 粉色
  "hsl(180, 65%, 45%)",   // 销售人员信息 - 青色
];

// 连线颜色（较淡）
const LINK_COLORS = [
  "rgba(196, 80, 60, 0.3)",
  "rgba(60, 120, 200, 0.3)",
  "rgba(150, 100, 180, 0.3)",
  "rgba(60, 160, 100, 0.3)",
  "rgba(220, 160, 50, 0.3)",
  "rgba(200, 100, 150, 0.3)",
  "rgba(60, 170, 170, 0.3)",
];

// 默认颜色（未分类）
const DEFAULT_COLOR = "hsl(0, 0%, 60%)";
const DEFAULT_LINK_COLOR = "rgba(150, 150, 150, 0.2)";

// ============ 辅助函数 ============

// 扁平化标签树
const flattenTags = (tagList: Tag[]): Tag[] => {
  const result: Tag[] = [];
  for (const tag of tagList) {
    result.push(tag);
    if (tag.children.length > 0) {
      result.push(...flattenTags(tag.children));
    }
  }
  return result;
};

// 查找标签的顶级父标签
const findRootTag = (tagId: string, tags: Tag[]): Tag | null => {
  const flatTags = flattenTags(tags);
  
  const findParentChain = (id: string): Tag | null => {
    const tag = flatTags.find((t) => t.id === id);
    if (!tag) return null;
    if (!tag.parentId) return tag;
    return findParentChain(tag.parentId);
  };
  
  return findParentChain(tagId);
};

// 获取维度索引（0-6），-1 表示未分类
const getDimensionIndex = (tagId: string, tags: Tag[]): number => {
  const rootTag = findRootTag(tagId, tags);
  if (!rootTag) return -1;
  return DIMENSION_NAMES.indexOf(rootTag.name);
};

// 根据文件类型获取图标符号（emoji 版本，备用）
const getFileIcon = (mimeType: string): string => {
  if (mimeType.startsWith("image/")) return "🖼️";
  if (mimeType.startsWith("video/")) return "🎬";
  if (mimeType.startsWith("audio/")) return "🎵";
  if (mimeType.includes("pdf")) return "📄";
  if (mimeType.includes("word") || mimeType.includes("document")) return "📝";
  if (mimeType.includes("excel") || mimeType.includes("sheet")) return "📊";
  if (mimeType.includes("powerpoint") || mimeType.includes("presentation")) return "📽️";
  return "📁";
};

// 根据文件类型获取简短文字标识（更可靠的渲染方式）
const getFileTypeLabel = (mimeType: string): string => {
  if (mimeType.startsWith("image/")) return "IMG";
  if (mimeType.startsWith("video/")) return "VID";
  if (mimeType.startsWith("audio/")) return "AUD";
  if (mimeType.includes("pdf")) return "PDF";
  if (mimeType.includes("word") || mimeType.includes("document")) return "DOC";
  if (mimeType.includes("excel") || mimeType.includes("sheet")) return "XLS";
  if (mimeType.includes("powerpoint") || mimeType.includes("presentation")) return "PPT";
  if (mimeType.includes("text") || mimeType.includes("txt")) return "TXT";
  if (mimeType.includes("json")) return "JSON";
  if (mimeType.includes("zip") || mimeType.includes("rar")) return "ZIP";
  return "FILE";
};

// ============ 主组件 ============

export const KnowledgeGraphView: React.FC<KnowledgeGraphViewProps> = ({
  materials,
  tags,
  selectedTagId,
  onPreview,
}) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const graphRef = useRef<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 800, height: 600 });
  const [hoveredNode, setHoveredNode] = useState<GraphNode | null>(null);
  const [loadedImages, setLoadedImages] = useState<Map<string, HTMLImageElement>>(new Map());
  const [imageLoadCount, setImageLoadCount] = useState(0);

  // 预加载所有图片
  useEffect(() => {
    const newImageMap = new Map<string, HTMLImageElement>();
    let loadCount = 0;
    const imageMaterials = materials.filter(m => m.type.startsWith("image/") && m.url);
    
    console.log(`[KnowledgeGraph] Starting to load ${imageMaterials.length} images`);
    
    imageMaterials.forEach((material) => {
      const img = new Image();
      img.onload = () => {
        console.log(`[KnowledgeGraph] Image loaded: ${material.name}, size: ${img.naturalWidth}x${img.naturalHeight}`);
        newImageMap.set(material.id, img);
        loadCount++;
        setLoadedImages(new Map(newImageMap));
        setImageLoadCount(loadCount);
      };
      img.onerror = (e) => {
        console.error(`[KnowledgeGraph] Failed to load image: ${material.name}`, e);
      };
      // 直接设置 src，不使用 crossOrigin
      img.src = material.url;
    });
    
    // 3秒后强制更新一次
    const timer = setTimeout(() => {
      console.log(`[KnowledgeGraph] Timer update: ${newImageMap.size} images loaded`);
      if (newImageMap.size > 0) {
        setLoadedImages(new Map(newImageMap));
        setImageLoadCount(newImageMap.size);
      }
    }, 3000);
    
    return () => {
      clearTimeout(timer);
    };
  }, [materials]);

  // 监听容器尺寸变化
  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.clientWidth,
          height: containerRef.current.clientHeight,
        });
      }
    };

    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    
    // 使用 ResizeObserver 监听容器变化
    const resizeObserver = new ResizeObserver(updateDimensions);
    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    return () => {
      window.removeEventListener("resize", updateDimensions);
      resizeObserver.disconnect();
    };
  }, []);

  // 获取筛选后的素材
  const filteredMaterials = useMemo(() => {
    if (selectedTagId === null) return materials;
    
    // 获取选中标签及其所有子标签 ID
    const getTagAndChildrenIds = (tagId: string): string[] => {
      const findTag = (tagList: Tag[], id: string): Tag | null => {
        for (const tag of tagList) {
          if (tag.id === id) return tag;
          const found = findTag(tag.children, id);
          if (found) return found;
        }
        return null;
      };

      const getAllIds = (tag: Tag): string[] => {
        const ids = [tag.id];
        for (const child of tag.children) {
          ids.push(...getAllIds(child));
        }
        return ids;
      };

      const tag = findTag(tags, tagId);
      return tag ? getAllIds(tag) : [tagId];
    };

    const validTagIds = getTagAndChildrenIds(selectedTagId);
    return materials.filter((m) => m.tagIds.some((id) => validTagIds.includes(id)));
  }, [materials, tags, selectedTagId]);

  // 构建图数据 - 大型网状结构
  const graphData = useMemo<GraphData>(() => {
    const nodes: GraphNode[] = [];
    const links: GraphLink[] = [];
    const addedLinks = new Set<string>(); // 避免重复连线

    // 辅助函数：添加连线
    const addLink = (id1: string, id2: string, color: string) => {
      if (id1 === id2) return;
      const linkId = id1 < id2 ? `${id1}-${id2}` : `${id2}-${id1}`;
      if (!addedLinks.has(linkId)) {
        addedLinks.add(linkId);
        links.push({ source: id1, target: id2, color });
      }
    };

    // 按维度分组素材
    const dimensionToMaterials = new Map<number, MaterialFile[]>();
    
    // 为每个素材创建节点并分组
    filteredMaterials.forEach((material) => {
      // 确定素材的主维度
      let dimIndex = -1;
      for (const tagId of material.tagIds) {
        const idx = getDimensionIndex(tagId, tags);
        if (idx >= 0) {
          dimIndex = idx;
          break;
        }
      }
      
      const color = dimIndex >= 0 ? DIMENSION_COLORS[dimIndex] : DEFAULT_COLOR;
      
      nodes.push({
        id: material.id,
        name: material.name,
        type: "material",
        material,
        dimensionIndex: dimIndex,
        color,
      });

      // 按维度分组
      if (!dimensionToMaterials.has(dimIndex)) {
        dimensionToMaterials.set(dimIndex, []);
      }
      dimensionToMaterials.get(dimIndex)!.push(material);
    });

    // 1. 同一维度内的文件连接（稀疏连接，避免太密集）
    dimensionToMaterials.forEach((materials, dimIndex) => {
      const linkColor = dimIndex >= 0 ? LINK_COLORS[dimIndex] : DEFAULT_LINK_COLOR;
      
      if (materials.length <= 5) {
        // 少量文件：全连接
        for (let i = 0; i < materials.length; i++) {
          for (let j = i + 1; j < materials.length; j++) {
            addLink(materials[i].id, materials[j].id, linkColor);
          }
        }
      } else {
        // 较多文件：链式连接 + 少量随机连接，形成松散网络
        // 链式连接（确保连通）
        for (let i = 0; i < materials.length - 1; i++) {
          addLink(materials[i].id, materials[i + 1].id, linkColor);
        }
        // 首尾相连形成环
        if (materials.length > 3) {
          addLink(materials[0].id, materials[materials.length - 1].id, linkColor);
        }
        // 添加少量随机连接增加网状感
        const extraLinks = Math.min(Math.floor(materials.length / 3), 8);
        for (let k = 0; k < extraLinks; k++) {
          const i = Math.floor(Math.random() * materials.length);
          const j = Math.floor(Math.random() * materials.length);
          if (i !== j) {
            addLink(materials[i].id, materials[j].id, linkColor);
          }
        }
      }
    });

    // 2. 跨维度连接 - 形成一个整体网络
    const dimensions = Array.from(dimensionToMaterials.keys()).filter(d => d >= 0);
    
    // 每个维度选择几个"代表"节点与其他维度连接
    for (let i = 0; i < dimensions.length; i++) {
      for (let j = i + 1; j < dimensions.length; j++) {
        const dim1 = dimensions[i];
        const dim2 = dimensions[j];
        const materials1 = dimensionToMaterials.get(dim1) || [];
        const materials2 = dimensionToMaterials.get(dim2) || [];
        
        if (materials1.length === 0 || materials2.length === 0) continue;
        
        // 每对维度之间建立 2-4 条跨维度连接
        const crossLinkCount = Math.min(3, Math.min(materials1.length, materials2.length));
        
        for (let k = 0; k < crossLinkCount; k++) {
          const m1 = materials1[k % materials1.length];
          const m2 = materials2[k % materials2.length];
          // 跨维度连接使用较淡的灰色
          addLink(m1.id, m2.id, "rgba(150, 150, 150, 0.15)");
        }
      }
    }

    // 3. 处理未分类的文件（dimIndex = -1）
    const unclassified = dimensionToMaterials.get(-1) || [];
    if (unclassified.length > 0 && dimensions.length > 0) {
      // 将未分类文件连接到各个维度
      unclassified.forEach((m, idx) => {
        const targetDim = dimensions[idx % dimensions.length];
        const targetMaterials = dimensionToMaterials.get(targetDim) || [];
        if (targetMaterials.length > 0) {
          addLink(m.id, targetMaterials[0].id, DEFAULT_LINK_COLOR);
        }
      });
    }

    return { nodes, links };
  }, [filteredMaterials, tags]);

  // 节点点击处理
  const handleNodeClick = useCallback(
    (node: GraphNode) => {
      if (node.type === "material" && node.material) {
        onPreview(node.material);
      }
    },
    [onPreview]
  );

  // 自定义节点渲染 - 带预览图的圆形节点
  const nodeCanvasObject = useCallback(
    (node: GraphNode, ctx: CanvasRenderingContext2D, globalScale: number) => {
      const x = node.x || 0;
      const y = node.y || 0;
      const isHovered = hoveredNode?.id === node.id;

      // 节点尺寸
      const size = isHovered ? 48 : 40;
      const radius = size / 2;
      const borderWidth = isHovered ? 4 : 3;
      
      // 绘制外发光效果
      if (isHovered) {
        ctx.beginPath();
        ctx.arc(x, y, radius + 10, 0, 2 * Math.PI);
        ctx.fillStyle = node.color.replace(")", ", 0.35)").replace("hsl(", "hsla(");
        ctx.fill();
      }
      
      // 尝试绘制图片
      const img = loadedImages.get(node.id);
      let imageDrawn = false;
      
      if (img && img.complete && img.naturalWidth > 0) {
        try {
          // 保存上下文状态
          ctx.save();
          
          // 创建圆形裁剪区域
          ctx.beginPath();
          ctx.arc(x, y, radius - borderWidth / 2, 0, 2 * Math.PI);
          ctx.clip();
          
          // 绘制图片（居中裁剪，覆盖整个圆形区域）
          const imgWidth = img.naturalWidth;
          const imgHeight = img.naturalHeight;
          const scale = size / Math.min(imgWidth, imgHeight) * 1.1;
          const drawWidth = imgWidth * scale;
          const drawHeight = imgHeight * scale;
          
          ctx.drawImage(
            img,
            x - drawWidth / 2,
            y - drawHeight / 2,
            drawWidth,
            drawHeight
          );
          imageDrawn = true;
          
          // 恢复上下文状态
          ctx.restore();
        } catch (e) {
          ctx.restore();
        }
      }
      
      if (!imageDrawn) {
        // 绘制白色背景圆形
        ctx.beginPath();
        ctx.arc(x, y, radius - borderWidth / 2, 0, 2 * Math.PI);
        ctx.fillStyle = "#f8f8f8";
        ctx.fill();
        
        // 绘制文件类型标识
        const fileType = getFileTypeLabel(node.material?.type || "");
        ctx.fillStyle = node.color;
        ctx.font = `bold ${radius * 0.5}px Inter, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(fileType, x, y);
      }
      
      // 绘制彩色边框圆环
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, 2 * Math.PI);
      ctx.strokeStyle = node.color;
      ctx.lineWidth = borderWidth;
      ctx.stroke();

      // 悬浮时显示文件名标签
      if (isHovered) {
        const fontSize = 12;
        ctx.font = `bold ${fontSize}px Inter, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "top";
        
        // 文件名背景
        const name = node.name.length > 25 ? node.name.substring(0, 22) + "..." : node.name;
        const textWidth = ctx.measureText(name).width;
        const padding = 6;
        
        ctx.fillStyle = node.color;
        ctx.beginPath();
        ctx.roundRect(x - textWidth / 2 - padding, y + radius + 8, textWidth + padding * 2, fontSize + padding * 2, 6);
        ctx.fill();
        
        ctx.fillStyle = "#ffffff";
        ctx.fillText(name, x, y + radius + 10 + padding);
      }
    },
    [hoveredNode, loadedImages]
  );

  // 节点指针区域（点击检测区域）
  const nodePointerAreaPaint = useCallback(
    (node: GraphNode, color: string, ctx: CanvasRenderingContext2D) => {
      const x = node.x || 0;
      const y = node.y || 0;
      const radius = 24; // 与节点大小匹配
      
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, 2 * Math.PI);
      ctx.fillStyle = color;
      ctx.fill();
    },
    []
  );

  // 配置力导向图参数
  useEffect(() => {
    if (graphRef.current) {
      const fg = graphRef.current;
      
      // 增加节点之间的斥力，让节点分散开
      fg.d3Force("charge")?.strength(-600);
      
      // 增加连线的默认长度
      fg.d3Force("link")?.distance(150);
      
      // 添加碰撞检测力，确保节点不会重叠
      // 节点半径 24 + 额外间距 = 50
      fg.d3Force("collide", forceCollide(50));
      
      // 重新加热模拟，让新的力生效
      fg.d3ReheatSimulation();
    }
  }, [graphData]);

  // 初始化时调整视图
  useEffect(() => {
    if (graphRef.current && graphData.nodes.length > 0) {
      // 延迟一下让力导向图稳定
      setTimeout(() => {
        graphRef.current?.zoomToFit(400, 80);
      }, 800);
    }
  }, [graphData.nodes.length]);

  // 图片加载完成后强制重新渲染
  useEffect(() => {
    if (graphRef.current && imageLoadCount > 0) {
      // 触发重新渲染 - 使用 d3ReheatSimulation 或轻微调整来刷新画布
      graphRef.current.d3ReheatSimulation();
    }
  }, [imageLoadCount, loadedImages.size]);

  if (filteredMaterials.length === 0) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-muted/50 flex items-center justify-center">
            <svg className="w-10 h-10 text-muted-foreground/50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 6v6l4 2" />
            </svg>
          </div>
          <p className="text-lg font-medium text-foreground mb-2">暂无数据</p>
          <p className="text-sm text-muted-foreground">当前筛选条件下没有素材</p>
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="w-full h-full relative">
      {/* 图例 */}
      <div className="absolute top-4 left-4 z-10 bg-card/90 backdrop-blur-sm rounded-xl border border-border/50 p-3 shadow-lg">
        <h4 className="text-xs font-semibold text-muted-foreground mb-2">维度图例</h4>
        <div className="space-y-1.5">
          {DIMENSION_NAMES.map((name, index) => (
            <div key={name} className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: DIMENSION_COLORS[index] }}
              />
              <span className="text-xs text-foreground">{name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 统计信息 */}
      <div className="absolute top-4 right-4 z-10 bg-card/90 backdrop-blur-sm rounded-xl border border-border/50 px-4 py-2 shadow-lg">
        <div className="flex items-center gap-4 text-sm">
          <div className="text-muted-foreground">
            素材: <span className="font-semibold text-foreground">{filteredMaterials.length}</span>
          </div>
          <div className="text-muted-foreground">
            标签: <span className="font-semibold text-foreground">{graphData.nodes.filter(n => n.type === "tag").length}</span>
          </div>
        </div>
      </div>

      {/* 悬浮提示 */}
      {hoveredNode && hoveredNode.type === "material" && hoveredNode.material && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 bg-card/95 backdrop-blur-sm rounded-xl border border-border/50 px-4 py-3 shadow-lg max-w-sm">
          <p className="text-sm font-medium text-foreground truncate">{hoveredNode.material.name}</p>
          <p className="text-xs text-muted-foreground mt-1">
            {hoveredNode.material.type} · 点击预览
          </p>
        </div>
      )}

      {/* 力导向图 */}
      <ForceGraph2D
        ref={graphRef}
        width={dimensions.width}
        height={dimensions.height}
        graphData={graphData}
        nodeId="id"
        nodeLabel=""
        nodeCanvasObject={nodeCanvasObject as any}
        nodeCanvasObjectMode={() => "replace"}
        nodePointerAreaPaint={nodePointerAreaPaint as any}
        linkColor={(link: any) => link.color}
        linkWidth={(link: any) => link.color.includes("150, 150, 150") ? 0.8 : 1.5}
        linkCurvature={0.15}
        onNodeClick={handleNodeClick as any}
        onNodeHover={(node: any) => setHoveredNode(node as GraphNode | null)}
        cooldownTicks={150}
        d3AlphaDecay={0.015}
        d3VelocityDecay={0.25}
        d3AlphaMin={0.001}
        enableNodeDrag={true}
        enableZoomInteraction={true}
        enablePanInteraction={true}
        backgroundColor="transparent"
        minZoom={0.3}
        maxZoom={5}
      />
    </div>
  );
};
