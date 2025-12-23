import { useState } from 'react';
import { cn } from '@utils/helpers';
import './Input.css';

const Input = ({
    label,
    type = 'text',
    name,
    value,
    onChange,
    onBlur,
    placeholder,
    error,
    helperText,
    required = false,
    disabled = false,
    className = '',
    icon,
    ...props
}) => {
    const [isFocused, setIsFocused] = useState(false);

    return (
        <div className={cn('input-wrapper', className)}>
            {label && (
                <label htmlFor={name} className="input-label">
                    {label}
                    {required && <span className="input-required">*</span>}
                </label>
            )}

            <div className={cn(
                'input-container',
                isFocused && 'input-focused',
                error && 'input-error',
                disabled && 'input-disabled'
            )}>
                {icon && <span className="input-icon">{icon}</span>}

                <input
                    id={name}
                    name={name}
                    type={type}
                    value={value}
                    onChange={onChange}
                    onBlur={(e) => {
                        setIsFocused(false);
                        onBlur?.(e);
                    }}
                    onFocus={() => setIsFocused(true)}
                    placeholder={placeholder}
                    disabled={disabled}
                    required={required}
                    className="input-field"
                    {...props}
                />
            </div>

            {(error || helperText) && (
                <p className={cn('input-helper', error && 'input-helper-error')}>
                    {error || helperText}
                </p>
            )}
        </div>
    );
};

export default Input;
