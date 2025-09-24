# 组件设计原则

## 🎯 设计理念

### 1. **纯粹性 (Purity)**

每个组件都应该保持单一职责，不包含业务逻辑：

```tsx
// ✅ 好的设计 - 纯粹的Input组件
<Input
  placeholder="请输入用户名"
  size="medium"
  className="custom-style"
/>

// ❌ 不好的设计 - 包含业务逻辑
<Input
  label="用户名"
  error="用户名不能为空"
  required
  validation="email"
/>
```

**为什么？**

- 组件职责单一，易于理解和维护
- 可以自由组合，满足不同需求
- 样式和逻辑分离，便于定制

### 2. **可组合性 (Composability)**

组件应该可以自由组合，而不是试图解决所有问题：

```tsx
// ✅ 好的设计 - 通过组合实现复杂功能
<FormField label="用户名" name="username" required>
  <Input placeholder="请输入用户名" />
</FormField>

// ❌ 不好的设计 - 一个组件试图解决所有问题
<InputWithLabelAndValidation
  label="用户名"
  validation="required|min:3"
  errorMessage="用户名至少3个字符"
/>
```

### 3. **可定制性 (Customizability)**

组件应该支持多种定制方式：

```tsx
// 样式定制
<Input
  className="bg-blue-50 border-blue-300 focus:border-blue-500"
  style={{ borderRadius: '8px' }}
/>

// 行为定制
<Input
  onChange={handleChange}
  onFocus={handleFocus}
  onBlur={handleBlur}
/>
```

### 4. **类型安全 (Type Safety)**

提供完整的 TypeScript 类型定义：

```tsx
interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  size?: "small" | "medium" | "large";
  className?: string;
  style?: React.CSSProperties;
}
```

## 🏗️ 组件架构

### 基础组件层 (Base Components)

纯粹的基础组件，不包含业务逻辑：

```tsx
// Input - 纯粹的输入框
<Input placeholder="请输入" size="medium" />

// Select - 纯粹的下拉框
<Select options={options} placeholder="请选择" />

// Button - 纯粹的按钮
<Button variant="primary" size="medium">点击</Button>
```

### 复合组件层 (Composite Components)

通过组合基础组件实现复杂功能：

```tsx
// Form - 表单容器
<Form onSubmit={handleSubmit}>
  <FormField label="用户名" name="username">
    <Input placeholder="请输入用户名" />
  </FormField>
</Form>

// Card - 卡片容器
<Card>
  <CardHeader>标题</CardHeader>
  <CardBody>内容</CardBody>
  <CardFooter>底部</CardFooter>
</Card>
```

### 业务组件层 (Business Components)

包含业务逻辑的组件：

```tsx
// UserProfile - 用户资料组件
<UserProfile user={user} onUpdate={handleUpdate} onDelete={handleDelete} />
```

## 📋 组件设计清单

### ✅ 基础组件检查清单

- [ ] **单一职责**: 组件只做一件事
- [ ] **无业务逻辑**: 不包含特定的业务规则
- [ ] **可复用**: 可以在不同场景下使用
- [ ] **可定制**: 支持样式和行为定制
- [ ] **类型安全**: 完整的 TypeScript 类型定义
- [ ] **无障碍**: 支持键盘导航和屏幕阅读器
- [ ] **响应式**: 支持不同屏幕尺寸

### ✅ 复合组件检查清单

- [ ] **组合性**: 通过组合基础组件实现
- [ ] **灵活性**: 支持不同的使用场景
- [ ] **可扩展**: 易于添加新功能
- [ ] **一致性**: 与基础组件保持一致的 API

## 🎨 样式设计原则

### 1. **样式分离**

```tsx
// ✅ 好的设计 - 样式与逻辑分离
<Input
  className="custom-input"
  style={{ backgroundColor: '#f0f9ff' }}
/>

// ❌ 不好的设计 - 样式与逻辑混合
<Input
  backgroundColor="#f0f9ff"
  borderColor="#3b82f6"
  borderRadius="6px"
/>
```

### 2. **主题支持**

```tsx
// 支持主题定制
<Input
  className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
  placeholder="支持深色模式"
/>
```

### 3. **响应式设计**

```tsx
// 支持响应式布局
<Input className="w-full sm:w-1/2 md:w-1/3" placeholder="响应式输入框" />
```

## 🔧 开发实践

### 1. **组件命名**

```tsx
// ✅ 好的命名 - 清晰明确
<Input />
<Select />
<Form />
<FormField />

// ❌ 不好的命名 - 模糊不清
<TextInput />
<Dropdown />
<FormContainer />
<FieldWrapper />
```

### 2. **Props 设计**

```tsx
// ✅ 好的设计 - 简洁明了
interface InputProps {
  size?: "small" | "medium" | "large";
  className?: string;
  style?: React.CSSProperties;
}

// ❌ 不好的设计 - 过于复杂
interface InputProps {
  size?: "small" | "medium" | "large";
  variant?: "default" | "primary" | "secondary";
  theme?: "light" | "dark";
  className?: string;
  style?: React.CSSProperties;
  containerClassName?: string;
  labelClassName?: string;
  errorClassName?: string;
  // ... 更多props
}
```

### 3. **错误处理**

```tsx
// ✅ 好的设计 - 让父组件处理错误
<FormField label="用户名" error={errors.username}>
  <Input placeholder="请输入用户名" />
</FormField>

// ❌ 不好的设计 - 组件内部处理错误
<Input
  label="用户名"
  error="用户名不能为空"
  validation="required"
/>
```

## 📚 最佳实践

### 1. **组件拆分**

```tsx
// ✅ 好的设计 - 拆分为多个小组件
<Form>
  <FormField label="用户名">
    <Input placeholder="请输入用户名" />
  </FormField>
  <FormField label="邮箱">
    <Input type="email" placeholder="请输入邮箱" />
  </FormField>
</Form>

// ❌ 不好的设计 - 一个巨大的组件
<FormWithAllFields
  fields={[
    { name: 'username', label: '用户名', type: 'text' },
    { name: 'email', label: '邮箱', type: 'email' }
  ]}
/>
```

### 2. **状态管理**

```tsx
// ✅ 好的设计 - 状态提升到合适的层级
<Form onSubmit={handleSubmit}>
  <FormField name="username">
    <Input value={values.username} onChange={handleChange} />
  </FormField>
</Form>

// ❌ 不好的设计 - 状态分散在各个组件中
<InputWithState />
<SelectWithState />
<ButtonWithState />
```

### 3. **性能优化**

```tsx
// ✅ 好的设计 - 使用 React.memo 优化
const Input = React.memo(
  forwardRef<HTMLInputElement, InputProps>((props, ref) => {
    // 组件实现
  })
);

// ✅ 好的设计 - 使用 useCallback 优化回调
const handleChange = useCallback((value: string) => {
  setValue(value);
}, []);
```

## 🎯 总结

遵循这些设计原则，可以创建出：

1. **纯粹的基础组件** - 单一职责，易于理解
2. **灵活的复合组件** - 通过组合实现复杂功能
3. **可定制的样式系统** - 支持多种定制方案
4. **类型安全的 API** - 完整的 TypeScript 支持
5. **良好的开发体验** - 易于使用和维护

这样的组件库既保持了纯粹性，又提供了足够的灵活性来满足各种需求！
