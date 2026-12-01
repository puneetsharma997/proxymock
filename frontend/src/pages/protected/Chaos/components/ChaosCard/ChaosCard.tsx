import { memo, type ReactNode } from "react";
import "./chaos-card.scss";
import clsx from "clsx";
import { Switch } from "antd";
import type { ChaosKeys } from "../../Chaos";

interface ChaosCardProps {
  id: ChaosKeys;
  title: string;
  description: ReactNode;
  icon: ReactNode;
  isActive: boolean;
  isUpdating: boolean;
  onToggle: (id: ChaosKeys) => void;
}

// Chaos Card component
const ChaosCard = memo(({ id, title, description, icon, isActive, isUpdating, onToggle }: ChaosCardProps) => {

  return (
    <div className={clsx("chaos-card", { active: isActive })}>
      <div className="card-left">
        <div className="card-icon-wrapper">
          {icon}
        </div>
        <div className="card-content">
          <h3>{title}</h3>
          <p>{description}</p>
        </div>
      </div>

      <div className="card-right">
        <Switch
          checked={isActive}
          loading={isUpdating}
          onChange={() => onToggle(id)}
          className="custom-chaos-switch"
        />
      </div>
    </div>
  )
});

export default ChaosCard;
