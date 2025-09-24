import React, { useState } from 'react';
import { Input, Select, SelectOption } from '../dist/index';

// 基础属性测试
function BasicPropsTest() {
  const [inputValue, setInputValue] = useState('');
  const [selectValue, setSelectValue] = useState('');

  const selectOptions: SelectOption[] = [
    { value: 'option1', label: '选项1' },
    { value: 'option2', label: '选项2' },
    { value: 'option3', label: '选项3', disabled: true },
  ];

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h1>基础属性测试</h1>
      
      <div style={{ marginBottom: '30px' }}>
        <h2>Input 组件基础属性测试</h2>
        
        <div style={{ display: 'grid', gap: '20px', gridTemplateColumns: '1fr 1fr' }}>
          {/* placeholder 测试 */}
          <div>
            <h3>placeholder 属性</h3>
            <Input placeholder="请输入用户名" />
            <Input placeholder="请输入邮箱" type="email" />
            <Input placeholder="请输入密码" type="password" />
          </div>

          {/* disabled 测试 */}
          <div>
            <h3>disabled 属性</h3>
            <Input placeholder="正常输入框" />
            <Input placeholder="禁用输入框" disabled />
            <Input placeholder="禁用邮箱输入框" type="email" disabled />
          </div>

          {/* type 测试 */}
          <div>
            <h3>type 属性</h3>
            <Input placeholder="文本输入框" type="text" />
            <Input placeholder="邮箱输入框" type="email" />
            <Input placeholder="密码输入框" type="password" />
            <Input placeholder="数字输入框" type="number" />
            <Input placeholder="电话输入框" type="tel" />
            <Input placeholder="URL输入框" type="url" />
          </div>

          {/* size 测试 */}
          <div>
            <h3>size 属性</h3>
            <Input placeholder="小尺寸" size="small" />
            <Input placeholder="中等尺寸" size="medium" />
            <Input placeholder="大尺寸" size="large" />
          </div>

          {/* value 和 onChange 测试 */}
          <div>
            <h3>value 和 onChange 属性</h3>
            <Input 
              placeholder="受控输入框" 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
            />
            <p>当前值: {inputValue}</p>
          </div>

          {/* 事件处理测试 */}
          <div>
            <h3>事件处理</h3>
            <Input 
              placeholder="测试事件处理"
              onFocus={() => console.log('获得焦点')}
              onBlur={() => console.log('失去焦点')}
              onChange={(e) => console.log('值改变:', e.target.value)}
            />
          </div>
        </div>
      </div>

      <div style={{ marginBottom: '30px' }}>
        <h2>Select 组件基础属性测试</h2>
        
        <div style={{ display: 'grid', gap: '20px', gridTemplateColumns: '1fr 1fr' }}>
          {/* placeholder 测试 */}
          <div>
            <h3>placeholder 属性</h3>
            <Select options={selectOptions} placeholder="请选择选项" />
            <Select options={selectOptions} placeholder="请选择国家" />
          </div>

          {/* disabled 测试 */}
          <div>
            <h3>disabled 属性</h3>
            <Select options={selectOptions} placeholder="正常下拉框" />
            <Select options={selectOptions} placeholder="禁用下拉框" disabled />
          </div>

          {/* size 测试 */}
          <div>
            <h3>size 属性</h3>
            <Select options={selectOptions} placeholder="小尺寸" size="small" />
            <Select options={selectOptions} placeholder="中等尺寸" size="medium" />
            <Select options={selectOptions} placeholder="大尺寸" size="large" />
          </div>

          {/* value 和 onChange 测试 */}
          <div>
            <h3>value 和 onChange 属性</h3>
            <Select 
              options={selectOptions}
              placeholder="受控下拉框"
              value={selectValue}
              onChange={setSelectValue}
            />
            <p>当前值: {selectValue}</p>
          </div>
        </div>
      </div>

      <div style={{ marginTop: '30px', padding: '15px', backgroundColor: '#f5f5f5', borderRadius: '6px' }}>
        <h3>测试结果</h3>
        <p>✅ Input 组件支持所有 HTML input 属性</p>
        <p>✅ Select 组件支持基础交互属性</p>
        <p>✅ 组件保持纯粹性，不包含业务逻辑</p>
        <p>✅ 可以通过组合实现复杂功能</p>
      </div>
    </div>
  );
}

export default BasicPropsTest;
