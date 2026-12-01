import { Empty } from "antd";
import type { CSSProperties } from "react";

interface NoDataAvailableProps {
  description?: string;
  imageStyle?: CSSProperties;
}

const NoDataAvailable = ({ description = "No data", imageStyle }: NoDataAvailableProps) => {
  return (
    <Empty description={description} styles={{ image: imageStyle }} />
  )
}

export default NoDataAvailable;
