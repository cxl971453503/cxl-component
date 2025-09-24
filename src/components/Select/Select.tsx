import React, { forwardRef, useState, useRef, useEffect } from 'react';
import './Select.css';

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

    const handleToggle = () => {
      if (!disabled) {
        setIsOpen(!isOpen);
      }
    };

    const handleSelect = (option: SelectOption) => {
      if (!option.disabled) {
        setSelectedValue(option.value);
        setIsOpen(false);
        onChange?.(option.value);
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (selectRef.current && !selectRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    useEffect(() => {
      document.addEventListener('mousedown', handleClickOutside);
      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
      };
    }, []);

    useEffect(() => {
      if (value !== undefined) {
        setSelectedValue(value);
      }
    }, [value]);

    const selectClasses = [
      'my-select',
      `my-select--${size}`,
      disabled ? 'my-select--disabled' : '',
      isOpen ? 'my-select--open' : '',
      className,
    ]
      .filter(Boolean)
      .join(' ');

    const dropdownClasses = [
      'my-select-dropdown',
      dropdownClassName,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <div className="my-select-wrapper" ref={ref}>
        <div className={selectClasses} style={style} onClick={handleToggle} ref={selectRef} {...props}>
          <span className="my-select-value">
            {selectedOption ? selectedOption.label : placeholder}
          </span>
          <span className={`my-select-arrow ${isOpen ? 'my-select-arrow--open' : ''}`}>
            ▼
          </span>
        </div>
        {isOpen && (
          <div className={dropdownClasses}>
            {options.map((option) => (
              <div
                key={option.value}
                className={`my-select-option ${
                  option.value === selectedValue ? 'my-select-option--selected' : ''
                } ${option.disabled ? 'my-select-option--disabled' : ''} ${optionClassName}`}
                onClick={() => handleSelect(option)}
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
