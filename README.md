# Liquid Glass Craft UI

一个融合 **Apple Liquid Glass（液态玻璃）美学** 与 **9 个顶级开源 React 组件库** 的交互式样板项目，同时内置可复用的 Agent Skill（`apple-liquid-glass-ui`），告别从零手搓交互组件。

## 特性亮点

- **3 层液态玻璃光学体系**：动态丝绸光影壁纸 + 通透主窗口 + 低不透明度内层卡片 + SVG `feDisplacementMap` 凸面边缘折射胶囊，避免多层模糊发灰。
- **120fps GPU 流畅动画**：纯 `translate3d` / `scale` / `opacity` 弹簧过渡曲线、iOS 滑动分段控制器、方向感知舞台切换、余弦波浪放大 Dock。
- **舞台 / 总览双视图 + 核心代码即看即拷**：支持聚焦单组件交互、3×3 全景总览，以及一键切换并复制每个组件的精简生产级代码。
- **内置 Agent Skill**：仓库内 `.agents/skills/apple-liquid-glass-ui/` 完整沉淀了这套视觉与动效设计规范，Clone 后即可直接被 AI Coding Agent 发现并调用。

## 内置 9 个开源组件库

| # | 组件库 | 场景 | 仓库 |
|---|---|---|---|
| 01 | **Sonner** | 消息堆栈 | [emilkowalski/sonner](https://github.com/emilkowalski/sonner) |
| 02 | **cmdk** | 搜索面板 (`⌘K`) | [pacocoursey/cmdk](https://github.com/pacocoursey/cmdk) |
| 03 | **input-otp** | 验证码输入 | [guilhermerodz/input-otp](https://github.com/guilhermerodz/input-otp) |
| 04 | **Embla Carousel** | 物理惯性轮播图 | [davidjerleke/embla-carousel](https://github.com/davidjerleke/embla-carousel) |
| 05 | **dnd-kit** | 拖拽排序清单 | [clauderic/dnd-kit](https://github.com/clauderic/dnd-kit) |
| 06 | **React DayPicker** | 圆弧日历与区间选择 | [gpbl/react-day-picker](https://github.com/gpbl/react-day-picker) |
| 07 | **react-dropzone** | 拖拽文件上传与预览 | [react-dropzone/react-dropzone](https://github.com/react-dropzone/react-dropzone) |
| 08 | **TanStack Table** | 排序筛选数据表 | [TanStack/table](https://github.com/TanStack/table) |
| 09 | **Floating UI** | 智能防溢出气泡与浮层 | [floating-ui/floating-ui](https://github.com/floating-ui/floating-ui) |

## 本地运行

```bash
npm install
npm run dev
```

打开浏览器访问 `http://localhost:5173/` 即可体验。

## 使用内置 Skill

本仓库在 [`.agents/skills/apple-liquid-glass-ui/SKILL.md`](./.agents/skills/apple-liquid-glass-ui/SKILL.md) 中包含完整的液态玻璃 UI 设计与工程规范（以及 [`references/liquid-glass-patterns.md`](./.agents/skills/apple-liquid-glass-ui/references/liquid-glass-patterns.md) 样式模板）：

- 在支持 `.agents/skills/` 的 AI 编程助手（如 Antigravity）中打开本仓库即可自动加载；
- 若需全局复用，将 `.agents/skills/apple-liquid-glass-ui` 复制到 `~/.gemini/config/skills/` 即可。
