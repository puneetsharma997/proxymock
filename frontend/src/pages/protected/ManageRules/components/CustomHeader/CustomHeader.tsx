import { memo, useCallback } from "react";
import "./custom-header.scss";
import { Button, Input } from "antd";
import { Plus, Trash2 } from "lucide-react";

interface HeaderItem {
  key: string;
  value: string;
}
interface CustomHeaderProps {
  headers: HeaderItem[];
  onChange: (field: string, value: HeaderItem[]) => void;
  isRuleFetching: boolean;
}

// CustomHeader component
const CustomHeader = memo(({ headers, onChange, isRuleFetching }: CustomHeaderProps) => {

  // function to add more headers
  const handleAddHeader = useCallback(() => {
    onChange("headers", [...headers, { key: "", value: "" }]);
  }, [headers, onChange]);

  // on change function for headers input field
  const handleHeaderChange = useCallback((index: number, field: "key" | "value", newValue: string) => {
    const updatedHeaders = headers?.map((header, i) => {
      if (i === index) {
        return { ...header, [field]: newValue };
      }
      return header;
    });

    onChange("headers", updatedHeaders);
  }, [headers, onChange]);

  // function to remove a header
  const handleRemoveHeader = useCallback((indexToRemove: number) => {
    const updatedHeaders = headers?.filter((_, index) => index !== indexToRemove);

    onChange("headers", updatedHeaders);
  }, [headers, onChange]);

  return (
    <div className="custom-header-section">
      <div className="section-header-row">
        <h3 className="section-title">4. CUSTOM HEADERS</h3>
        <Button
          type="link"
          className="add-header-btn"
          icon={<Plus size={14} />}
          onClick={handleAddHeader}
        >
          Add Header
        </Button>
      </div>

      <div className="headers-list">
        {
          isRuleFetching ?
            (<div className="empty-state">Loading headers...</div>)
            :
            headers?.length === 0 ?
              (<div className="empty-state">No custom headers added yet.</div>)
              :
              (headers?.map((header, index) => (
                <div key={index} className="header-row">
                  <div className="inputs-wrapper">
                    <Input
                      placeholder="Key (e.g., Authorization)"
                      value={header.key}
                      onChange={(e) => handleHeaderChange(index, "key", e.target.value)}
                      className="header-input font-mono"
                    />
                    <Input
                      placeholder="Value (e.g., Bearer token)"
                      value={header.value}
                      onChange={(e) => handleHeaderChange(index, "value", e.target.value)}
                      className="header-input font-mono"
                    />
                  </div>
                  <Button
                    type="text"
                    danger
                    className="delete-btn"
                    icon={<Trash2 size={16} />}
                    onClick={() => handleRemoveHeader(index)}
                  />
                </div>
              ))
              )
        }
      </div>

    </div>
  );
});

export default CustomHeader;
