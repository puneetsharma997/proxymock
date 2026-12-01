import { memo } from "react";
import "./method-filter.scss";
import { Filter } from "lucide-react";
import { Select } from "antd";

interface MethodFilterProps {
  methodFilter: string;
  onMethodChange: (value: string) => void;
}

// Method Filter component
const MethodFilter = memo(({ methodFilter, onMethodChange }: MethodFilterProps) => {

  return (
    <div className="method-filter-container">
      <div className="filter-box">
        <div className="filter-icon-wrapper">
          <Filter size={16} />
        </div>
        <Select
          value={methodFilter}
          onChange={onMethodChange}
          className="method-select"
          classNames={{ popup: { root: "method-select-dropdown" } }}
          variant="borderless"
          options={[
            { value: "ALL", label: "All Methods" },
            { value: "GET", label: "GET" },
            { value: "POST", label: "POST" },
            { value: "PUT", label: "PUT" },
            { value: "PATCH", label: "PATCH" },
            { value: "DELETE", label: "DELETE" },
          ]}
        />
      </div>
    </div>
  );
});

export default MethodFilter;
