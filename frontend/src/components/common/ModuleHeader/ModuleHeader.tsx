import type { ReactNode } from "react";
import "./module-header.scss";
import clsx from "clsx";
import CustomButton from "../CustomButton/CustomButton";

interface ModuleHeaderProps {
  heading: string;
  subHeading: string;
  icon?: ReactNode;
  variant?: "primary" | "danger";
  showButton?: boolean;
  buttonLabel?: ReactNode | string;
  onClick?: () => void;
}

//  Module Header component
const ModuleHeader = ({
  heading, subHeading, icon, variant = "primary", showButton = false, buttonLabel = "", onClick
}: ModuleHeaderProps) => {
  return (
    <div className="module-header">
      <div className="header">
        {icon && <div className={clsx("module-icon", variant)}>
          {icon}
        </div>}

        <div className="title">
          <h1>{heading}</h1>
          <p>{subHeading}</p>
        </div>
      </div>

      {showButton &&
        <CustomButton
          label={buttonLabel}
          type="primary"
          shadowEffect="always-glow"
          onClick={onClick}
          className="module-header-btn"
        />}
    </div>
  )
}

export default ModuleHeader;
