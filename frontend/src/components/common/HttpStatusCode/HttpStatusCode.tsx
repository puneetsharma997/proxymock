import { memo } from "react";
import "./http-status-code.scss";
import clsx from "clsx";
import { getStatusClass } from "../../../utils/getStatusClass";

interface HttpStatusCodeProps {
  statusCode: number;
  variant?: "text" | "badge";
}

// Http Status Code component
const HttpStatusCode = memo(({ statusCode, variant = "text" }: HttpStatusCodeProps) => {
  return (
    <span
      className={clsx("http-indicator is-status-code", `variant-${variant}`, getStatusClass(statusCode))}
    >
      {statusCode}
    </span>
  )
})

export default HttpStatusCode;
