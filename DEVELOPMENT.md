# 开发环境使用指南

## 快速开始

### 1. 启动开发环境

```bash
# 使用启动脚本（推荐）
./start-dev.sh

# 或者手动启动
npm run build  # 构建组件库
npm run dev:vite  # 启动Vite开发服务器
```

### 2. 访问应用

打开浏览器访问：http://localhost:3000

## 开发流程

### 修改组件源码

1. 编辑 `src/` 目录下的组件文件
2. 运行 `npm run build` 重新构建组件库
3. 浏览器会自动刷新显示最新效果

### 修改使用示例

1. 编辑 `example/usage.tsx` 文件
2. 保存后浏览器会自动热重载

## 文件结构

```
├── src/                    # 组件源码
│   ├── components/         # 组件实现
│   └── index.ts           # 导出文件
├── example/               # 开发示例
│   ├── index.html         # HTML入口
│   ├── main.tsx          # React应用入口
│   └── usage.tsx         # 使用示例
├── dist/                  # 构建输出
├── vite.config.js         # Vite配置
└── start-dev.sh           # 启动脚本
```

## 技术栈

- **Vite**: 快速的构建工具和开发服务器，支持 TSX 文件直接运行
- **React**: UI 框架，支持 React 18 特性
- **TypeScript**: 完整的类型安全和智能提示
- **热重载**: 修改代码后自动刷新浏览器，无需手动刷新

## 特性

✅ **真正的 React 环境**: 使用 Vite 运行 TSX 文件，不是 HTML 转换  
✅ **TypeScript 支持**: 完整的 TS 类型检查和智能提示  
✅ **热重载**: 修改代码后自动刷新，无需手动刷新浏览器  
✅ **组件库开发**: 支持组件库的开发和测试  
✅ **使用示例**: 实时查看组件在不同场景下的使用效果

## 常用命令

```bash
npm run build          # 构建组件库
npm run dev:vite       # 启动Vite开发服务器
npm run preview        # 预览构建结果
npm run lint           # 代码检查
npm run lint:fix       # 自动修复代码问题
```

## 故障排除

### 组件库更新后页面没有变化

确保运行了 `npm run build` 重新构建组件库

### 端口被占用

Vite 默认使用 3000 端口，如果被占用会自动选择其他端口

### TypeScript 错误

检查 `tsconfig.json` 配置和组件库的类型定义
