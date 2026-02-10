"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { BackIcon, FolderIcon, TrashIcon, PlusIcon } from "@/shared/ui/Icon";
import {
  getMaterials,
  getTags,
  deleteMaterialAction,
  updateMaterialTagsAction,
  createTagAction,
  renameTagAction,
  deleteTagAction,
  getSettingAction,
  saveSettingAction,
  getUploadUrlAction,
  confirmUploadAction,
  uploadMaterialAction,
  type MaterialData,
  type TagData,
} from "@/app/actions/materials";
import { KnowledgeGraphView } from "@/components/knowledge-graph/KnowledgeGraphView";

// 素材文件类型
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

// 标签类型
interface Tag {
  id: string;
  name: string;
  parentId: string | null;
  children: Tag[];
}

interface MaterialLibraryPageProps {
  onBack: () => void;
}

// 文件类型分类
type FileCategory = "image" | "video" | "audio" | "document" | "other";

// 根据 MIME 类型获取分类
const getFileCategory = (mimeType: string): FileCategory => {
  if (mimeType.startsWith("image/")) return "image";
  if (mimeType.startsWith("video/")) return "video";
  if (mimeType.startsWith("audio/")) return "audio";
  if (
    mimeType.includes("pdf") ||
    mimeType.includes("document") ||
    mimeType.includes("text") ||
    mimeType.includes("sheet") ||
    mimeType.includes("presentation") ||
    mimeType.includes("word") ||
    mimeType.includes("excel") ||
    mimeType.includes("powerpoint")
  ) {
    return "document";
  }
  return "other";
};

// 从文件名获取扩展名
const getFileExtension = (fileName: string): string => {
  const parts = fileName.split(".");
  if (parts.length > 1) {
    return parts.pop()?.toLowerCase() || "";
  }
  return "";
};

// 根据 MIME 类型获取扩展名
const getExtensionFromMime = (mimeType: string, fileName: string): string => {
  // 优先从文件名获取
  const extFromName = getFileExtension(fileName);
  if (extFromName) return extFromName.toUpperCase();

  // 从 MIME 类型推断
  const mimeMap: Record<string, string> = {
    "image/jpeg": "JPG",
    "image/png": "PNG",
    "image/gif": "GIF",
    "image/webp": "WEBP",
    "image/svg+xml": "SVG",
    "video/mp4": "MP4",
    "video/quicktime": "MOV",
    "video/webm": "WEBM",
    "video/x-msvideo": "AVI",
    "audio/mpeg": "MP3",
    "audio/wav": "WAV",
    "audio/flac": "FLAC",
    "audio/aac": "AAC",
    "application/pdf": "PDF",
    "application/msword": "DOC",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "DOCX",
    "application/vnd.ms-excel": "XLS",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": "XLSX",
    "application/vnd.ms-powerpoint": "PPT",
    "application/vnd.openxmlformats-officedocument.presentationml.presentation": "PPTX",
    "text/plain": "TXT",
    "text/csv": "CSV",
    "application/json": "JSON",
    "application/zip": "ZIP",
    "application/x-rar-compressed": "RAR",
  };

  return mimeMap[mimeType] || mimeType.split("/").pop()?.toUpperCase() || "FILE";
};

// 时间范围类型
type TimeRange = "today" | "week" | "month" | "year" | "custom" | "all";

// 时间范围选项
const TIME_RANGE_OPTIONS: { value: TimeRange; label: string }[] = [
  { value: "all", label: "全部时间" },
  { value: "today", label: "今天" },
  { value: "week", label: "本周" },
  { value: "month", label: "本月" },
  { value: "year", label: "今年" },
  { value: "custom", label: "自定义" },
];

// 文件类型筛选选项
const FILE_TYPE_OPTIONS: { value: FileCategory; label: string }[] = [
  { value: "image", label: "图片" },
  { value: "video", label: "视频" },
  { value: "audio", label: "音频" },
  { value: "document", label: "文档" },
  { value: "other", label: "其他" },
];

// 检查日期是否在范围内
const isDateInRange = (
  date: Date,
  range: TimeRange,
  customStart?: Date,
  customEnd?: Date
): boolean => {
  const now = new Date();
  const targetDate = new Date(date);

  switch (range) {
    case "all":
      return true;
    case "today": {
      const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      return targetDate >= todayStart;
    }
    case "week": {
      const weekStart = new Date(now);
      weekStart.setDate(now.getDate() - now.getDay());
      weekStart.setHours(0, 0, 0, 0);
      return targetDate >= weekStart;
    }
    case "month": {
      const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
      return targetDate >= monthStart;
    }
    case "year": {
      const yearStart = new Date(now.getFullYear(), 0, 1);
      return targetDate >= yearStart;
    }
    case "custom": {
      if (!customStart || !customEnd) return true;
      const start = new Date(customStart);
      start.setHours(0, 0, 0, 0);
      const end = new Date(customEnd);
      end.setHours(23, 59, 59, 999);
      return targetDate >= start && targetDate <= end;
    }
    default:
      return true;
  }
};

// 文件类型图标
const FileTypeIcon: React.FC<{ category: FileCategory; className?: string }> = ({
  category,
  className = "w-8 h-8",
}) => {
  switch (category) {
    case "image":
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
      );
    case "video":
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
          />
        </svg>
      );
    case "audio":
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"
          />
        </svg>
      );
    case "document":
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        </svg>
      );
    default:
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
          />
        </svg>
      );
  }
};

// 格式化文件大小
const formatFileSize = (bytes: number): string => {
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
  if (bytes < 1024 * 1024 * 1024) return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  return (bytes / (1024 * 1024 * 1024)).toFixed(1) + " GB";
};

// 格式化日期
const formatDate = (date: Date | number): string => {
  const d = date instanceof Date ? date : new Date(date);
  return d.toLocaleString("zh-CN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
};

// 图标组件
const UploadIcon: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
    />
  </svg>
);

const CloseIcon: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const ChevronRightIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
  </svg>
);

const ChevronDownIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
  </svg>
);

const TagIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
    />
  </svg>
);

const SidebarCollapseIcon: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
  </svg>
);

const SidebarExpandIcon: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M13 5l7 7-7 7M5 5l7 7-7 7" />
  </svg>
);

const MoreIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"
    />
  </svg>
);

const MoveIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"
    />
  </svg>
);

const SearchIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);

const FilterIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
  </svg>
);

const CalendarIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);

const CheckIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
);

// 网格视图图标
const GridViewIcon: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="3" width="7" height="7" rx="1" />
    <rect x="14" y="3" width="7" height="7" rx="1" />
    <rect x="3" y="14" width="7" height="7" rx="1" />
    <rect x="14" y="14" width="7" height="7" rx="1" />
  </svg>
);

// 图谱视图图标
const GraphViewIcon: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="3" />
    <circle cx="4" cy="6" r="2" />
    <circle cx="20" cy="6" r="2" />
    <circle cx="4" cy="18" r="2" />
    <circle cx="20" cy="18" r="2" />
    <path d="M9.5 10.5L5.5 7.5" />
    <path d="M14.5 10.5L18.5 7.5" />
    <path d="M9.5 13.5L5.5 16.5" />
    <path d="M14.5 13.5L18.5 16.5" />
  </svg>
);

