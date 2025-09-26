# 发布指南

## 发布到 npm 的步骤

### 1. 准备工作

1. **注册 npm 账号**

   ```bash
   npm adduser
   # 或者
   npm login
   ```

2. **更新 package.json 中的信息**
   - 修改 `name` 字段为你的包名（确保唯一性）
   - 更新 `author` 信息
   - 更新 `repository` 和 `homepage` 链接

### 2. 构建项目

```bash
npm run build
```

### 3. 测试构建结果

```bash
# 检查构建文件
ls -la dist/

# 应该包含以下文件：
# - index.js (CommonJS格式)
# - index.esm.js (ES模块格式)
# - index.d.ts (TypeScript类型定义)
# - index.css (样式文件)
```

### 4. 发布到 npm

#### 方法一：使用 npm publish

```bash
npm publish
```

#### 方法二：使用发布脚本

```bash
node scripts/publish.js
```

### 5. 验证发布

```bash
# 检查包是否发布成功
npm view cxl-react-components

# 在另一个项目中测试安装
npm install cxl-react-components
```

## 版本管理

### 更新版本号

```bash
# 补丁版本 (1.0.0 -> 1.0.1)
npm version patch

# 小版本 (1.0.0 -> 1.1.0)
npm version minor

# 大版本 (1.0.0 -> 2.0.0)
npm version major
```

### 发布预发布版本

```bash
# 发布beta版本
npm version prerelease --preid=beta
npm publish --tag beta

# 发布alpha版本
npm version prerelease --preid=alpha
npm publish --tag alpha
```

## 使用指南

### 安装

```bash
npm install cxl-react-components
```

### 在 React 项目中使用

```tsx
import React from "react";
import { Input, Select } from "cxl-react-components";
import "cxl-react-components/dist/index.css";

function App() {
  return (
    <div>
      <Input label="用户名" placeholder="请输入用户名" required />
      <Select
        label="选择选项"
        options={[
          { value: "1", label: "选项1" },
          { value: "2", label: "选项2" },
        ]}
        placeholder="请选择..."
      />
    </div>
  );
}
```

## 常见问题

### 1. 发布失败 - 包名已存在

```bash
# 检查包名是否可用
npm view your-package-name

# 如果包名已存在，修改package.json中的name字段
```

### 2. 发布失败 - 权限问题

```bash
# 确保已登录正确的npm账号
npm whoami

# 重新登录
npm logout
npm login
```

### 3. 构建失败

```bash
# 清理并重新安装依赖
rm -rf node_modules package-lock.json
npm install

# 重新构建
npm run build
```

### 4. TypeScript 类型错误

```bash
# 检查TypeScript配置
npx tsc --noEmit

# 修复类型错误后重新构建
npm run build
```

## 最佳实践

1. **版本控制**：使用语义化版本控制
2. **测试**：发布前充分测试组件
3. **文档**：保持 README 和 API 文档的更新
4. **兼容性**：确保与不同 React 版本的兼容性
5. **性能**：优化构建产物的大小

## 自动化发布

可以配置 GitHub Actions 实现自动化发布：

```yaml
# .github/workflows/publish.yml
name: Publish to npm

on:
  push:
    tags:
      - "v*"

jobs:
  publish:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: "18"
          registry-url: "https://registry.npmjs.org"
      - run: npm ci
      - run: npm run build
      - run: npm publish
        env:
          NODE_AUTH_TOKEN: ${{ secrets.NPM_TOKEN }}
```
