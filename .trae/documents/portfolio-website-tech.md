# 作品展示网站技术架构文档

## 1. 架构设计

```
┌─────────────────────────────────────────────────────────────┐
│                      Frontend (SPA)                         │
├─────────────────────────────────────────────────────────────┤
│  React@18 + TailwindCSS@3 + Vite + Framer Motion           │
├─────────────────────────────────────────────────────────────┤
│  Components: Header, Hero, ProjectCard, ProjectModal      │
│  Hooks: useScrollAnimation, useIntersectionObserver        │
└─────────────────────────────────────────────────────────────┘
```

## 2. 技术选型

| 技术 | 版本 | 用途 |
|------|------|------|
| React | 18.x | UI框架 |
| TailwindCSS | 3.x | 样式框架 |
| Vite | 5.x | 构建工具 |
| Framer Motion | 11.x | 动画库 |
| Lucide React | 最新 | 图标库 |

## 3. 路由设计

| 路由 | 页面 | 描述 |
|------|------|------|
| / | HomePage | 首页（单页应用，包含所有项目）|

## 4. 组件结构

```
src/
├── App.tsx                 # 主应用入口
├── main.tsx               # React挂载
├── index.css              # 全局样式 + Tailwind指令
├── components/
│   ├── Header.tsx         # 顶部导航栏
│   ├── Hero.tsx           # Hero区域
│   ├── ProjectSection.tsx # 项目展示区域
│   ├── ProjectCard.tsx    # 项目卡片
│   ├── ProjectModal.tsx   # 项目详情弹窗
│   └── Footer.tsx         # 页脚
├── data/
│   └── projects.ts        # 项目数据
└── hooks/
    └── useIntersectionObserver.ts  # 滚动动画Hook
```

## 5. 项目数据结构

```typescript
interface Project {
  id: string;
  title: string;
  category: string;
  icon: string;
  gradient: string;
  description: string;
  highlights: string[];
  achievements: string[];
  techStack: string[];
  color: string;
}
```

## 6. 核心交互

1. **入场动画**：页面加载时，Hero区域渐入 + 项目卡片依次延迟出现
2. **滚动视差**：背景粒子效果随滚动轻微移动
3. **卡片悬停**：边框光效 + 轻微上浮 + 阴影加深
4. **详情弹窗**：点击卡片展开全屏详情，带背景模糊
5. **移动端**：触摸友好的滑动交互

## 7. 性能优化

- 图片懒加载
- 组件代码分割
- CSS动画优先（减少JS动画开销）
- Tailwind CSS purge（移除未使用样式）
