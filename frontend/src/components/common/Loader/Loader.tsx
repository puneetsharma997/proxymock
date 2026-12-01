import { Spin } from "antd";
import "./loader.scss";

interface LoaderProps {
  loadingText?: string;
  size?: "default" | "large" | "medium" | "middle" | "small"
}

const Loader = ({ loadingText = "", size = "large" }: LoaderProps) => {
  return (
    <div className="loader-container">
      <Spin size={size} className="spinner" />

      <span className="loading-text">Loading {loadingText}...</span>
    </div>
  )
}

export default Loader;
