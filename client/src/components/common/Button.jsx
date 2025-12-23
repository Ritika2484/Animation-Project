import { motion } from 'framer-motion';
import { cn } from '@utils/helpers';
import './Button.css';

const Button = ({
    children,
    variant = 'primary',
    size = 'md',
    fullWidth = false,
    disabled = false,
    loading = false,
    onClick,
    type = 'button',
    className = '',
    ...props
}) => {
    const baseClass = 'btn';
    const variantClass = `btn-${variant}`;
    const sizeClass = `btn-${size}`;
    const fullWidthClass = fullWidth ? 'btn-full' : '';

    return (
        <motion.button
            type={type}
            className={cn(baseClass, variantClass, sizeClass, fullWidthClass, className)}
            disabled={disabled || loading}
            onClick={onClick}
            whileHover={{ scale: disabled ? 1 : 1.02 }}
            whileTap={{ scale: disabled ? 1 : 0.98 }}
            {...props}
        >
            {loading ? (
                <span className="btn-loader"></span>
            ) : (
                children
            )}
        </motion.button>
    );
};

export default Button;
