import { memo } from "react";
import "./http-status-code.scss";
import clsx from "clsx";
import { getMethodClass } from "../../../utils/getStatusClass";

interface HttpMethodProps {
  method: string;
  variant?: "text" | "badge";
}

// Http Method component
const HttpMethod = memo(({method, variant = "badge" }: HttpMethodProps) => {
  return (
    <span
      className={clsx("http-indicator is-method", `variant-${variant}`, getMethodClass(method))}
    >
      {method.toUpperCase()}
    </span>
  )
})

export default HttpMethod;
