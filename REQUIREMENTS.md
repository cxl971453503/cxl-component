# 项目环境要求

## 🚀 Node.js 版本要求

### 最低要求

- **Node.js**: >= 18.0.0
- **npm**: >= 8.0.0

### 推荐版本

- **Node.js**: 18.x LTS 或 20.x LTS
- **npm**: 9.x 或 10.x

## 📋 版本要求详解

### 为什么需要 Node.js 18+？

#### 1. **TypeScript 5.3.3 要求**

```json
"typescript": "^5.3.3"
```

- TypeScript 5.x 需要 Node.js 16+，但为了最佳性能和稳定性，推荐 18+
- 新版本的 TypeScript 编译器在 Node.js 18+ 上性能更好

#### 2. **Rollup 4.6.1 要求**

```json
"rollup": "^4.6.1"
```

- Rollup 4.x 需要 Node.js 16+，但 18+ 有更好的 ES 模块支持
- 新版本的 Rollup 插件在 Node.js 18+ 上更稳定

#### 3. **PostCSS 8.4.32 要求**

```json
"postcss": "^8.4.32"
```

- PostCSS 8.x 需要 Node.js 14+，但 18+ 有更好的性能
- Tailwind CSS 3.4.0 在 Node.js 18+ 上构建更快

#### 4. **ESLint 8.56.0 要求**

```json
"eslint": "^8.56.0"
```

- ESLint 8.x 需要 Node.js 16+，但 18+ 有更好的内存管理
- 新版本的 ESLint 插件在 Node.js 18+ 上更稳定

## 🔧 环境检查

### 检查当前版本

```bash
# 检查 Node.js 版本
node --version

# 检查 npm 版本
npm --version
```

### 版本要求检查

```bash
# 检查是否满足最低要求
node -e "console.log(process.version >= 'v18.0.0' ? '✅ Node.js 版本满足要求' : '❌ Node.js 版本过低')"
```

## 🛠️ 环境管理

### 使用 nvm 管理 Node.js 版本

#### 安装 nvm

```bash
# macOS/Linux
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash

# Windows (使用 nvm-windows)
# 下载: https://github.com/coreybutler/nvm-windows
```

#### 使用 nvm 安装和切换版本

```bash
# 安装 Node.js 18 LTS
nvm install 18

# 安装 Node.js 20 LTS
nvm install 20

# 切换到 Node.js 18
nvm use 18

# 设置默认版本
nvm alias default 18
```

### 使用 .nvmrc 文件

在项目根目录创建 `.nvmrc` 文件：

```
20.19.5
```

然后使用：

```bash
# 自动切换到项目指定的 Node.js 版本
nvm use
```

## 📦 包管理器要求

### npm 版本要求

- **最低**: npm 8.0.0
- **推荐**: npm 9.x 或 10.x

### 其他包管理器支持

- **yarn**: >= 1.22.0
- **pnpm**: >= 7.0.0

## 🚨 常见问题

### 1. Node.js 版本过低

```
错误: 无法找到模块 'rollup'
解决: 升级到 Node.js 18+
```

### 2. npm 版本过低

```
错误: npm 版本过低，无法安装依赖
解决: 升级 npm 到 8.0.0+
```

### 3. 内存不足

```
错误: JavaScript heap out of memory
解决: 增加 Node.js 内存限制
export NODE_OPTIONS="--max-old-space-size=4096"
```

## 🔍 版本兼容性矩阵

| Node.js | npm  | TypeScript | Rollup | 状态        |
| ------- | ---- | ---------- | ------ | ----------- |
| 16.x    | 8.x  | 5.3.x      | 4.6.x  | ⚠️ 基本支持 |
| 18.x    | 9.x  | 5.3.x      | 4.6.x  | ✅ 推荐     |
| 20.x    | 10.x | 5.3.x      | 4.6.x  | ✅ 最佳     |

## 📝 项目配置

### package.json 中的版本要求

```json
{
  "engines": {
    "node": ">=18.0.0",
    "npm": ">=8.0.0"
  }
}
```

### .nvmrc 文件

```
20.19.5
```

### .node-version 文件 (可选)

```
20.19.5
```

## 🎯 最佳实践

1. **使用 LTS 版本**: 选择 Node.js 18.x 或 20.x LTS
2. **锁定版本**: 在 `.nvmrc` 中指定具体版本
3. **团队统一**: 确保团队成员使用相同版本
4. **CI/CD 配置**: 在构建环境中使用相同版本
5. **定期更新**: 定期检查并更新到最新稳定版本

## 🔗 相关链接

- [Node.js 官方下载](https://nodejs.org/)
- [nvm 安装指南](https://github.com/nvm-sh/nvm)
- [TypeScript 版本要求](https://www.typescriptlang.org/docs/handbook/typescript-from-scratch.html)
- [Rollup 版本要求](https://rollupjs.org/guide/en/#installation)
