import React, { useState } from 'react';
import { Input, Select, SelectOption, Form, FormField } from 'cxl-component';
// import { Input, Select, SelectOption, Form, FormField } from '../src/index';

// 使用示例
function ExampleUsage() {
  const [inputValue, setInputValue] = useState('');
  const [selectValue, setSelectValue] = useState('');

  const selectOptions: SelectOption[] = [
    { value: 'option1', label: '选项1' },
    { value: 'option2', label: '选项2' },
    { value: 'option3', label: '选项3', disabled: true },
    { value: 'option4', label: '选项4' },
  ];

  // 表单验证规则
  const validationRules = {
    username: (value: string) => {
      if (!value) return '用户名不能为空';
      if (value.length < 3) return '用户名至少3个字符';
      return undefined;
    },
    email: (value: string) => {
      if (!value) return '邮箱不能为空';
      if (!value.includes('@')) return '邮箱格式不正确';
      return undefined;
    },
    country: (value: string) => {
      if (!value) return '请选择国家';
      return undefined;
    }
  };

  const handleSubmit = (values: Record<string, any>) => {
    console.log('表单提交:', values);
    alert('表单提交成功！');
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h1>My Component Library - 使用示例</h1>
      
      {/* 纯粹组件使用 */}
      <div style={{ marginBottom: '40px' }}>
        <h2>1. 纯粹组件使用</h2>
        
        <div style={{ marginBottom: '20px' }}>
          <h3>Input 输入框组件</h3>
          <div style={{ display: 'grid', gap: '15px', gridTemplateColumns: '1fr 1fr' }}>
            <Input
              placeholder="基础输入框"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              size="medium"
            />
            <Input
              placeholder="小尺寸输入框"
              size="small"
            />
            <Input
              placeholder="大尺寸输入框"
              size="large"
            />
            <Input
              placeholder="禁用输入框"
              disabled
            />
            <Input
              type="email"
              placeholder="邮箱输入框"
              size="medium"
            />
            <Input
              type="password"
              placeholder="密码输入框"
              size="medium"
            />
          </div>
        </div>

        <div style={{ marginBottom: '20px' }}>
          <h3>Select 下拉框组件</h3>
          <div style={{ display: 'grid', gap: '15px', gridTemplateColumns: '1fr 1fr' }}>
            <Select
              options={selectOptions}
              value={selectValue}
              onChange={(value) => {
                setSelectValue(value as string)
              }}
              placeholder="请选择..."
              size="medium"
            />
            <Select
              options={selectOptions}
              placeholder="小尺寸下拉框"
              size="small"
            />
            <Select
              options={selectOptions}
              placeholder="大尺寸下拉框"
              size="large"
            />
            <Select
              options={selectOptions}
              placeholder="禁用下拉框"
              disabled
            />
          </div>
        </div>
      </div>

      {/* 表单组件使用 */}
      <div style={{ marginBottom: '40px' }}>
        <h2>2. 表单组件使用</h2>
        
        <Form
          initialValues={{ username: '', email: '', country: '' }}
          validationRules={validationRules}
          onSubmit={handleSubmit}
        >
          <FormField
            label="用户名"
            name="username"
            required
          >
            <Input
              placeholder="请输入用户名"
              size="medium"
            />
          </FormField>

          <FormField
            label="邮箱"
            name="email"
            required
          >
            <Input
              type="email"
              placeholder="请输入邮箱"
              size="medium"
            />
          </FormField>

          <FormField
            label="国家"
            name="country"
            required
          >
            <Select
              options={selectOptions}
              placeholder="请选择国家"
              size="medium"
            />
          </FormField>

          <button
            type="submit"
            style={{
              padding: '10px 20px',
              backgroundColor: '#3b82f6',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '500'
            }}
          >
            提交表单
          </button>
        </Form>
      </div>

      {/* 样式定制示例 */}
      <div style={{ marginBottom: '40px' }}>
        <h2>3. 样式定制示例</h2>
        
        <div style={{ display: 'grid', gap: '15px', gridTemplateColumns: '1fr 1fr' }}>
          <Input
            placeholder="Tailwind 样式"
            className="bg-blue-50 border-blue-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            size="medium"
          />
          <Input
            placeholder="自定义样式"
            className="bg-gradient-to-r from-purple-400 to-pink-400 text-white placeholder-white/70 border-0"
            size="medium"
          />
        </div>
      </div>

      <div style={{ marginTop: '30px', padding: '15px', backgroundColor: '#f5f5f5', borderRadius: '6px' }}>
        <h3>当前值：</h3>
        <p>输入框值: {inputValue}</p>
        <p>下拉框值: {selectValue}</p>
      </div>
    </div>
  );
}

export default ExampleUsage;
