import React, { forwardRef } from 'react';
import './Input.css';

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
      ...props
    },
    ref
  ) => {
    const inputClasses = [
      'my-input',
      `my-input--${size}`,
      className,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <input
        ref={ref}
        className={inputClasses}
        style={style}
        {...props}
      />
    );
  }
);

Input.displayName = 'Input';
