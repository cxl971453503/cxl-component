import React, { useState } from 'react';
import { Input, Select, SelectOption } from '../dist/index';

// 样式定制示例
function StylingExamples() {
  const [inputValue, setInputValue] = useState('');
  const [selectValue, setSelectValue] = useState('');

  const selectOptions: SelectOption[] = [
    { value: 'option1', label: '选项1' },
    { value: 'option2', label: '选项2' },
    { value: 'option3', label: '选项3' },
  ];

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h1>组件样式定制示例</h1>
      
      {/* 基础样式定制 */}
      <section style={{ marginBottom: '40px' }}>
        <h2>1. 基础样式定制</h2>
        <div style={{ display: 'grid', gap: '20px', gridTemplateColumns: '1fr 1fr' }}>
          <Input
            label="默认样式"
            placeholder="默认输入框"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          
          <Input
            label="自定义边框"
            placeholder="红色边框"
            className="border-2 border-red-500 rounded-lg"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
        </div>
      </section>

      {/* Tailwind CSS 样式定制 */}
      <section style={{ marginBottom: '40px' }}>
        <h2>2. Tailwind CSS 样式定制</h2>
        <div style={{ display: 'grid', gap: '20px', gridTemplateColumns: '1fr 1fr' }}>
          <Input
            label="Tailwind 样式"
            placeholder="使用 Tailwind 类名"
            className="bg-blue-50 border-blue-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            containerClassName="mb-4"
            labelClassName="text-blue-700 font-semibold"
          />
          
          <Input
            label="渐变背景"
            placeholder="渐变背景输入框"
            className="bg-gradient-to-r from-purple-400 to-pink-400 text-white placeholder-white/70 border-0"
            style={{ boxShadow: '0 4px 15px rgba(0,0,0,0.2)' }}
          />
        </div>
      </section>

      {/* 主题样式定制 */}
      <section style={{ marginBottom: '40px' }}>
        <h2>3. 主题样式定制</h2>
        <div style={{ display: 'grid', gap: '20px', gridTemplateColumns: '1fr 1fr' }}>
          <div>
            <h3>深色主题</h3>
            <Input
              label="深色主题输入框"
              placeholder="深色主题"
              className="bg-gray-800 text-white border-gray-600 focus:border-blue-400 focus:ring-blue-400/20"
              labelClassName="text-gray-200"
              errorClassName="text-red-400"
            />
          </div>
          
          <div>
            <h3>绿色主题</h3>
            <Input
              label="绿色主题输入框"
              placeholder="绿色主题"
              className="bg-green-50 border-green-300 focus:border-green-500 focus:ring-green-200"
              labelClassName="text-green-700"
              errorClassName="text-red-500"
            />
          </div>
        </div>
      </section>

      {/* 尺寸和布局定制 */}
      <section style={{ marginBottom: '40px' }}>
        <h2>4. 尺寸和布局定制</h2>
        <div style={{ display: 'grid', gap: '20px', gridTemplateColumns: '1fr 1fr 1fr' }}>
          <Input
            label="小尺寸"
            placeholder="小尺寸"
            size="small"
            className="text-sm"
          />
          
          <Input
            label="中等尺寸"
            placeholder="中等尺寸"
            size="medium"
          />
          
          <Input
            label="大尺寸"
            placeholder="大尺寸"
            size="large"
            className="text-lg"
          />
        </div>
      </section>

      {/* Select 组件样式定制 */}
      <section style={{ marginBottom: '40px' }}>
        <h2>5. Select 组件样式定制</h2>
        <div style={{ display: 'grid', gap: '20px', gridTemplateColumns: '1fr 1fr' }}>
          <Select
            label="默认下拉框"
            options={selectOptions}
            value={selectValue}
            onChange={setSelectValue}
            placeholder="请选择..."
          />
          
          <Select
            label="自定义样式下拉框"
            options={selectOptions}
            value={selectValue}
            onChange={setSelectValue}
            placeholder="自定义样式"
            className="bg-purple-50 border-purple-300 focus:border-purple-500"
            dropdownClassName="bg-purple-50 border-purple-200"
            optionClassName="hover:bg-purple-100"
            labelClassName="text-purple-700 font-semibold"
          />
        </div>
      </section>

      {/* 响应式设计 */}
      <section style={{ marginBottom: '40px' }}>
        <h2>6. 响应式设计</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <Input
            label="响应式输入框"
            placeholder="移动端单列，桌面端多列"
            className="w-full"
          />
          <Input
            label="响应式输入框"
            placeholder="移动端单列，桌面端多列"
            className="w-full"
          />
          <Input
            label="响应式输入框"
            placeholder="移动端单列，桌面端多列"
            className="w-full"
          />
        </div>
      </section>

      {/* 动画效果 */}
      <section style={{ marginBottom: '40px' }}>
        <h2>7. 动画效果</h2>
        <div style={{ display: 'grid', gap: '20px', gridTemplateColumns: '1fr 1fr' }}>
          <Input
            label="悬停效果"
            placeholder="悬停查看效果"
            className="transition-all duration-300 hover:scale-105 hover:shadow-lg"
          />
          
          <Input
            label="焦点动画"
            placeholder="点击查看焦点动画"
            className="transition-all duration-200 focus:scale-105 focus:shadow-xl"
          />
        </div>
      </section>

      {/* 自定义样式表 */}
      <section style={{ marginBottom: '40px' }}>
        <h2>8. 自定义样式表</h2>
        <style>{`
          .custom-input {
            background: linear-gradient(45deg, #ff6b6b, #4ecdc4);
            border: none;
            color: white;
            font-weight: bold;
            text-shadow: 0 1px 2px rgba(0,0,0,0.3);
          }
          .custom-input::placeholder {
            color: rgba(255,255,255,0.8);
          }
          .custom-label {
            color: #ff6b6b;
            font-weight: bold;
            text-transform: uppercase;
            letter-spacing: 1px;
          }
        `}</style>
        
        <Input
          label="自定义样式表"
          placeholder="使用自定义CSS"
          className="custom-input"
          labelClassName="custom-label"
        />
      </section>

      {/* 内联样式 */}
      <section style={{ marginBottom: '40px' }}>
        <h2>9. 内联样式</h2>
        <Input
          label="内联样式"
          placeholder="使用内联样式"
          style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            border: 'none',
            borderRadius: '20px',
            padding: '15px 20px',
            fontSize: '16px',
            boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
          }}
          labelStyle={{
            color: '#667eea',
            fontWeight: 'bold',
            marginBottom: '10px',
          }}
        />
      </section>
    </div>
  );
}

export default StylingExamples;
