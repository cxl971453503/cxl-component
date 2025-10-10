# CXL Component Library

一个功能强大的 React 组件库，专注于提供高质量的 UI 组件，支持 Tailwind CSS 和 TypeScript。

## ✨ 特性

- 🎨 **现代化设计** - 基于 Tailwind CSS 的美观组件
- 🔧 **高度可定制** - 支持多种配置选项和样式定制
- 📱 **响应式** - 完美适配各种屏幕尺寸
- 🎭 **流畅动画** - 丰富的过渡效果和交互体验
- 🛡️ **类型安全** - 完整的 TypeScript 类型定义
- 🚀 **性能优化** - 使用 tailwind-merge 智能处理样式冲突
- 📦 **轻量级** - 按需引入，减少包体积

## 🎯 核心组件

### CardCarousel 卡片切换组件

一个功能强大的卡片切换组件，支持多种配置选项和自定义样式。

#### 主要特性

- ✅ **智能缩放** - 根据位置自动调整缩放源点
- ✅ **自适应高度** - 根据卡片内容自动调整容器高度
- ✅ **流畅动画** - 支持多种间距和可见数量配置
- ✅ **完全可定制** - 支持自定义样式和类名
- ✅ **TypeScript** - 完整的类型定义和智能提示

## 环境要求

- **Node.js**: >= 20.0.0
- **npm**: >= 8.0.0
- **React**: >= 16.8.0

## 安装

```bash
npm install cxl-react-components
```

## 🚀 快速开始

### 安装

```bash
npm install cxl-react-components
```

### 基础用法

```tsx
import React from "react";
import { CardCarousel, Card } from "cxl-react-components";

const data = [
  {
    id: 1,
    title: "产品 1",
    description: "这是第一个产品",
    price: "¥99",
    image: "🛍️",
  },
  {
    id: 2,
    title: "产品 2",
    description: "这是第二个产品",
    price: "¥199",
    image: "📱",
  },
  {
    id: 3,
    title: "产品 3",
    description: "这是第三个产品",
    price: "¥299",
    image: "💻",
  },
];

function App() {
  return (
    <CardCarousel
      data={data}
      visibleCount={3}
      defaultIndex={1}
      cardWidth={120}
      cardSpacing={0}
    >
      {data.map((item, index) => (
        <Card key={item.id} index={index}>
          <div className="w-64 h-80 bg-white rounded-xl shadow-lg border border-gray-200 flex flex-col items-center justify-center p-6">
            <div className="text-6xl mb-4">{item.image}</div>
            <h3 className="text-xl font-bold mb-2 text-gray-800">
              {item.title}
            </h3>
            <p className="text-sm text-gray-600 text-center mb-4">
              {item.description}
            </p>
            <div className="text-2xl font-bold text-blue-600">{item.price}</div>
          </div>
        </Card>
      ))}
    </CardCarousel>
  );
}
```

### 高级配置

```tsx
import { CardCarousel, Card, cn } from "cxl-react-components";

function AdvancedExample() {
  return (
    <CardCarousel
      data={data}
      visibleCount={5}
      defaultIndex={2}
      cardWidth={100}
      cardSpacing={50}
      className="h-96"
    >
      {data.map((item, index) => (
        <Card
          key={item.id}
          index={index}
          className="hover:scale-110 transition-transform duration-300"
        >
          <div
            className={cn(
              "w-48 h-64 rounded-lg text-white flex flex-col items-center justify-center p-4",
              "bg-gradient-to-br from-purple-400 to-pink-400",
              "transition-all duration-300 ease-in-out",
              "card-carousel-inactive:opacity-60 card-carousel-inactive:shadow-md",
              "card-carousel-active:opacity-100 card-carousel-active:shadow-xl"
            )}
          >
            <div className="text-4xl mb-2">{item.image}</div>
            <h4 className="text-lg font-bold text-center mb-2">{item.title}</h4>
            <p className="text-sm text-center opacity-90">{item.price}</p>
          </div>
        </Card>
      ))}
    </CardCarousel>
  );
}
```

## 📚 API 文档

### CardCarousel Props

| 属性名       | 说明             | 类型      | 默认值 |
| ------------ | ---------------- | --------- | ------ |
| data         | 卡片数据数组     | any[]     | —      |
| visibleCount | 可见卡片数量     | number    | 3      |
| defaultIndex | 默认选中卡片索引 | number    | 0      |
| cardSpacing  | 卡片间距（像素） | number    | 0      |
| cardWidth    | 卡片宽度（像素） | number    | 120    |
| className    | 自定义类名       | string    | —      |
| children     | 子组件           | ReactNode | —      |

### Card Props

