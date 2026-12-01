import { memo } from "react";
import "./live-toggle.scss";
import { Pause, Play } from "lucide-react";
import { Button } from "antd";

interface LiveToggleProps {
  isLive: boolean;
  onToggle: (value: boolean) => void;
}

// LiveToggle component
const LiveToggle = memo(({ isLive, onToggle }: LiveToggleProps) => {

  return (
    <Button
      className={`live-toggle-btn ${isLive ? "is-live" : "is-paused"}`}
      onClick={() => onToggle(!isLive)}
      icon={isLive ? <Play size={16} /> : <Pause size={16} />}
    >
      {isLive ? "Monitoring Live" : "Paused"}
    </Button>
  );
})

export default LiveToggle;
