import { memo, type ReactNode } from "react";
import "./card.scss";
import clsx from "clsx";

interface CardProps {
  title: string;
  value: string | number;
  description: string;
  icon: ReactNode;
  variant: "primary" | "info" | "error";
}

// Card component for project overview
const Card = memo(({ title, value, description, icon, variant }: CardProps) => {

  return (
    <div className="overview-card">
      <div className="card-header">
        <div className={clsx("icon-wrapper", variant)}>
          {icon}
        </div>
        <span className="card-title">{title}</span>
      </div>

      <div className="card-body">
        <h3 className="card-value">{value}</h3>
        <p className="card-description">{description}</p>
      </div>
    </div>
  );
});

export default Card;
