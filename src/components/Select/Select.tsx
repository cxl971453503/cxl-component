import React, { forwardRef, useState, useRef, useEffect } from 'react';

export interface SelectOption {
  value: string | number;
  label: string;
  disabled?: boolean;
}

export interface SelectProps {
  /**
   * 选项列表
   */
  options: SelectOption[];
  /**
   * 当前选中的值
   */
  value?: string | number;
  /**
   * 默认值
   */
  defaultValue?: string | number;
  /**
   * 占位符文本
   */
  placeholder?: string;
  /**
   * 是否禁用
   */
  disabled?: boolean;
  /**
   * 下拉框大小
   */
  size?: 'small' | 'medium' | 'large';
  /**
   * 值改变时的回调
   */
  onChange?: (value: string | number) => void;
  /**
   * 自定义类名
   */
  className?: string;
  /**
   * 自定义内联样式
   */
  style?: React.CSSProperties;
  /**
   * 下拉框选项容器的自定义类名
   */
  dropdownClassName?: string;
  /**
   * 下拉框选项的自定义类名
   */
  optionClassName?: string;
}

export const Select = forwardRef<HTMLDivElement, SelectProps>(
  (
    {
      options,
      value,
      defaultValue,
      placeholder = '',
      disabled = false,
      size = 'medium',
      onChange,
      className = '',
      style,
      dropdownClassName = '',
      optionClassName = '',
      ...props
    },
    ref
  ) => {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedValue, setSelectedValue] = useState(value || defaultValue);
    const selectRef = useRef<HTMLDivElement>(null);

    const selectedOption = options.find(option => option.value === selectedValue);

    // 基础样式
    const baseClasses = 'relative w-full border rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-1';
    
    // 尺寸样式
    const sizeClasses = {
      small: 'px-2 py-1 text-sm',
      medium: 'px-3 py-2 text-base',
      large: 'px-4 py-3 text-lg'
    };
    
    // 状态样式
    const getStateClasses = () => {
      if (disabled) {
        return 'bg-gray-100 border-gray-200 text-gray-400 cursor-not-allowed';
      }
      if (isOpen) {
        return 'bg-white border-blue-500 text-gray-900 focus:ring-blue-500';
      }
      return 'bg-white border-gray-300 text-gray-900 hover:border-gray-400 focus:border-blue-500 focus:ring-blue-500';
    };

    const handleToggle = () => {
      if (!disabled) {
        setIsOpen(!isOpen);
      }
    };

    const handleSelect = (option: SelectOption) => {
      if (!option.disabled) {
        setSelectedValue(option.value);
        onChange?.(option.value);
        setIsOpen(false);
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (selectRef.current && !selectRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    useEffect(() => {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
        document.removeEventListener('keydown', handleKeyDown);
      };
    }, []);

    useEffect(() => {
      if (value !== undefined) {
        setSelectedValue(value);
      }
    }, [value]);

    const selectClasses = [
      baseClasses,
      sizeClasses[size],
      getStateClasses(),
      className,
    ]
      .filter(Boolean)
      .join(' ');

    const dropdownClasses = [
      'absolute top-full left-0 right-0 z-50 bg-white border border-gray-300 rounded-md shadow-lg mt-1 max-h-60 overflow-y-auto',
      dropdownClassName,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <div className="relative" ref={ref}>
        <div 
          className={selectClasses} 
          style={style} 
          onClick={handleToggle} 
          ref={selectRef}
          role="combobox"
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          {...props}
        >
          <div className="flex items-center justify-between">
            <span className="flex-1 truncate">
              {selectedOption ? selectedOption.label : placeholder}
            </span>
            <span className={`ml-2 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}>
              ▼
            </span>
          </div>
        </div>
        {isOpen && (
          <div className={dropdownClasses}>
            {options.map((option) => (
              <div
                key={option.value}
                className={[
                  'px-3 py-2 cursor-pointer transition-colors duration-150',
                  option.value === selectedValue ? 'bg-blue-50 text-blue-600 font-medium' : 'text-gray-900 hover:bg-gray-50',
                  option.disabled ? 'text-gray-400 cursor-not-allowed hover:bg-white' : '',
                  optionClassName,
                ]
                  .filter(Boolean)
                  .join(' ')}
                onMouseDown={(e) => {
                  e.stopPropagation();
                }}
                onClick={(e) => {
                  handleSelect(option);
                }}
                role="option"
                aria-selected={option.value === selectedValue}
                aria-disabled={option.disabled}
              >
                {option.label}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }
);

Select.displayName = 'Select';