import { Input, type InputProps } from "antd";
import "./custom-input.scss";
import type { ReactNode } from "react";
import type { TextAreaProps } from "antd/es/input";

interface CustomInputProps extends Omit<InputProps, "type"> {
  label: string | ReactNode;
  icon?: ReactNode;
  inputType?: "text" | "email" | "password" | "textarea";
  rows?: number;
  size?: "small" | "middle" | "medium" | "large";
}

// CustomInput component
const CustomInput = ({ label, icon, size = "medium", inputType = "text", id, rows = 3, ...rest }: CustomInputProps) => {
  return (
    <div className="custom-input">
      {label && <label htmlFor={id}>{label}</label>}

      {inputType === "textarea" ? (
        <Input.TextArea
          id={id}
          size={size}
          rows={rows}
          className="custom-antd-textarea"
          {...(rest as TextAreaProps)}
        />
      ) : inputType === "password" ? (
        <Input.Password
          id={id}
          size={size}
          prefix={icon}
          className="custom-antd-input"
          {...rest}
        />
      ) : (
        <Input
          id={id}
          type={inputType}
          size={size}
          prefix={icon}
          className="custom-antd-input"
          {...rest}
        />
      )}
    </div>
  )
}

export default CustomInput;
