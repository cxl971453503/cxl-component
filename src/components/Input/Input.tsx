import React, { forwardRef } from 'react';

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /**
   * 输入框大小
   */
  size?: 'small' | 'medium' | 'large';
  /**
   * 自定义样式类名
   */
  className?: string;
  /**
   * 自定义内联样式
   */
  style?: React.CSSProperties;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      size = 'medium',
      className = '',
      style,
      disabled = false,
      ...props
    },
    ref
  ) => {
    // 基础样式
    const baseClasses = 'w-full border rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-1';
    
    // 尺寸样式
    const sizeClasses = {
      small: 'px-2 py-1 text-sm',
      medium: 'px-3 py-2 text-base',
      large: 'px-4 py-3 text-lg'
    };
    
    // 状态样式
    const stateClasses = disabled 
      ? 'bg-gray-100 border-gray-200 text-gray-400 cursor-not-allowed' 
      : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 hover:border-gray-400 focus:border-blue-500 focus:ring-blue-500';

    const inputClasses = [
      baseClasses,
      sizeClasses[size],
      stateClasses,
      className,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <input
        ref={ref}
        className={inputClasses}
        style={style}
        disabled={disabled}
        {...props}
      />
    );
  }
);

Input.displayName = 'Input';