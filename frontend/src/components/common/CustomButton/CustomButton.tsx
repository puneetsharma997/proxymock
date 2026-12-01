import { Button, type ButtonProps } from "antd"
import type { ReactNode } from "react";
import clsx from "clsx";
import "./custom-button.scss";

interface CustomButtonProps extends ButtonProps {
  label?: string | ReactNode;
  shadowEffect?: 'none' | 'hover-glow' | 'always-glow';
}

// Custom Button Component
const CustomButton = ({
  label,
  type = 'primary',
  htmlType = 'button',
  icon,
  iconPlacement = 'start',
  danger = false,
  ghost = false,
  loading = false,
  disabled = false,
  size = 'middle',
  className,
  shadowEffect = 'none',
  onClick,
  children,
  ...rest
}: CustomButtonProps) => {

  // clsx combined class names
  const combinedClassName = clsx(
    'custom-button',
    className,
    {
      'btn-hover-glow': shadowEffect === 'hover-glow' && type === 'primary' && !disabled,
      'btn-always-glow': shadowEffect === 'always-glow' && type === 'primary' && !disabled,
    }
  );

  return (
    <Button
      type={type}
      htmlType={htmlType}
      icon={icon}
      iconPlacement={iconPlacement}
      danger={danger}
      ghost={ghost}
      loading={loading}
      disabled={disabled}
      size={size}
      className={combinedClassName}
      onClick={onClick}
      {...rest}
    >
      {/* {label && <span>{label}</span>}
      {children} */}
      {label || children}
    </Button>
  )
};

export default CustomButton;
