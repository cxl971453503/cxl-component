# My Component Library

一个简单易用的 React 组件库，包含纯粹的基础组件和表单组件。

## 设计理念

- **纯粹性**: 每个组件都保持单一职责，不包含业务逻辑
- **可组合性**: 组件可以自由组合，满足不同需求
- **可定制性**: 支持多种样式定制方案
- **类型安全**: 完整的 TypeScript 类型定义

## 环境要求

- **Node.js**: >= 18.0.0
- **npm**: >= 8.0.0
- **React**: >= 16.8.0

## 安装

```bash
npm install cxl-component
```

## 使用

### 基础组件

#### Input 输入框组件

```tsx
import { Input } from "cxl-component";

function App() {
  return (
    <div>
      <Input placeholder="请输入用户名" size="medium" />
      <Input type="email" placeholder="请输入邮箱" />
      <Input disabled placeholder="禁用状态" />
      <Input
        type="password"
        placeholder="请输入密码"
        size="large"
        onChange={(e) => console.log(e.target.value)}
      />
    </div>
  );
}
```

#### Select 下拉框组件

```tsx
import { Select } from "cxl-component";

const options = [
  { value: "option1", label: "选项1" },
  { value: "option2", label: "选项2" },
  { value: "option3", label: "选项3", disabled: true },
];

function App() {
  const [value, setValue] = useState("");

  return (
    <div>
      <Select
        options={options}
        value={value}
        onChange={setValue}
        placeholder="请选择..."
        size="medium"
      />
    </div>
  );
}
```

### 表单组件

#### Form 表单组件

```tsx
import { Form, FormField, Input, Select } from "cxl-component";

function App() {
  const validationRules = {
    username: (value: string) => {
      if (!value) return "用户名不能为空";
      if (value.length < 3) return "用户名至少3个字符";
      return undefined;
    },
    email: (value: string) => {
      if (!value) return "邮箱不能为空";
      if (!value.includes("@")) return "邮箱格式不正确";
      return undefined;
    },
  };

  const handleSubmit = (values: Record<string, any>) => {
    console.log("表单提交:", values);
  };

  return (
    <Form
      initialValues={{ username: "", email: "" }}
      validationRules={validationRules}
      onSubmit={handleSubmit}
    >
      <FormField label="用户名" name="username" required>
        <Input placeholder="请输入用户名" />
      </FormField>

      <FormField label="邮箱" name="email" required>
        <Input type="email" placeholder="请输入邮箱" />
      </FormField>

      <button type="submit">提交</button>
    </Form>
  );
}
```

## API 文档

### Input Props

| 属性      | 类型                           | 默认值   | 描述           |
| --------- | ------------------------------ | -------- | -------------- |
| size      | 'small' \| 'medium' \| 'large' | 'medium' | 输入框大小     |
| className | string                         | -        | 自定义样式类名 |
| style     | React.CSSProperties            | -        | 自定义内联样式 |

**继承所有 HTML input 属性，包括：**

- `placeholder` - 占位符文本
- `disabled` - 是否禁用
- `type` - 输入框类型 (text, email, password, number, tel, url)
- `value` - 输入框值
- `onChange` - 值改变回调
- `onFocus` - 获得焦点回调
- `onBlur` - 失去焦点回调
- 等等...

### Select Props

| 属性              | 类型                              | 默认值      | 描述                 |
| ----------------- | --------------------------------- | ----------- | -------------------- |
| options           | SelectOption[]                    | -           | 选项列表             |
| value             | string \| number                  | -           | 当前选中的值         |
| placeholder       | string                            | '请选择...' | 占位符文本           |
| disabled          | boolean                           | false       | 是否禁用             |
| size              | 'small' \| 'medium' \| 'large'    | 'medium'    | 下拉框大小           |
| onChange          | (value: string \| number) => void | -           | 值改变时的回调       |
| className         | string                            | -           | 自定义样式类名       |
| style             | React.CSSProperties               | -           | 自定义内联样式       |
| dropdownClassName | string                            | -           | 下拉框容器自定义类名 |
| optionClassName   | string                            | -           | 选项自定义类名       |

### SelectOption

| 属性     | 类型             | 描述     |
| -------- | ---------------- | -------- |
| value    | string \| number | 选项值   |
| label    | string           | 选项标签 |
| disabled | boolean          | 是否禁用 |

### Form Props

| 属性            | 类型                                   | 默认值 | 描述         |
| --------------- | -------------------------------------- | ------ | ------------ |
| initialValues   | Record<string, any>                    | {}     | 表单初始值   |
| onSubmit        | (values: Record<string, any>) => void  | -      | 表单提交回调 |
| validationRules | Record<string, (value: any) => string> | {}     | 表单验证规则 |
| children        | ReactNode                              | -      | 子组件       |
| className       | string                                 | -      | 自定义类名   |

### FormField Props

| 属性           | 类型      | 默认值 | 描述               |
| -------------- | --------- | ------ | ------------------ |
| label          | string    | -      | 字段标签           |
| error          | string    | -      | 错误信息           |
| required       | boolean   | false  | 是否必填           |
| name           | string    | -      | 字段名称           |
| children       | ReactNode | -      | 子组件             |
| className      | string    | -      | 自定义类名         |
| labelClassName | string    | -      | 标签自定义类名     |
| errorClassName | string    | -      | 错误信息自定义类名 |

## 样式定制

### 1. 基础样式定制

组件支持通过 `className` 和 `style` 属性进行样式定制：

```tsx
<Input
  label="自定义样式"
  className="border-2 border-blue-500 rounded-lg"
  style={{ backgroundColor: "#f0f9ff" }}
/>
```

### 2. Tailwind CSS 支持

组件库已集成 Tailwind CSS，支持原子化 CSS 类名：

```tsx
<Input
  label="Tailwind 样式"
  className="bg-blue-50 border-blue-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
  labelClassName="text-blue-700 font-semibold"
  errorClassName="text-red-500"
/>
```

### 3. 主题定制

支持多种主题样式：

```tsx
// 深色主题
<Input
  className="bg-gray-800 text-white border-gray-600 focus:border-blue-400"
  labelClassName="text-gray-200"
/>

// 绿色主题
<Input
  className="bg-green-50 border-green-300 focus:border-green-500"
  labelClassName="text-green-700"
/>
```

### 4. 响应式设计

支持响应式布局：

```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  <Input label="响应式输入框" className="w-full" />
  <Input label="响应式输入框" className="w-full" />
  <Input label="响应式输入框" className="w-full" />
</div>
```

### 5. 动画效果

支持过渡动画：

```tsx
<Input
  className="transition-all duration-300 hover:scale-105 hover:shadow-lg"
  placeholder="悬停查看效果"
/>
```

### 6. 自定义样式表

支持自定义 CSS：

```css
.custom-input {
  background: linear-gradient(45deg, #ff6b6b, #4ecdc4);
  border: none;
  color: white;
  font-weight: bold;
}
```

```tsx
<Input className="custom-input" labelClassName="custom-label" />
```

## 开发

```bash
# 安装依赖
npm install

# 开发模式
npm run dev

# 构建
npm run build

# 代码检查
npm run lint
```

## 发布

```bash
# 构建项目
npm run build

# 发布到npm
npm publish
```

## 许可证

MIT
