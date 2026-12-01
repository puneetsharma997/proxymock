import { memo } from "react";
import "./request-matcher.scss";
import { Input, Select } from "antd";

interface RequestMatcherProps {
  method: string;
  path: string;
  onChange: (field: string, value: string) => void;
  isRuleFetching: boolean;
}

// RequestMatcher component
const RequestMatcher = memo(({ method, path, onChange, isRuleFetching }: RequestMatcherProps) => {

  return (
    <div className="request-matcher-section">
      <h3 className="section-title">1. REQUEST MATCHER</h3>

      <div className="inputs-row">
        <Select
          value={method}
          onChange={(val) => onChange("method", val)}
          className="method-select"
          options={[
            { value: "GET", label: "GET" },
            { value: "POST", label: "POST" },
            { value: "PUT", label: "PUT" },
            { value: "PATCH", label: "PATCH" },
            { value: "DELETE", label: "DELETE" },
          ]}
        />
        <Input
          value={path}
          onChange={(e) => onChange("path", e.target.value)}
          placeholder={isRuleFetching ? "Loading..." : "Endpoint path (e.g., /api/users/:id)"}
          className="path-input"
          disabled={isRuleFetching}
        />
      </div>

    </div>
  );
});

export default RequestMatcher;
