# Tailwind CSS 使用指南

## 概述

本组件库完全使用 Tailwind CSS 进行样式设计，提供了现代化的外观和完全的可定制性。

## 组件样式特点

### Input 组件

#### 尺寸变体

- **Small**: `px-2 py-1 text-sm` - 紧凑的输入框
- **Medium**: `px-3 py-2 text-base` - 标准输入框
- **Large**: `px-4 py-3 text-lg` - 大型输入框

#### 状态样式

- **正常状态**: 白色背景，灰色边框，蓝色聚焦效果
- **禁用状态**: 灰色背景，禁用光标，灰色文字
- **悬停效果**: 边框颜色变化
- **聚焦效果**: 蓝色边框和环形高亮

#### 基础样式类

```css
w-full border rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-1
```

### Select 组件

#### 尺寸变体

- **Small**: `px-2 py-1 text-sm`
- **Medium**: `px-3 py-2 text-base`
- **Large**: `px-4 py-3 text-lg`

#### 状态样式

- **正常状态**: 白色背景，灰色边框
- **打开状态**: 蓝色边框，蓝色环形高亮
- **禁用状态**: 灰色背景，禁用光标
- **选项悬停**: 浅灰色背景
- **选中选项**: 蓝色背景和文字

#### 下拉框样式

```css
absolute top-full left-0 right-0 z-50 bg-white border border-gray-300 rounded-md shadow-lg mt-1 max-h-60 overflow-y-auto
```

### Form 组件

#### 表单字段样式

- **字段容器**: `mb-4` - 底部边距
- **标签**: `block text-sm font-medium text-gray-700 mb-1`
- **必填标识**: `text-red-500 ml-1`
- **错误信息**: `text-sm text-red-600 mt-1`
- **表单容器**: `space-y-4` - 垂直间距

## 自定义样式

### 通过 className 属性

```tsx
<Input
  className="border-purple-500 focus:ring-purple-500"
  placeholder="自定义样式输入框"
/>
```

### 通过 Tailwind 配置

在 `tailwind.config.js` 中扩展主题：

```javascript
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx}", "./example/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#3b82f6",
        secondary: "#6b7280",
      },
      spacing: {
        18: "4.5rem",
      },
    },
  },
  plugins: [],
};
```

## 响应式设计

组件支持响应式断点：

```tsx
<Input className="w-full md:w-1/2 lg:w-1/3" placeholder="响应式输入框" />
```

## 主题定制

### 深色模式支持

```tsx
<Input
  className="dark:bg-gray-800 dark:border-gray-600 dark:text-white"
  placeholder="深色模式输入框"
/>
```

### 品牌色彩

```tsx
<Input
  className="border-brand-500 focus:ring-brand-500"
  placeholder="品牌色彩输入框"
/>
```

## 性能优化

1. **JIT 模式**: 使用 Tailwind 的 JIT 模式，只生成使用的样式
2. **Purge CSS**: 自动移除未使用的样式
3. **无 CSS 文件**: 组件库不包含独立的 CSS 文件，样式完全通过 Tailwind 类名实现

## 兼容性

- **现代浏览器**: 完全支持
- **旧版浏览器**: 通过 PostCSS 和 Autoprefixer 自动添加前缀
- **移动端**: 完全响应式设计

## 最佳实践

1. **保持一致性**: 使用 Tailwind 的设计系统
2. **避免内联样式**: 优先使用 Tailwind 类名
3. **组件化思维**: 将常用样式组合封装为组件
4. **性能考虑**: 避免过度使用自定义样式

## 示例

```tsx
// 基础使用
<Input placeholder="请输入内容" />

// 自定义尺寸
<Input size="large" placeholder="大型输入框" />

// 自定义样式
<Input
  className="border-green-500 focus:ring-green-500 bg-green-50"
  placeholder="绿色主题输入框"
/>

// 禁用状态
<Input disabled placeholder="禁用输入框" />
```