// 视图模式类型
type ViewMode = "grid" | "graph";

// 多选下拉框组件
const MultiSelectDropdown: React.FC<{
  label: string;
  icon: React.ReactNode;
  options: { value: string; label: string }[];
  selected: Set<string>;
  onChange: (selected: Set<string>) => void;
}> = ({ label, icon, options, selected, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleOption = (value: string) => {
    const newSelected = new Set(selected);
    if (newSelected.has(value)) {
      newSelected.delete(value);
    } else {
      newSelected.add(value);
    }
    onChange(newSelected);
  };

  const selectAll = () => {
    if (selected.size === options.length) {
      onChange(new Set());
    } else {
      onChange(new Set(options.map((o) => o.value)));
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-2 px-3 py-2 rounded-lg border transition-colors text-sm ${
          selected.size > 0
            ? "border-primary bg-primary/10 text-primary"
            : "border-border hover:border-primary/50 text-foreground"
        }`}
      >
        {icon}
        <span>{label}</span>
        {selected.size > 0 && (
          <span className="ml-1 px-1.5 py-0.5 bg-primary text-white text-xs rounded-full">
            {selected.size}
          </span>
        )}
        <ChevronDownIcon className={`w-4 h-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-1 w-48 bg-card border border-border rounded-xl shadow-lg py-1 z-50">
          <button
            onClick={selectAll}
            className="w-full px-3 py-2 text-left text-sm hover:bg-muted transition-colors flex items-center gap-2 border-b border-border"
          >
            <div className={`w-4 h-4 border rounded flex items-center justify-center ${
              selected.size === options.length ? "bg-primary border-primary" : "border-muted-foreground"
            }`}>
              {selected.size === options.length && <CheckIcon className="w-3 h-3 text-white" />}
            </div>
            <span>{selected.size === options.length ? "取消全选" : "全选"}</span>
          </button>
          {options.map((option) => (
            <button
              key={option.value}
              onClick={() => toggleOption(option.value)}
              className="w-full px-3 py-2 text-left text-sm hover:bg-muted transition-colors flex items-center gap-2"
            >
              <div className={`w-4 h-4 border rounded flex items-center justify-center ${
                selected.has(option.value) ? "bg-primary border-primary" : "border-muted-foreground"
              }`}>
                {selected.has(option.value) && <CheckIcon className="w-3 h-3 text-white" />}
              </div>
              <span>{option.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

// 时间范围选择器
const TimeRangeSelector: React.FC<{
  value: TimeRange;
  onChange: (value: TimeRange) => void;
  customStart: string;
  customEnd: string;
  onCustomStartChange: (date: string) => void;
  onCustomEndChange: (date: string) => void;
}> = ({ value, onChange, customStart, customEnd, onCustomStartChange, onCustomEndChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selectedLabel = TIME_RANGE_OPTIONS.find((o) => o.value === value)?.label || "全部时间";

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-2 px-3 py-2 rounded-lg border transition-colors text-sm ${
          value !== "all"
            ? "border-primary bg-primary/10 text-primary"
            : "border-border hover:border-primary/50 text-foreground"
        }`}
      >
        <CalendarIcon className="w-4 h-4" />
        <span>{selectedLabel}</span>
        <ChevronDownIcon className={`w-4 h-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-1 w-64 bg-card border border-border rounded-xl shadow-lg py-1 z-50">
          {TIME_RANGE_OPTIONS.map((option) => (
            <button
              key={option.value}
              onClick={() => {
                onChange(option.value);
                if (option.value !== "custom") {
                  setIsOpen(false);
                }
              }}
              className={`w-full px-3 py-2 text-left text-sm hover:bg-muted transition-colors flex items-center gap-2 ${
                value === option.value ? "bg-primary/10 text-primary" : ""
              }`}
            >
              <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                value === option.value ? "border-primary" : "border-muted-foreground"
              }`}>
                {value === option.value && <div className="w-2 h-2 rounded-full bg-primary" />}
              </div>
              <span>{option.label}</span>
            </button>
          ))}

          {value === "custom" && (
            <div className="px-3 py-2 border-t border-border space-y-2">
              <div className="flex items-center gap-2">
                <label className="text-xs text-muted-foreground w-8">从</label>
                <input
                  type="date"
                  value={customStart}
                  onChange={(e) => onCustomStartChange(e.target.value)}
                  className="flex-1 px-2 py-1 text-sm border border-border rounded bg-background text-foreground"
                />
              </div>
              <div className="flex items-center gap-2">
                <label className="text-xs text-muted-foreground w-8">到</label>
                <input
                  type="date"
                  value={customEnd}
                  onChange={(e) => onCustomEndChange(e.target.value)}
                  className="flex-1 px-2 py-1 text-sm border border-border rounded bg-background text-foreground"
                />
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-full mt-1 px-3 py-1.5 bg-primary text-primary-foreground rounded text-sm font-medium hover:bg-primary/90 transition-colors"
              >
                确定
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// 扁平化标签树工具函数
const flattenTags = (
  tagList: Tag[],
  prefix = ""
): { id: string; name: string; fullPath: string }[] => {
  const result: { id: string; name: string; fullPath: string }[] = [];
  for (const tag of tagList) {
    const displayName = prefix ? `${prefix} / ${tag.name}` : tag.name;
    result.push({ id: tag.id, name: tag.name, fullPath: displayName });
    if (tag.children.length > 0) {
      result.push(...flattenTags(tag.children, displayName));
    }
  }
  return result;
};

// 标签树节点组件
const TagTreeItem: React.FC<{
  tag: Tag;
  level: number;
  selectedTagId: string | null;
  expandedTags: Set<string>;
  onSelect: (tagId: string | null) => void;
  onToggleExpand: (tagId: string) => void;
  onAddSubTag: (parentId: string) => void;
  onRenameTag: (tagId: string, newName: string) => void;
  onDeleteTag: (tagId: string) => void;
}> = ({
  tag,
  level,
  selectedTagId,
  expandedTags,
  onSelect,
  onToggleExpand,
  onAddSubTag,
  onRenameTag,
  onDeleteTag,
}) => {
  const [showMenu, setShowMenu] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(tag.name);
  const menuRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const hasChildren = tag.children.length > 0;
  const isExpanded = expandedTags.has(tag.id);
  const isSelected = selectedTagId === tag.id;

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setShowMenu(false);
      }
    };
    if (showMenu) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showMenu]);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const handleRename = () => {
    if (editName.trim() && editName !== tag.name) {
      onRenameTag(tag.id, editName.trim());
    } else {
      setEditName(tag.name);
    }
    setIsEditing(false);
  };

  return (
    <div>
      <div
        className={`
          group flex items-center gap-1 px-2 py-1.5 rounded-lg cursor-pointer transition-all
          ${isSelected ? "bg-primary/20 text-primary" : "hover:bg-muted/60 text-foreground"}
        `}
        style={{ paddingLeft: `${8 + level * 16}px` }}
        onClick={() => onSelect(tag.id)}
      >
        {hasChildren ? (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleExpand(tag.id);
            }}
            className="p-0.5 hover:bg-muted rounded transition-colors"
          >
            {isExpanded ? (
              <ChevronDownIcon className="w-3.5 h-3.5" />
            ) : (
              <ChevronRightIcon className="w-3.5 h-3.5" />
            )}
          </button>
        ) : (
          <span className="w-4" />
        )}

        <TagIcon className="w-3.5 h-3.5 text-muted-foreground" />

        {isEditing ? (
          <input
            ref={inputRef}
            type="text"
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
            onBlur={handleRename}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleRename();
              if (e.key === "Escape") {
                setEditName(tag.name);
                setIsEditing(false);
              }
            }}
            onClick={(e) => e.stopPropagation()}
            className="flex-1 bg-background border border-border rounded px-1 py-0.5 text-sm outline-none focus:ring-1 focus:ring-primary"
          />
        ) : (
          <span className="flex-1 text-sm truncate">{tag.name}</span>
        )}

        <div className="relative" ref={menuRef}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowMenu(!showMenu);
            }}
            className="p-1 opacity-0 group-hover:opacity-100 hover:bg-muted rounded transition-all"
          >
            <MoreIcon className="w-3.5 h-3.5" />
          </button>

          {showMenu && (
            <div className="absolute right-0 top-full mt-1 w-32 bg-card border border-border rounded-lg shadow-lg py-1 z-50">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onAddSubTag(tag.id);
                  setShowMenu(false);
                }}
                className="w-full px-3 py-1.5 text-left text-sm hover:bg-muted transition-colors"
              >
                添加子标签
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsEditing(true);
                  setShowMenu(false);
                }}
                className="w-full px-3 py-1.5 text-left text-sm hover:bg-muted transition-colors"
              >
                重命名
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDeleteTag(tag.id);
                  setShowMenu(false);
                }}
                className="w-full px-3 py-1.5 text-left text-sm text-destructive hover:bg-destructive/10 transition-colors"
              >
                删除
              </button>
            </div>
          )}
        </div>
      </div>

      {hasChildren && isExpanded && (
        <div>
          {tag.children.map((child) => (
            <TagTreeItem
              key={child.id}
              tag={child}
              level={level + 1}
              selectedTagId={selectedTagId}
              expandedTags={expandedTags}
              onSelect={onSelect}
              onToggleExpand={onToggleExpand}
              onAddSubTag={onAddSubTag}
              onRenameTag={onRenameTag}
              onDeleteTag={onDeleteTag}
            />
          ))}
        </div>
      )}
    </div>
  );
};

// 知识图谱侧边栏组件
const MaterialSidebar: React.FC<{
  tags: Tag[];
  selectedTagId: string | null;
  isCollapsed: boolean;
  onSelectTag: (tagId: string | null) => void;
  onToggleCollapse: () => void;
  onAddTag: (parentId: string | null) => void;
  onRenameTag: (tagId: string, newName: string) => void;
  onDeleteTag: (tagId: string) => void;
}> = ({
  tags,
  selectedTagId,
  isCollapsed,
  onSelectTag,
  onToggleCollapse,
  onAddTag,
  onRenameTag,
  onDeleteTag,
}) => {
  const [expandedTags, setExpandedTags] = useState<Set<string>>(new Set());

  const handleToggleExpand = useCallback((tagId: string) => {
    setExpandedTags((prev) => {
      const next = new Set(prev);
      if (next.has(tagId)) {
        next.delete(tagId);
      } else {
        next.add(tagId);
      }
      return next;
    });
  }, []);

  if (isCollapsed) {
    return (
      <div className="w-12 flex-shrink-0 bg-card/50 border-r border-border/40 flex flex-col items-center py-3">
        <button
          onClick={onToggleCollapse}
          className="p-2 hover:bg-muted rounded-lg transition-colors text-muted-foreground hover:text-foreground"
          title="展开侧边栏"
        >
          <SidebarExpandIcon className="w-4 h-4" />
        </button>
        <div className="mt-4 flex flex-col gap-2">
          <button
            onClick={() => onSelectTag(null)}
            className={`p-2 rounded-lg transition-colors ${
              selectedTagId === null
                ? "bg-primary/20 text-primary"
                : "hover:bg-muted text-muted-foreground"
            }`}
            title="全部"
          >
            <FolderIcon className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-56 flex-shrink-0 bg-card/50 border-r border-border/40 flex flex-col">
      <div className="flex items-center justify-between px-3 py-3 border-b border-border/40">
        <span className="text-sm font-semibold text-foreground">标签管理</span>
        <button
          onClick={onToggleCollapse}
          className="p-1.5 hover:bg-muted rounded-lg transition-colors text-muted-foreground hover:text-foreground"
          title="收起侧边栏"
        >
          <SidebarCollapseIcon className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 overflow-auto py-2 px-1 custom-scrollbar">
        <div
          onClick={() => onSelectTag(null)}
          className={`
            flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer transition-all mb-1
            ${selectedTagId === null ? "bg-primary/20 text-primary" : "hover:bg-muted/60 text-foreground"}
          `}
        >
          <FolderIcon className="w-4 h-4" />
          <span className="text-sm font-medium">全部</span>
        </div>

        {tags.map((tag) => (
          <TagTreeItem
            key={tag.id}
            tag={tag}
            level={0}
            selectedTagId={selectedTagId}
            expandedTags={expandedTags}
            onSelect={onSelectTag}
            onToggleExpand={handleToggleExpand}
            onAddSubTag={onAddTag}
            onRenameTag={onRenameTag}
            onDeleteTag={onDeleteTag}
          />
        ))}
      </div>

      <div className="p-2 border-t border-border/40">
        <button
          onClick={() => onAddTag(null)}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors"
        >
          <PlusIcon className="w-4 h-4" />
          新建标签组
        </button>
      </div>
    </div>
  );
};

// 管理标签弹窗组件（支持多选）
const ManageTagsModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  onSave: (tagIds: string[]) => void;
  tags: Tag[];
  currentTagIds: string[];
  fileName: string;
}> = ({ isOpen, onClose, onSave, tags, currentTagIds, fileName }) => {
  const [selectedTagIds, setSelectedTagIds] = useState<Set<string>>(new Set(currentTagIds));

  const flatTags = flattenTags(tags);

  useEffect(() => {
    if (isOpen) {
      setSelectedTagIds(new Set(currentTagIds));
    }
  }, [isOpen, currentTagIds]);

  const toggleTag = (tagId: string) => {
    setSelectedTagIds((prev) => {
      const next = new Set(prev);
      if (next.has(tagId)) {
        next.delete(tagId);
      } else {
        next.add(tagId);
      }
      return next;
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/30 backdrop-blur-sm">
      <div className="bg-card rounded-2xl p-6 w-full max-w-md shadow-2xl border border-border mx-4 max-h-[80vh] flex flex-col">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">管理标签</h3>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-muted rounded-lg transition-colors text-muted-foreground hover:text-foreground"
          >
            <CloseIcon className="w-5 h-5" />
          </button>
        </div>

        <div className="mb-4">
          <p className="text-sm text-muted-foreground mb-3">
            为 <span className="font-medium text-foreground">{fileName}</span> 选择标签（可多选）：
          </p>
          
          <div className="max-h-[300px] overflow-auto space-y-1 border border-border rounded-lg p-2">
            {flatTags.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-4">
                暂无标签，请先创建标签组
              </p>
            ) : (
              flatTags.map((tag) => (
                <label
                  key={tag.id}
                  className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-muted/60 cursor-pointer transition-colors"
                >
                  <input
                    type="checkbox"
                    checked={selectedTagIds.has(tag.id)}
                    onChange={() => toggleTag(tag.id)}
                    className="w-4 h-4 rounded border-border text-primary focus:ring-primary/50"
                  />
                  <span className="text-sm text-foreground">{tag.fullPath}</span>
                </label>
              ))
            )}
          </div>
          
          {selectedTagIds.size > 0 && (
            <p className="text-xs text-muted-foreground mt-2">
              已选择 {selectedTagIds.size} 个标签
            </p>
          )}
        </div>

        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2.5 border border-border text-foreground rounded-xl text-sm font-medium hover:bg-muted transition-colors"
          >
            取消
          </button>
          <button
            onClick={() => {
              onSave(Array.from(selectedTagIds));
              onClose();
            }}
            className="flex-1 px-4 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-medium hover:bg-heinz-600 transition-colors"
          >
            保存
          </button>
        </div>
      </div>
    </div>
  );
};

// 上传弹窗组件
const UploadModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  onUpload: (files: File[], tagIds: string[]) => void;
  isUploading: boolean;
  tags: Tag[];
  selectedTagId: string | null;
}> = ({ isOpen, onClose, onUpload, isUploading, tags, selectedTagId }) => {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [selectedTagIds, setSelectedTagIds] = useState<Set<string>>(
    selectedTagId ? new Set([selectedTagId]) : new Set()
  );
  const fileInputRef = useRef<HTMLInputElement>(null);

  const flatTags = flattenTags(tags);

  useEffect(() => {
    setSelectedTagIds(selectedTagId ? new Set([selectedTagId]) : new Set());
  }, [selectedTagId]);

  const toggleTag = (tagId: string) => {
    setSelectedTagIds((prev) => {
      const next = new Set(prev);
      if (next.has(tagId)) {
        next.delete(tagId);
      } else {
        next.add(tagId);
      }
      return next;
    });
  };

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      setSelectedFiles((prev) => [...prev, ...files]);
    }
  }, []);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files ? Array.from(e.target.files) : [];
    if (files.length > 0) {
      setSelectedFiles((prev) => [...prev, ...files]);
    }
  }, []);

  const removeFile = useCallback((index: number) => {
    setSelectedFiles((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const handleUpload = useCallback(() => {
    if (selectedFiles.length > 0) {
      onUpload(selectedFiles, Array.from(selectedTagIds));
      setSelectedFiles([]);
      setSelectedTagIds(new Set());
    }
  }, [selectedFiles, selectedTagIds, onUpload]);

  const handleClose = useCallback(() => {
    setSelectedFiles([]);
    onClose();
  }, [onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/30 backdrop-blur-sm">
      <div className="bg-card rounded-2xl p-6 w-full max-w-lg shadow-2xl border border-border mx-4 max-h-[80vh] flex flex-col">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">上传素材</h3>
          <button
            onClick={handleClose}
            className="p-1.5 hover:bg-muted rounded-lg transition-colors text-muted-foreground hover:text-foreground"
          >
            <CloseIcon className="w-5 h-5" />
          </button>
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-foreground mb-1.5">
            上传到标签（可多选）
          </label>
          <div className="max-h-[120px] overflow-auto space-y-1 border border-border rounded-lg p-2">
            {flatTags.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-2">
                暂无标签
              </p>
            ) : (
              flatTags.map((tag) => (
                <label
                  key={tag.id}
                  className="flex items-center gap-2 px-2 py-1.5 rounded hover:bg-muted/60 cursor-pointer transition-colors"
                >
                  <input
                    type="checkbox"
                    checked={selectedTagIds.has(tag.id)}
                    onChange={() => toggleTag(tag.id)}
                    className="w-4 h-4 rounded border-border text-primary focus:ring-primary/50"
                  />
                  <span className="text-sm text-foreground">{tag.fullPath}</span>
                </label>
              ))
            )}
          </div>
          {selectedTagIds.size > 0 && (
            <p className="text-xs text-muted-foreground mt-1">
              已选择 {selectedTagIds.size} 个标签
            </p>
          )}
        </div>

        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`
            border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all
            ${
              dragActive
                ? "border-primary bg-primary/10"
                : "border-border hover:border-primary/50 hover:bg-muted/30"
            }
          `}
        >
          <input
            ref={fileInputRef}
            type="file"
            multiple
            onChange={handleFileSelect}
            className="hidden"
            accept="*/*"
          />
          <UploadIcon className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
          <p className="text-sm text-foreground font-medium mb-1">点击或拖拽上传</p>
          <p className="text-xs text-muted-foreground">支持图片、视频、音频、文档等任意格式</p>
        </div>

        {selectedFiles.length > 0 && (
          <div className="mt-4 flex-1 overflow-auto">
            <p className="text-sm font-medium text-foreground mb-2">
              已选择 {selectedFiles.length} 个文件
            </p>
            <div className="space-y-2 max-h-[200px] overflow-auto">
              {selectedFiles.map((file, index) => {
                const category = getFileCategory(file.type);
                return (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-2 bg-muted/50 rounded-lg"
                  >
                    <div className="text-muted-foreground">
                      <FileTypeIcon category={category} className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-foreground truncate">{file.name}</p>
                      <p className="text-xs text-muted-foreground">{formatFileSize(file.size)}</p>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        removeFile(index);
                      }}
                      className="p-1 hover:bg-destructive/10 rounded text-muted-foreground hover:text-destructive transition-colors"
                    >
                      <CloseIcon className="w-4 h-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="flex gap-3 mt-6">
          <button
            onClick={handleClose}
            disabled={isUploading}
            className="flex-1 px-4 py-2.5 border border-border text-foreground rounded-xl text-sm font-medium hover:bg-muted transition-colors disabled:opacity-50"
          >
            取消
          </button>
          <button
            onClick={handleUpload}
            disabled={selectedFiles.length === 0 || isUploading}
            className="flex-1 px-4 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-medium hover:bg-heinz-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isUploading ? "上传中..." : `上传 (${selectedFiles.length})`}
          </button>
        </div>
      </div>
    </div>
  );
};

// 文件预览组件（缩略图）
const FilePreview: React.FC<{ file: MaterialFile }> = ({ file }) => {
  const category = getFileCategory(file.type);
  const extension = getExtensionFromMime(file.type, file.name);

  if (category === "image") {
    return (
      <img
        src={file.url}
        alt={file.name}
        className="w-full h-full object-cover"
      />
    );
  }

  if (category === "video") {
    return (
      <video
        src={file.url}
        className="w-full h-full object-cover"
        muted
      />
    );
  }

  // PDF 使用 iframe 预览第一页
  if (file.type === "application/pdf") {
    return (
      <div className="w-full h-full relative bg-white">
        <iframe
          src={`${file.url}#page=1&view=FitH&toolbar=0&navpanes=0`}
          className="w-full h-full pointer-events-none"
          title={file.name}
          style={{ transform: "scale(1)", transformOrigin: "top left" }}
        />
        {/* 遮罩层防止交互 */}
        <div className="absolute inset-0" />
      </div>
    );
  }

  // 音频：显示波形图标样式
  if (category === "audio") {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-purple-500/20 to-pink-500/20">
        <div className="flex items-end gap-1 h-12 mb-2">
          {[0.4, 0.7, 1, 0.6, 0.9, 0.5, 0.8, 0.3, 0.7, 0.5].map((h, i) => (
            <div
              key={i}
              className="w-1.5 bg-gradient-to-t from-purple-500 to-pink-400 rounded-full"
              style={{ height: `${h * 100}%` }}
            />
          ))}
        </div>
        <FileTypeIcon category="audio" className="w-8 h-8 text-purple-500/70" />
      </div>
    );
  }

  // 文档类型：显示文件扩展名样式的缩略图
  if (category === "document") {
    // 根据扩展名设置不同颜色
    const extColors: Record<string, { bg: string; text: string; accent: string }> = {
      DOC: { bg: "from-blue-500/20 to-blue-600/30", text: "text-blue-600", accent: "bg-blue-500" },
      DOCX: { bg: "from-blue-500/20 to-blue-600/30", text: "text-blue-600", accent: "bg-blue-500" },
      XLS: { bg: "from-green-500/20 to-green-600/30", text: "text-green-600", accent: "bg-green-500" },
      XLSX: { bg: "from-green-500/20 to-green-600/30", text: "text-green-600", accent: "bg-green-500" },
      CSV: { bg: "from-green-500/20 to-green-600/30", text: "text-green-600", accent: "bg-green-500" },
      PPT: { bg: "from-orange-500/20 to-red-500/30", text: "text-orange-600", accent: "bg-orange-500" },
      PPTX: { bg: "from-orange-500/20 to-red-500/30", text: "text-orange-600", accent: "bg-orange-500" },
      TXT: { bg: "from-gray-400/20 to-gray-500/30", text: "text-gray-600", accent: "bg-gray-500" },
      JSON: { bg: "from-yellow-500/20 to-amber-500/30", text: "text-amber-600", accent: "bg-amber-500" },
    };
    const colors = extColors[extension] || { bg: "from-gray-400/20 to-gray-500/30", text: "text-gray-600", accent: "bg-gray-500" };

    return (
      <div className={`w-full h-full flex flex-col items-center justify-center bg-gradient-to-br ${colors.bg}`}>
        <div className="relative">
          {/* 文档图标样式 */}
          <div className="w-16 h-20 bg-white rounded-lg shadow-md border border-gray-200 flex flex-col overflow-hidden">
            {/* 折角效果 */}
            <div className="absolute top-0 right-0 w-4 h-4">
              <div className="absolute top-0 right-0 w-4 h-4 bg-gray-200 rounded-bl-lg" />
              <div className="absolute top-0 right-0 w-3 h-3 bg-white" style={{ clipPath: "polygon(100% 0, 0 100%, 100% 100%)" }} />
            </div>
            {/* 内容线条 */}
            <div className="flex-1 p-2 pt-3 space-y-1.5">
              <div className={`h-1.5 ${colors.accent} rounded-full w-full opacity-60`} />
              <div className="h-1 bg-gray-300 rounded-full w-4/5" />
              <div className="h-1 bg-gray-300 rounded-full w-full" />
              <div className="h-1 bg-gray-300 rounded-full w-3/5" />
            </div>
            {/* 扩展名标签 */}
            <div className={`${colors.accent} py-1 px-2`}>
              <span className="text-white text-[10px] font-bold">{extension}</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 其他文件类型
  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-gray-400/20 to-gray-500/30">
      <div className="relative">
        <div className="w-16 h-20 bg-white rounded-lg shadow-md border border-gray-200 flex flex-col overflow-hidden">
          <div className="flex-1 flex items-center justify-center">
            <FileTypeIcon category="other" className="w-8 h-8 text-gray-400" />
          </div>
          <div className="bg-gray-500 py-1 px-2">
            <span className="text-white text-[10px] font-bold">{extension}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// 下载图标
const DownloadIcon: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
  </svg>
);

// 素材详情预览弹窗
const PreviewModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  file: MaterialFile | null;
  tags: Tag[];
}> = ({ isOpen, onClose, file, tags }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  // 关闭时重置播放状态
  useEffect(() => {
    if (!isOpen) {
      setIsPlaying(false);
      if (videoRef.current) {
        videoRef.current.pause();
        videoRef.current.currentTime = 0;
      }
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
    }
  }, [isOpen]);

  // ESC 键关闭
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !file) return null;

  const category = getFileCategory(file.type);
  const extension = getExtensionFromMime(file.type, file.name);

  // 获取标签名称
  const getTagNames = (): string[] => {
    if (file.tagIds.length === 0) return [];
    const flatTags = flattenTags(tags);
    return file.tagIds
      .map((id) => {
        const tag = flatTags.find((t) => t.id === id);
        return tag ? tag.name : null;
      })
      .filter((name): name is string => name !== null);
  };

  const tagNames = getTagNames();

  // 下载文件
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = file.url;
    link.download = file.name;
    link.target = "_blank";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // 渲染预览内容
  const renderPreviewContent = () => {
    switch (category) {
      case "image":
        return (
          <div className="flex-1 flex items-center justify-center p-4 overflow-auto">
            <img
              src={file.url}
              alt={file.name}
              className="max-w-full max-h-full object-contain rounded-lg shadow-lg"
            />
          </div>
        );

      case "video":
        return (
          <div className="flex-1 flex items-center justify-center p-4">
            <video
              ref={videoRef}
              src={file.url}
              controls
              autoPlay
              className="max-w-full max-h-full rounded-lg shadow-lg"
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
            />
          </div>
        );

      case "audio":
        return (
          <div className="flex-1 flex flex-col items-center justify-center p-8 gap-8">
            {/* 音频可视化样式 */}
            <div className="relative w-48 h-48 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
              <div className={`absolute inset-4 rounded-full bg-gradient-to-br from-primary/30 to-primary/10 ${isPlaying ? "animate-pulse" : ""}`} />
              <div className={`absolute inset-8 rounded-full bg-gradient-to-br from-primary/40 to-primary/15 ${isPlaying ? "animate-pulse" : ""}`} style={{ animationDelay: "150ms" }} />
              <div className="relative w-20 h-20 rounded-full bg-primary/60 flex items-center justify-center">
                <FileTypeIcon category="audio" className="w-10 h-10 text-white" />
              </div>
            </div>
            
            <div className="w-full max-w-md">
              <audio
                ref={audioRef}
                src={file.url}
                controls
                autoPlay
                className="w-full"
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
              />
            </div>
          </div>
        );

      case "document":
        // PDF 使用嵌入式预览
        if (file.type === "application/pdf") {
          return (
            <div className="flex-1 flex flex-col p-4">
              <iframe
                src={file.url}
                className="flex-1 w-full rounded-lg border border-border"
                title={file.name}
              />
            </div>
          );
        }
        // 其他文档显示信息
        return (
          <div className="flex-1 flex flex-col items-center justify-center p-8 gap-6">
            <div className="w-24 h-24 rounded-2xl bg-muted/50 flex items-center justify-center">
              <FileTypeIcon category="document" className="w-12 h-12 text-muted-foreground" />
            </div>
            <div className="text-center">
              <p className="text-lg font-medium text-foreground mb-2">文档文件</p>
              <p className="text-sm text-muted-foreground mb-4">
                此文件类型不支持在线预览，请下载后查看
              </p>
              <button
                onClick={handleDownload}
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-xl font-medium hover:bg-primary/90 transition-colors"
              >
                <DownloadIcon className="w-5 h-5" />
                下载文件
              </button>
            </div>
          </div>
        );

      default:
        return (
          <div className="flex-1 flex flex-col items-center justify-center p-8 gap-6">
            <div className="w-24 h-24 rounded-2xl bg-muted/50 flex items-center justify-center">
              <FileTypeIcon category="other" className="w-12 h-12 text-muted-foreground" />
            </div>
            <div className="text-center">
              <p className="text-lg font-medium text-foreground mb-2">未知文件类型</p>
              <p className="text-sm text-muted-foreground mb-4">
                此文件类型不支持预览，请下载后查看
              </p>
              <button
                onClick={handleDownload}
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-xl font-medium hover:bg-primary/90 transition-colors"
              >
                <DownloadIcon className="w-5 h-5" />
                下载文件
              </button>
            </div>
          </div>
        );
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-card rounded-2xl w-[90vw] h-[85vh] max-w-5xl shadow-2xl border border-border flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 头部 */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border/50">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <div className="px-2 py-1 bg-primary/10 text-primary rounded text-xs font-medium">
              {extension}
            </div>
            <h3 className="text-lg font-semibold text-foreground truncate" title={file.name}>
              {file.name}
            </h3>
          </div>
          <div className="flex items-center gap-2 ml-4">
            <button
              onClick={handleDownload}
              className="p-2 hover:bg-muted rounded-lg transition-colors text-muted-foreground hover:text-foreground"
              title="下载"
            >
              <DownloadIcon className="w-5 h-5" />
            </button>
            <button
              onClick={onClose}
              className="p-2 hover:bg-muted rounded-lg transition-colors text-muted-foreground hover:text-foreground"
              title="关闭"
            >
              <CloseIcon className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* 预览内容 */}
        <div className="flex-1 flex overflow-hidden bg-muted/20">
          {renderPreviewContent()}
        </div>

        {/* 底部信息栏 */}
        <div className="px-6 py-3 border-t border-border/50 bg-muted/30">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-4 text-muted-foreground">
              <span>大小: {formatFileSize(file.size)}</span>
              <span>类型: {file.type || "未知"}</span>
              <span>上传时间: {formatDate(file.createdAt)}</span>
            </div>
            {tagNames.length > 0 && (
              <div className="flex items-center gap-2">
                <span className="text-muted-foreground">标签:</span>
                <div className="flex items-center gap-1">
                  {tagNames.slice(0, 3).map((name, index) => (
                    <span
                      key={index}
                      className="px-2 py-0.5 bg-primary/10 text-primary text-xs rounded font-medium"
                    >
                      {name}
                    </span>
                  ))}
                  {tagNames.length > 3 && (
                    <span className="text-muted-foreground text-xs">
                      +{tagNames.length - 3}
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// 素材卡片组件
const MaterialCard: React.FC<{
  file: MaterialFile;
  tags: Tag[];
  onDelete: (id: string) => void;
  onManageTags: (id: string) => void;
  onPreview: (file: MaterialFile) => void;
}> = ({ file, tags, onDelete, onManageTags, onPreview }) => {
  const extension = getExtensionFromMime(file.type, file.name);

  // 获取素材所属的所有标签名称
  const getTagNames = (): string[] => {
    if (file.tagIds.length === 0) return [];
    const flatTags = flattenTags(tags);
    return file.tagIds
      .map((id) => {
        const tag = flatTags.find((t) => t.id === id);
        return tag ? tag.name : null;
      })
      .filter((name): name is string => name !== null);
  };

  const tagNames = getTagNames();

  return (
    <div
      className="group relative bg-card/60 backdrop-blur-sm border border-border/50 rounded-xl overflow-hidden hover:shadow-lg transition-all hover:scale-[1.02] cursor-pointer"
      onClick={() => onPreview(file)}
    >
      <div className="aspect-square relative overflow-hidden bg-muted/30">
        <FilePreview file={file} />

        <div className="absolute top-2 left-2 px-2 py-1 bg-black/60 backdrop-blur-sm text-white rounded text-xs font-medium">
          {extension}
        </div>

        {/* 操作按钮 */}
        <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-all">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onManageTags(file.id);
            }}
            className="p-1.5 bg-card/90 hover:bg-card text-foreground rounded-lg transition-colors"
            title="管理标签"
          >
            <MoveIcon className="w-4 h-4" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete(file.id);
            }}
            className="p-1.5 bg-destructive/90 hover:bg-destructive text-destructive-foreground rounded-lg transition-colors"
            title="删除"
          >
            <TrashIcon className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="p-3">
        <p className="text-sm font-medium text-foreground truncate" title={file.name}>
          {file.name}
        </p>
        <div className="mt-1.5">
          <div className="flex items-center gap-1 flex-wrap mb-1">
            {tagNames.length > 0 ? (
              tagNames.length <= 2 ? (
                tagNames.map((name, index) => (
                  <span
                    key={index}
                    className="px-1.5 py-0.5 bg-primary text-white text-xs rounded truncate max-w-[70px] font-medium"
                    title={name}
                  >
                    {name}
                  </span>
                ))
              ) : (
                <>
                  <span
                    className="px-1.5 py-0.5 bg-primary text-white text-xs rounded truncate max-w-[70px] font-medium"
                    title={tagNames[0]}
                  >
                    {tagNames[0]}
                  </span>
                  <span
                    className="px-1.5 py-0.5 bg-muted text-muted-foreground text-xs rounded font-medium"
                    title={tagNames.slice(1).join(", ")}
                  >
                    +{tagNames.length - 1}
                  </span>
                </>
              )
            ) : null}
          </div>
          <p className="text-xs text-muted-foreground">{formatFileSize(file.size)}</p>
        </div>
      </div>
    </div>
  );
};

// 设置 key
const SIDEBAR_COLLAPSED_KEY = "sidebar_collapsed";
const VIEW_MODE_KEY = "material_view_mode";

export const MaterialLibraryPage: React.FC<MaterialLibraryPageProps> = ({ onBack }) => {
  const [materials, setMaterials] = useState<MaterialFile[]>([]);
  const [tags, setTags] = useState<Tag[]>([]);
  const [selectedTagId, setSelectedTagId] = useState<string | null>(null);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [manageTagsModalData, setManageTagsModalData] = useState<{
    isOpen: boolean;
    fileId: string;
    fileName: string;
    currentTagIds: string[];
  }>({ isOpen: false, fileId: "", fileName: "", currentTagIds: [] });
  const [previewFile, setPreviewFile] = useState<MaterialFile | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>("grid");

  // 搜索和筛选状态
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFileTypes, setSelectedFileTypes] = useState<Set<string>>(new Set());
  const [timeRange, setTimeRange] = useState<TimeRange>("all");
  const [customStartDate, setCustomStartDate] = useState("");
  const [customEndDate, setCustomEndDate] = useState("");

  // 从数据库加载数据
  useEffect(() => {
    const loadData = async () => {
      try {
        // 加载数据
        const [storedMaterials, storedTags, storedCollapsed, storedViewMode] = await Promise.all([
          getMaterials(),
          getTags(),
          getSettingAction<boolean>(SIDEBAR_COLLAPSED_KEY, false),
          getSettingAction<ViewMode>(VIEW_MODE_KEY, "grid"),
        ]);

        // 转换数据格式
        setMaterials(storedMaterials.map((m: MaterialData) => ({
          ...m,
          createdAt: new Date(m.createdAt),
        })));
        setTags(convertTagDataToTag(storedTags));
        setIsSidebarCollapsed(storedCollapsed);
        setViewMode(storedViewMode);
      } catch (error) {
        console.error("Failed to load data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  // 转换 TagData 到 Tag 格式
  const convertTagDataToTag = (tagDataList: TagData[]): Tag[] => {
    return tagDataList.map((td) => ({
      id: td.id,
      name: td.name,
      parentId: td.parentId,
      children: convertTagDataToTag(td.children),
    }));
  };

  // 刷新素材列表
  const refreshMaterials = useCallback(async () => {
    try {
      const storedMaterials = await getMaterials();
      setMaterials(storedMaterials.map((m: MaterialData) => ({
        ...m,
        createdAt: new Date(m.createdAt),
      })));
    } catch (error) {
      console.error("Failed to refresh materials:", error);
    }
  }, []);

  // 刷新标签列表
  const refreshTags = useCallback(async () => {
    try {
      const storedTags = await getTags();
      setTags(convertTagDataToTag(storedTags));
    } catch (error) {
      console.error("Failed to refresh tags:", error);
    }
  }, []);

  // 切换侧边栏折叠状态
  const toggleSidebarCollapse = useCallback(() => {
    setIsSidebarCollapsed((prev) => {
      const newValue = !prev;
      saveSettingAction(SIDEBAR_COLLAPSED_KEY, newValue).catch((error) => {
        console.error("Failed to save sidebar state:", error);
      });
      return newValue;
    });
  }, []);

  // 切换视图模式
  const toggleViewMode = useCallback((mode: ViewMode) => {
    setViewMode(mode);
    saveSettingAction(VIEW_MODE_KEY, mode).catch((error) => {
      console.error("Failed to save view mode:", error);
    });
  }, []);

  // 添加标签
  const handleAddTag = useCallback(
    async (parentId: string | null) => {
      const result = await createTagAction("新标签", parentId);
      if (result.success) {
        await refreshTags();
      }
    },
    [refreshTags]
  );

  // 重命名标签
  const handleRenameTag = useCallback(
    async (tagId: string, newName: string) => {
      const result = await renameTagAction(tagId, newName);
      if (result.success) {
        await refreshTags();
      }
    },
    [refreshTags]
  );

  // 删除标签
  const handleDeleteTag = useCallback(
    async (tagId: string) => {
      const result = await deleteTagAction(tagId);
      if (result.success) {
        await Promise.all([refreshTags(), refreshMaterials()]);
        if (selectedTagId === tagId) {
          setSelectedTagId(null);
        }
      }
    },
    [selectedTagId, refreshTags, refreshMaterials]
  );

  // 上传单个文件（带自动回退机制）
  const uploadSingleFile = async (
    file: File,
    tagIds: string[]
  ): Promise<{ success: boolean; error?: string }> => {
    // 尝试直传方式（小于 50MB 的文件走服务器端更稳定）
    const DIRECT_UPLOAD_THRESHOLD = 50 * 1024 * 1024; // 50MB

    if (file.size > DIRECT_UPLOAD_THRESHOLD) {
      // 大文件：尝试预签名 URL 直传
      try {
        const urlResult = await getUploadUrlAction(file.name, file.type, file.size);
        
        if (urlResult.success && urlResult.data) {
          const { key, uploadUrl } = urlResult.data;

          const uploadResponse = await fetch(uploadUrl, {
            method: "PUT",
            body: file,
            headers: { "Content-Type": file.type },
          });

          if (uploadResponse.ok) {
            const confirmResult = await confirmUploadAction(
              key,
              file.name,
              file.type,
              file.size,
              tagIds
            );

            if (confirmResult.success) {
              return { success: true };
            }
          }
        }
        // 直传失败，回退到服务器端上传
        console.log(`[Upload] 直传失败，回退到服务器端上传: ${file.name}`);
      } catch {
        console.log(`[Upload] 直传出错，回退到服务器端上传: ${file.name}`);
      }
    }

    // 小文件或直传失败：使用服务器端上传
    const formData = new FormData();
    formData.append("file", file);
    formData.append("tagIds", JSON.stringify(tagIds));

    const result = await uploadMaterialAction(formData);
    return { success: result.success, error: result.error };
  };

  // 上传文件到 R2 + 保存到数据库
  const handleUpload = useCallback(
    async (files: File[], tagIds: string[]) => {
      setIsUploading(true);
      const errors: string[] = [];
      let successCount = 0;

      try {
        // 并行处理所有文件
        await Promise.all(
          files.map(async (file) => {
            const result = await uploadSingleFile(file, tagIds);
            if (result.success) {
              successCount++;
            } else {
              errors.push(`${file.name}: ${result.error || "上传失败"}`);
            }
          })
        );

        if (successCount > 0) {
          await refreshMaterials();
          setShowUploadModal(false);
        }

        if (errors.length > 0) {
          console.error("Some files failed to upload:", errors);
        }
      } catch (error) {
        console.error("Upload failed:", error);
      } finally {
        setIsUploading(false);
      }
    },
    [refreshMaterials]
  );

  // 删除文件（同时从 R2 和数据库删除）
  const handleDelete = useCallback(
    async (id: string) => {
      try {
        const result = await deleteMaterialAction(id);
        if (result.success) {
          await refreshMaterials();
        } else {
          console.error("Failed to delete:", result.error);
        }
      } catch (error) {
        console.error("Failed to delete:", error);
      }
    },
    [refreshMaterials]
  );

  // 打开管理标签弹窗
  const handleOpenManageTagsModal = useCallback(
    (fileId: string) => {
      const file = materials.find((m) => m.id === fileId);
      if (file) {
        setManageTagsModalData({
          isOpen: true,
          fileId: file.id,
          fileName: file.name,
          currentTagIds: file.tagIds,
        });
      }
    },
    [materials]
  );

  // 保存素材标签
  const handleSaveTags = useCallback(
    async (tagIds: string[]) => {
      const result = await updateMaterialTagsAction(manageTagsModalData.fileId, tagIds);
      if (result.success) {
        await refreshMaterials();
      }
    },
    [manageTagsModalData.fileId, refreshMaterials]
  );

  // 获取当前标签及其所有子标签的ID
  const getTagAndChildrenIds = useCallback(
    (tagId: string): string[] => {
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
    },
    [tags]
  );

  // 过滤素材
  const filteredMaterials = materials.filter((m) => {
    // 标签筛选
    if (selectedTagId !== null) {
      const tagIds = getTagAndChildrenIds(selectedTagId);
      if (!m.tagIds.some((id) => tagIds.includes(id))) {
        return false;
      }
    }

    // 搜索筛选（按文件名）
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      if (!m.name.toLowerCase().includes(query)) {
        return false;
      }
    }

    // 文件类型筛选
    if (selectedFileTypes.size > 0) {
      const category = getFileCategory(m.type);
      if (!selectedFileTypes.has(category)) {
        return false;
      }
    }

    // 时间范围筛选
    if (timeRange !== "all") {
      const customStart = customStartDate ? new Date(customStartDate) : undefined;
      const customEnd = customEndDate ? new Date(customEndDate) : undefined;
      if (!isDateInRange(m.createdAt, timeRange, customStart, customEnd)) {
        return false;
      }
    }

    return true;
  });

  // 清除所有筛选
  const clearFilters = useCallback(() => {
    setSearchQuery("");
    setSelectedFileTypes(new Set());
    setTimeRange("all");
    setCustomStartDate("");
    setCustomEndDate("");
  }, []);

  // 是否有激活的筛选条件
  const hasActiveFilters = searchQuery.trim() || selectedFileTypes.size > 0 || timeRange !== "all";

  // 获取当前选中标签的名称
  const getSelectedTagName = (): string => {
    if (selectedTagId === null) return "全部";
    const flatTags = flattenTags(tags);
    const tag = flatTags.find((t) => t.id === selectedTagId);
    return tag ? tag.name : "全部";
  };

  return (
    <div className="flex flex-col h-full">
      {/* 头部 */}
      <div className="flex flex-col border-b border-border/40">
        {/* 第一行：标题和上传按钮 */}
        <div className="flex items-center justify-between p-4 pb-3">
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className="p-2 hover:bg-muted rounded-xl transition-colors"
            >
              <BackIcon className="w-5 h-5 text-muted-foreground" />
            </button>
            <div>
              <h1 className="text-xl font-bold text-foreground">知识图谱</h1>
              <p className="text-xs text-muted-foreground">
                {filteredMaterials.length > 0
                  ? `${getSelectedTagName()} · ${filteredMaterials.length} 个素材${hasActiveFilters ? " (已筛选)" : ""}`
                  : "上传并管理您的素材文件"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* 视图切换按钮 */}
            <div className="flex items-center bg-muted/50 rounded-lg p-1 border border-border/50">
              <button
                onClick={() => toggleViewMode("grid")}
                className={`p-2 rounded-md transition-all ${
                  viewMode === "grid"
                    ? "bg-card text-primary shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
                title="卡片视图"
              >
                <GridViewIcon className="w-4 h-4" />
              </button>
              <button
                onClick={() => toggleViewMode("graph")}
                className={`p-2 rounded-md transition-all ${
                  viewMode === "graph"
                    ? "bg-card text-primary shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
                title="图谱视图"
              >
                <GraphViewIcon className="w-4 h-4" />
              </button>
            </div>

            <button
              onClick={() => setShowUploadModal(true)}
              className="flex items-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-xl font-semibold text-sm shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 transition-all hover:scale-[1.02]"
            >
              <PlusIcon className="w-4 h-4" />
              上传素材
            </button>
          </div>
        </div>

        {/* 第二行：搜索栏和筛选器 */}
        <div className="flex items-center gap-3 px-4 pb-4">
          {/* 搜索栏 */}
          <div className="relative flex-1 max-w-md">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜索素材..."
              className="w-full pl-10 pr-4 py-2 bg-muted/50 border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 hover:bg-muted rounded-full text-muted-foreground hover:text-foreground transition-colors"
              >
                <CloseIcon className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* 文件类型筛选 */}
          <MultiSelectDropdown
            label="文件类型"
            icon={<FilterIcon className="w-4 h-4" />}
            options={FILE_TYPE_OPTIONS}
            selected={selectedFileTypes}
            onChange={setSelectedFileTypes}
          />

          {/* 时间范围筛选 */}
          <TimeRangeSelector
            value={timeRange}
            onChange={setTimeRange}
            customStart={customStartDate}
            customEnd={customEndDate}
            onCustomStartChange={setCustomStartDate}
            onCustomEndChange={setCustomEndDate}
          />

          {/* 清除筛选按钮 */}
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors"
            >
              清除筛选
            </button>
          )}
        </div>
      </div>

      {/* 主体内容 */}
      <div className="flex-1 flex overflow-hidden">
        {/* 侧边栏 */}
        <MaterialSidebar
          tags={tags}
          selectedTagId={selectedTagId}
          isCollapsed={isSidebarCollapsed}
          onSelectTag={setSelectedTagId}
          onToggleCollapse={toggleSidebarCollapse}
          onAddTag={handleAddTag}
          onRenameTag={handleRenameTag}
          onDeleteTag={handleDeleteTag}
        />

        {/* 内容区域 */}
        <div className={`flex-1 overflow-hidden ${viewMode === "grid" ? "overflow-auto p-4 custom-scrollbar" : ""}`}>
          {isLoading ? (
            <div className="flex items-center justify-center h-full">
              <div className="flex flex-col items-center gap-3">
                <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                <p className="text-sm text-muted-foreground">加载中...</p>
              </div>
            </div>
          ) : viewMode === "graph" ? (
            /* 知识图谱视图 */
            <KnowledgeGraphView
              materials={materials.map((m) => ({
                ...m,
                createdAt: m.createdAt,
              }))}
              tags={tags}
              selectedTagId={selectedTagId}
              onPreview={setPreviewFile}
            />
          ) : filteredMaterials.length === 0 ? (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <FolderIcon className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
                <p className="text-lg font-medium text-foreground mb-2">暂无素材</p>
                <p className="text-sm text-muted-foreground mb-4">
                  {selectedTagId === null
                    ? "点击上方按钮上传您的第一个素材"
                    : "当前标签下没有素材"}
                </p>
                <button
                  onClick={() => setShowUploadModal(true)}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-heinz-600 transition-colors"
                >
                  <PlusIcon className="w-4 h-4" />
                  立即上传
                </button>
              </div>
            </div>
          ) : (
            /* 卡片网格视图 */
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
              {filteredMaterials.map((file) => (
                <MaterialCard
                  key={file.id}
                  file={file}
                  tags={tags}
                  onDelete={handleDelete}
                  onManageTags={handleOpenManageTagsModal}
                  onPreview={setPreviewFile}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* 上传弹窗 */}
      <UploadModal
        isOpen={showUploadModal}
        onClose={() => setShowUploadModal(false)}
        onUpload={handleUpload}
        isUploading={isUploading}
        tags={tags}
        selectedTagId={selectedTagId}
      />

      {/* 管理标签弹窗 */}
      <ManageTagsModal
        isOpen={manageTagsModalData.isOpen}
        onClose={() =>
          setManageTagsModalData({ isOpen: false, fileId: "", fileName: "", currentTagIds: [] })
        }
        onSave={handleSaveTags}
        tags={tags}
        currentTagIds={manageTagsModalData.currentTagIds}
        fileName={manageTagsModalData.fileName}
      />

      {/* 素材预览弹窗 */}
      <PreviewModal
        isOpen={previewFile !== null}
        onClose={() => setPreviewFile(null)}
        file={previewFile}
        tags={tags}
      />
    </div>
  );
};
