import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface FormFieldProps {
  /**
   * 字段标签
   */
  label?: string;
  /**
   * 错误信息
   */
  error?: string;
  /**
   * 是否必填
   */
  required?: boolean;
  /**
   * 字段名称
   */
  name?: string;
  /**
   * 子组件
   */
  children: ReactNode;
  /**
   * 自定义类名
   */
  className?: string;
  /**
   * 标签的自定义类名
   */
  labelClassName?: string;
  /**
   * 错误信息的自定义类名
   */
  errorClassName?: string;
}

export interface FormContextType {
  values: Record<string, any>;
  errors: Record<string, string>;
  setValue: (name: string, value: any) => void;
  setError: (name: string, error: string) => void;
  clearError: (name: string) => void;
}

const FormContext = createContext<FormContextType | null>(null);

export const useForm = () => {
  const context = useContext(FormContext);
  if (!context) {
    throw new Error('useForm must be used within a Form component');
  }
  return context;
};

export const FormField: React.FC<FormFieldProps> = ({
  label,
  error,
  required = false,
  name,
  children,
  className = '',
  labelClassName = '',
  errorClassName = '',
}) => {
  const formContext = useContext(FormContext);
  const fieldError = error || (formContext && name ? formContext.errors[name] : '');
  
  const fieldClasses = [
    'mb-4',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const labelClasses = [
    'block text-sm font-medium text-gray-700 mb-1',
    labelClassName,
  ]
    .filter(Boolean)
    .join(' ');

  const errorClasses = [
    'text-sm text-red-600 mt-1',
    errorClassName,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={fieldClasses}>
      {label && (
        <label className={labelClasses}>
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      {children}
      {fieldError && <span className={errorClasses}>{fieldError}</span>}
    </div>
  );
};

export interface FormProps {
  /**
   * 表单初始值
   */
  initialValues?: Record<string, any>;
  /**
   * 表单提交回调
   */
  onSubmit?: (values: Record<string, any>) => void;
  /**
   * 表单验证规则
   */
  validationRules?: Record<string, (value: any) => string | undefined>;
  /**
   * 子组件
   */
  children: ReactNode;
  /**
   * 自定义类名
   */
  className?: string;
}

export const Form: React.FC<FormProps> = ({
  initialValues = {},
  onSubmit,
  validationRules = {},
  children,
  className = '',
}) => {
  const [values, setValues] = useState<Record<string, any>>(initialValues);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const setValue = (name: string, value: any) => {
    setValues(prev => ({ ...prev, [name]: value }));
    // 清除该字段的错误
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const setError = (name: string, error: string) => {
    setErrors(prev => ({ ...prev, [name]: error }));
  };

  const clearError = (name: string) => {
    setErrors(prev => {
      const newErrors = { ...prev };
      delete newErrors[name];
      return newErrors;
    });
  };

  const validateField = (name: string, value: any) => {
    const rule = validationRules[name];
    if (rule) {
      const error = rule(value);
      if (error) {
        setError(name, error);
        return false;
      } else {
        clearError(name);
        return true;
      }
    }
    return true;
  };

  const validateForm = () => {
    let isValid = true;
    const newErrors: Record<string, string> = {};

    Object.keys(validationRules).forEach(name => {
      const rule = validationRules[name];
      const value = values[name];
      const error = rule(value);
      if (error) {
        newErrors[name] = error;
        isValid = false;
      }
    });

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit?.(values);
    }
  };

  const formClasses = [
    'space-y-4',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <FormContext.Provider value={{ values, errors, setValue, setError, clearError }}>
      <form className={formClasses} onSubmit={handleSubmit}>
        {children}
      </form>
    </FormContext.Provider>
  );
};