| 属性名    | 说明       | 类型      | 默认值 |
| --------- | ---------- | --------- | ------ |
| index     | 卡片索引   | number    | —      |
| className | 自定义类名 | string    | —      |
| children  | 子组件     | ReactNode | —      |

### 工具函数

#### cn 函数

用于智能合并 Tailwind CSS 类名的工具函数：

```tsx
import { cn } from "cxl-react-components";

// 基本用法
cn("px-4 py-2", "bg-blue-500", "text-white");

// 条件类名
cn("base-class", isActive && "active-class", className);

// 数组形式
cn(["px-4", "py-2"], ["bg-blue-500"], className);
```

## 🎨 样式定制

### Tailwind CSS 集成

组件库完全支持 Tailwind CSS，使用 `tailwind-merge` 智能处理样式冲突：

```tsx
import { CardCarousel, Card, cn } from "cxl-react-components";

function CustomStyledExample() {
  return (
    <CardCarousel
      data={data}
      visibleCount={3}
      // 用户自定义样式会正确覆盖组件默认样式
      className="h-32 bg-gradient-to-r from-purple-400 to-pink-400 rounded-lg border-4 border-yellow-300"
    >
      {data.map((item, index) => (
        <Card
          key={item.id}
          index={index}
          // 卡片自定义样式
          className="hover:scale-110 transition-transform duration-300"
        >
          <div className="w-48 h-64 bg-white rounded-xl shadow-lg">
            {/* 卡片内容 */}
          </div>
        </Card>
      ))}
    </CardCarousel>
  );
}
```

### 响应式设计

支持响应式布局：

```tsx
<CardCarousel
  data={data}
  visibleCount={3}
  className="w-full h-64 md:h-80 lg:h-96"
>
  {/* 卡片内容 */}
</CardCarousel>
```

### 主题定制

支持多种主题样式：

```tsx
// 深色主题
<CardCarousel
  className="bg-gray-800 text-white"
  cardWidth={100}
  cardSpacing={20}
>
  {/* 卡片内容 */}
</CardCarousel>

// 彩色主题
<CardCarousel
  className="bg-gradient-to-br from-blue-500 to-purple-600"
  cardWidth={120}
  cardSpacing={0}
>
  {/* 卡片内容 */}
</CardCarousel>
```

## 🛠️ 开发指南

### 环境要求

- **Node.js**: >= 18.0.0
- **npm**: >= 8.0.0
- **React**: >= 16.8.0

### 本地开发

```bash
# 克隆项目
git clone https://gitee.com/Cxl0831/cxl-react-components.git
cd cxl-react-components

# 安装依赖
npm install

# 启动开发服务器
npm run dev:vite

# 构建项目
npm run build

# 代码检查
npm run lint
npm run lint:fix
```

### 项目结构

```
src/
├── components/           # 组件源码
│   └── CardCarousel/    # 卡片切换组件
├── utils/               # 工具函数
│   └── cn.ts           # 类名合并工具
├── styles.css          # 全局样式
└── index.ts            # 入口文件
```

### 技术栈

- **React 18** - 现代 React 特性
- **TypeScript** - 类型安全
- **Tailwind CSS** - 原子化 CSS
- **tailwind-merge** - 智能样式合并
- **Vite** - 快速构建工具
- **Rollup** - 库打包工具

## 🎯 最佳实践

### 1. 样式定制

```tsx
// ✅ 推荐：使用 cn 函数合并类名
import { cn } from 'cxl-react-components';

<div className={cn(
  'base-styles',
  isActive && 'active-styles',
  className
)} />

// ❌ 不推荐：直接字符串拼接
<div className={`base-styles ${className}`} />
```

### 2. 响应式设计

```tsx
// ✅ 推荐：使用响应式类名
<CardCarousel className="h-64 md:h-80 lg:h-96" visibleCount={3} cardWidth={120}>
  {/* 卡片内容 */}
</CardCarousel>
```

### 3. 性能优化

```tsx
// ✅ 推荐：使用 React.memo 优化重渲染
const MemoizedCard = React.memo(({ item, index }) => (
  <Card index={index}>
    <div className="card-content">{item.title}</div>
  </Card>
));
```

## 📦 发布

```bash
# 构建项目
npm run build

# 发布到 npm
npm publish

# 发布到 Gitee
git add .
git commit -m "feat: 新功能"
git push origin main
```

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

1. Fork 项目
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开 Pull Request

## 📄 许可证

本项目基于 [MIT](LICENSE) 许可证开源。

## 🔗 相关链接

- [Gitee 仓库](https://gitee.com/Cxl0831/cxl-react-components)
- [问题反馈](https://gitee.com/Cxl0831/cxl-react-components/issues)
- [更新日志](CHANGELOG.md)

---

<div align="center">
  <p>如果这个项目对你有帮助，请给个 ⭐️ 支持一下！</p>
</div>
